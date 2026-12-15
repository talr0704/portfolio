const HEBREW_RE = /[\u0590-\u05FF]/;
const PYTHON_COMMENT_RE = /^\s*#/;
const TYPOGRAPHIC_QUOTES_RE = /[\u2018\u2019\u201c\u201d\uff02\uff07]/g;
const NON_INSERTION_ORIGINS = new Set(['setValue', 'undo', 'redo']);

export function normalizeProgrammingQuotes(text) {
  return text.replace(TYPOGRAPHIC_QUOTES_RE, quote => {
    return quote === '\u201c' || quote === '\u201d' || quote === '\uff02' ? '"' : "'";
  });
}

const HEBREW_QUOTES_RE = /[\u05f3\u05f4]/;
const WORD_CHARACTER_RE = /[\p{L}\p{N}]/u;
const asciiHebrewQuote = quote => quote === '\u05f4' ? '"' : "'";

// Use the actual Python mode, including its escape, raw/triple-string and
// multiline state. Gershayim/Geresh otherwise tokenize as identifier characters.
function pythonQuoteContext(source, index, mode, codeMirror, openers) {
  const state = codeMirror.startState(mode);
  const owners = new Map();
  const baseTokenizer = state.tokenize;
  let offset = 0;
  let found = null;
  let targetOwner;
  for (const line of source.split('\n')) {
    const stream = new codeMirror.StringStream(line);
    if (!line && mode.blankLine) mode.blankLine(state);
    while (!stream.eol()) {
      stream.start = stream.pos;
      const tokenizer = state.tokenize;
      const style = mode.token(stream, state) || '';
      if (stream.pos <= stream.start) stream.next();
      let owner = owners.get(tokenizer);
      if (/\bstring\b/.test(style) && !tokenizer?.isString) {
        const opening = /^([rubf]{0,2})(['"])/i.exec(stream.current());
        const openingIndex = opening && offset + stream.start + opening[1].length;
        owner = opening && openers.has(openingIndex) ? { index: openingIndex, quote: openers.get(openingIndex) } : undefined;
      }
      if (state.tokenize !== baseTokenizer && !owners.has(state.tokenize)) owners.set(state.tokenize, owner);
      // Look ahead through the same literal, including triple-string lines and
      // f-string expression segments, before deciding it needs a closer.
      const token = stream.current();
      let slashes = 0;
      for (let i = token.length - 2; token[i] === '\\'; i--) slashes++;
      const closed = owner && /\bstring\b/.test(style)
        && token.endsWith(asciiHebrewQuote(owner.quote)) && slashes % 2 === 0;
      if (!found && offset + stream.pos > index) {
        found = { style, owner: owner?.quote, closed: !!closed };
        targetOwner = owner;
        if (!owner || closed || !/\bstring\b/.test(style)) return found;
      }
      if (found) {
        if (closed && owner === targetOwner) return { ...found, closed: true };
        if (state.tokenize === baseTokenizer) return found;
      }
    }
    offset += line.length + 1;
  }
  return found || { style: '', owner: undefined };
}

// Only the inserted range is ever rewritten. Positions stay stable because all
// replacements are one UTF-16 code unit, just like the existing smart quotes.
export function normalizeHebrewQuoteInsertion(source, start, end, openers, mode, codeMirror) {
  const addedOpeners = [];
  for (let index = start; index < end; index++) {
    const quote = source[index];
    if (!HEBREW_QUOTES_RE.test(quote)) continue;
    const { style, owner, closed } = pythonQuoteContext(source, index, mode, codeMirror, openers);
    if (/\bcomment\b/.test(style)) continue;
    if (/\bstring\b/.test(style)) {
      // Preserve literal punctuation in existing ASCII strings. Only a string
      // opened by this hook may consume a Hebrew closing delimiter.
      if (owner !== quote || closed) continue;
      if (WORD_CHARACTER_RE.test(source[index - 1] || '') && WORD_CHARACTER_RE.test(source[index + 1] || '')) continue;
      let escapes = 0;
      for (let i = index - 1; source[i] === '\\'; i--) escapes++;
      if (escapes % 2) continue;
    } else {
      openers.set(index, quote);
      addedOpeners.push({ index, quote });
    }
    source = source.slice(0, index) + asciiHebrewQuote(quote) + source.slice(index + 1);
  }
  return { text: source.slice(start, end), addedOpeners };
}

export function setupCodeMirrorQuoteNormalization(cm) {
  // Invisible text marks follow edits and CodeMirror history; they distinguish
  // a converted opener from an ASCII quote a student deliberately entered.
  let marks = [];
  let pending = [];
  let reset = false;
  cm.on('beforeChange', (_editor, change) => {
    if (!change.text) return;
    if (change.origin === 'setValue') { reset = true; pending = []; }
    if (NON_INSERTION_ORIGINS.has(change.origin)) return;

    let normalized = change.text.map(normalizeProgrammingQuotes).join('\n');
    const codeMirror = globalThis.CodeMirror;
    if (codeMirror?.StringStream && cm.indexFromPos && cm.markText) {
      const start = cm.indexFromPos(change.from);
      const end = cm.indexFromPos(change.to);
      const delta = normalized.length - (end - start);
      // A single operation can contain several changes (e.g. multi-selection).
      // Rebase pending marks before committing them at the end of that operation.
      const rebase = index => index < start ? index : index >= end ? index + delta : null;
      pending = pending.flatMap(item => {
        const index = rebase(item.index);
        return index === null ? [] : [{ ...item, index }];
      });
      if (HEBREW_QUOTES_RE.test(normalized) && isPythonMode(cm, change.from)) {
        const source = cm.getValue();
        const openers = new Map(pending.map(item => [item.index, item.quote]));
        for (const { mark, quote } of reset ? [] : marks) {
          const range = mark.find();
          if (!range) continue;
          const oldIndex = cm.indexFromPos(range.from);
          const index = rebase(oldIndex);
          if (index !== null && source[oldIndex] === asciiHebrewQuote(quote)) openers.set(index, quote);
        }
        const candidate = source.slice(0, start) + normalized + source.slice(end);
        const result = normalizeHebrewQuoteInsertion(candidate, start, start + normalized.length,
          openers, cm.getModeAt(change.from), codeMirror);
        normalized = result.text;
        pending.push(...result.addedOpeners);
      }
    }
    const normalizedText = normalized.split('\n');
    if (normalizedText.every((line, index) => line === change.text[index])) return;
    // One pending change, one undo step; never rewrite only at execution time.
    change.update(change.from, change.to, normalizedText);
  });
  cm.on('changes', () => {
    if (reset) {
      marks.forEach(({ mark }) => mark.clear());
      marks = [];
      reset = false;
    }
    for (const { index, quote } of pending) {
      marks.push({ quote, mark: cm.markText(cm.posFromIndex(index), cm.posFromIndex(index + 1), {
        inclusiveLeft: false, inclusiveRight: false
      }) });
    }
    pending = [];
  });
}

export function isRtlCommentLine(lineText) {
  return typeof lineText === 'string' &&
    PYTHON_COMMENT_RE.test(lineText) &&
    HEBREW_RE.test(lineText);
}

function isPythonMode(cm, pos) {
  const mode = typeof cm.getModeAt === 'function' ? cm.getModeAt(pos) : null;
  const name = mode?.name || mode?.helperType || cm.getOption?.('mode');
  return typeof name === 'string' && /python/i.test(name);
}

function getCommentVisualExtent(cm, lineNumber, lineText) {
  if (!lineText) return null;

  let left = Infinity;
  let right = -Infinity;
  for (let ch = 0; ch < lineText.length; ch += 1) {
    const rect = cm.charCoords({ line: lineNumber, ch }, 'window');
    if (!rect) continue;
    left = Math.min(left, rect.left);
    right = Math.max(right, rect.right);
  }

  if (!Number.isFinite(left) || !Number.isFinite(right)) return null;
  return { left, right };
}

export function getRtlCommentClickOverride(cm, coords, options = {}) {
  if (!cm || !coords) return null;

  const pos = cm.coordsChar(coords, 'window');
  if (!pos || typeof pos.line !== 'number') return null;
  if (!isPythonMode(cm, pos)) return null;

  const lineText = cm.getLine(pos.line) || '';
  if (!isRtlCommentLine(lineText)) return null;
  if (pos.ch >= lineText.length) return null;

  const extent = getCommentVisualExtent(cm, pos.line, lineText);
  if (!extent) return null;

  const charWidth = typeof cm.defaultCharWidth === 'function' ? cm.defaultCharWidth() : 8;
  const edgeThresholdPx = options.edgeThresholdPx ?? Math.max(8, charWidth * 0.75);
  if (coords.left < extent.right - edgeThresholdPx) return null;

  return { line: pos.line, ch: lineText.length };
}

export function setupCodeMirrorRtlSupport(cm, options = {}) {
  if (!cm || typeof cm.getWrapperElement !== 'function') return () => {};

  const wrapper = cm.getWrapperElement();
  const onMouseDown = event => {
    if (event.button !== 0) return;
    if (event.detail !== 1) return;
    if (event.shiftKey || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.target?.closest?.('.CodeMirror-gutters')) return;

    const target = getRtlCommentClickOverride(cm, { left: event.clientX, top: event.clientY }, options);
    if (!target) return;

    event.preventDefault();
    event.stopPropagation();
    cm.focus();
    cm.setCursor(target);
  };

  wrapper.addEventListener('mousedown', onMouseDown, true);
  return () => wrapper.removeEventListener('mousedown', onMouseDown, true);
}
