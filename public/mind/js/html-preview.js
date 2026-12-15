// Helpers for rendering multi-file HTML projects in the iframe preview.

function escapeAttr(value) {
  return String(value).replace(/[&"<>]/g, ch => ({
    "&": "&amp;",
    "\"": "&quot;",
    "<": "&lt;",
    ">": "&gt;"
  }[ch]));
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function fileRefPattern(filename) {
  return `(?:\\./)?${escapeRegExp(filename)}`;
}

function escapeStyleContent(value) {
  return String(value).replace(/<\/style/gi, "<\\/style");
}

function escapeScriptContent(value) {
  return String(value).replace(/<\/script/gi, "<\\/script");
}

function styleTag(name, code) {
  return `<style data-mindplay-file="${escapeAttr(name)}">\n${escapeStyleContent(code)}\n</style>`;
}

function scriptTag(name, code) {
  return `<script data-mindplay-file="${escapeAttr(name)}">\n${escapeScriptContent(code)}\n<\/script>`;
}

function projectImageMap(images = []) {
  const map = new Map();
  for (const image of images || []) {
    if (!image?.name || !image?.url) continue;
    const name = String(image.name).replace(/^\.\//, "");
    map.set(name, image.url);
    try { map.set(decodeURIComponent(name), image.url); } catch (_) {}
  }
  return map;
}

function resolveProjectImage(reference, images) {
  const raw = String(reference || "");
  if (!raw || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(raw)) return null;
  const suffixIndex = raw.search(/[?#]/);
  const path = suffixIndex === -1 ? raw : raw.slice(0, suffixIndex);
  const suffix = suffixIndex === -1 ? "" : raw.slice(suffixIndex);
  const normalized = path.replace(/^\.\//, "");
  let decoded = normalized;
  try { decoded = decodeURIComponent(normalized); } catch (_) {}
  const url = images.get(normalized) || images.get(decoded);
  return url ? `${url}${suffix}` : null;
}

function rewriteImageReferences(source, images) {
  if (!images.size) return String(source ?? "");
  return String(source ?? "")
    .replace(/\b(src|poster)\s*=\s*(["'])([^"']+)\2/gi, (match, attr, quote, value) => {
      const resolved = resolveProjectImage(value, images);
      return resolved ? `${attr}=${quote}${escapeAttr(resolved)}${quote}` : match;
    })
    .replace(/url\(\s*(["']?)([^)'"\s]+)\1\s*\)/gi, (match, quote, value) => {
      const resolved = resolveProjectImage(value, images);
      return resolved ? `url("${String(resolved).replace(/"/g, "%22")}")` : match;
    });
}

export function buildHtmlPreview(files = {}, fallbackHtml = "", projectImages = []) {
  const entries = Object.entries(files || {});
  let html = files?.["index.html"] ?? fallbackHtml ?? entries[0]?.[1] ?? "";
  const images = projectImageMap(projectImages);
  html = rewriteImageReferences(html, images);
  const inlined = new Set();

  for (const [name, code] of entries) {
    const lower = name.toLowerCase();
    const ref = fileRefPattern(name);

    if (lower.endsWith(".css")) {
      const linkRe = new RegExp(`<link\\b(?=[^>]*\\bhref=["']${ref}["'])(?=[^>]*\\brel=["']stylesheet["'])[^>]*>`, "i");
      if (linkRe.test(html)) {
        html = html.replace(linkRe, styleTag(name, rewriteImageReferences(code, images)));
        inlined.add(name);
      }
    }

    if (lower.endsWith(".js")) {
      const scriptRe = new RegExp(`<script\\b(?=[^>]*\\bsrc=["']${ref}["'])[^>]*>\\s*<\\/script>`, "i");
      if (scriptRe.test(html)) {
        html = html.replace(scriptRe, scriptTag(name, code));
        inlined.add(name);
      }
    }
  }

  const cssBundle = entries
    .filter(([name]) => name.toLowerCase().endsWith(".css") && !inlined.has(name))
    .map(([name, code]) => styleTag(name, rewriteImageReferences(code, images)))
    .join("\n");

  const jsBundle = entries
    .filter(([name]) => name.toLowerCase().endsWith(".js") && !inlined.has(name))
    .map(([name, code]) => scriptTag(name, code))
    .join("\n");

  if (cssBundle) {
    html = /<\/head>/i.test(html)
      ? html.replace(/<\/head>/i, `${cssBundle}\n</head>`)
      : `${cssBundle}\n${html}`;
  }

  if (jsBundle) {
    html = /<\/body>/i.test(html)
      ? html.replace(/<\/body>/i, `${jsBundle}\n</body>`)
      : `${html}\n${jsBundle}`;
  }

  return html;
}
