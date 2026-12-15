import { state, createProject } from "./store.js";
import {
  setupCodeMirrorQuoteNormalization,
  setupCodeMirrorRtlSupport,
} from "./codemirror-rtl.js";
import { setupEditorFontSize } from "./editor-font-size.js";
import { buildHtmlPreview } from "./html-preview.js";
const el = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const remix = params.has("remix");
const item = remix
  ? state.shared
  : state.projects.find((p) => p.id === params.get("id"));
if (!item) {
  location.replace("dashboard.html");
  throw Error("No local project");
}
const projectType = item.type,
  title = el("project-title"),
  output = el("html-preview"),
  save = el("save-btn");
let runBtn, stopBtn;
function safeRefresh() {
  editor.refresh();
}
function handleStop() {
  output.srcdoc = "";
}
function markUnsaved() {
  el("save-status").textContent = "שינויים";
}
function renderIndentGuides(cm, line, el) {
  const oldGuides = el.querySelectorAll(".cm-indent-guide");
  oldGuides.forEach((g) => g.remove());
  const leading = (line.text.match(/^[\t ]*/) || [""])[0].replace(
    /\t/g,
    "    ",
  ).length;
  for (
    let col = cm.getOption("indentUnit") || 4;
    col <= leading;
    col += cm.getOption("indentUnit") || 4
  ) {
    const guide = document.createElement("span");
    guide.className = "cm-indent-guide";
    guide.style.left = `${col}ch`;
    el.appendChild(guide);
  }
}

function deleteIndentLevel(cm) {
  const indentUnit = cm.getOption("indentUnit") || 4;
  const selections = cm.listSelections();
  if (selections.some((sel) => !sel.empty())) return CodeMirror.Pass;

  const edits = [];
  for (const sel of selections) {
    const cursor = sel.head;
    if (cursor.ch === 0) return CodeMirror.Pass;

    const lineText = cm.getLine(cursor.line) || "";
    const leadingLength = (lineText.match(/^[\t ]*/) || [""])[0].length;
    const beforeCursor = lineText.slice(0, cursor.ch);
    if (cursor.ch > leadingLength || !/^[\t ]+$/.test(beforeCursor)) {
      return CodeMirror.Pass;
    }

    const targetCh = Math.max(
      0,
      Math.floor((cursor.ch - 1) / indentUnit) * indentUnit,
    );
    if (targetCh === cursor.ch) return CodeMirror.Pass;
    edits.push({ line: cursor.line, fromCh: targetCh, toCh: cursor.ch });
  }

  cm.operation(() => {
    edits
      .sort((a, b) => b.line - a.line || b.fromCh - a.fromCh)
      .forEach((edit) => {
        cm.replaceRange(
          "",
          { line: edit.line, ch: edit.fromCh },
          { line: edit.line, ch: edit.toCh },
          "+delete",
        );
      });
  });
}

const editor = CodeMirror.fromTextArea(
  document.getElementById("code-textarea"),
  {
    mode: projectType === "html" ? "htmlmixed" : "python",
    theme: "default",
    lineNumbers: true,
    autoCloseBrackets: true,
    matchBrackets: true,
    indentUnit: 4,
    tabSize: 4,
    indentWithTabs: false,
    smartIndent: true,
    electricChars: true,
    lineWrapping: true,
    styleActiveLine: true,
    extraKeys: {
      "Ctrl-Enter": runCode,
      "Cmd-Enter": runCode,
      "Ctrl-S": triggerSave,
      "Cmd-S": triggerSave,
      "Ctrl-/": (cm) => cm.toggleComment({ indent: true }),
      "Cmd-/": (cm) => cm.toggleComment({ indent: true }),
      Tab: (cm) => {
        if (cm.somethingSelected()) cm.execCommand("indentMore");
        else cm.execCommand("insertSoftTab");
      },
      "Shift-Tab": (cm) => cm.execCommand("indentLess"),
      Backspace: deleteIndentLevel,
    },
  },
);
setupCodeMirrorQuoteNormalization(editor);
editor.on("renderLine", renderIndentGuides);
setupCodeMirrorRtlSupport(editor);
editor.refresh();
function showConfirm(message, okLabel = "מחק") {
  return new Promise((resolve) => {
    const backdrop = document.getElementById("confirm-modal");
    document.getElementById("confirm-msg").textContent = message;
    document.getElementById("confirm-ok").textContent = okLabel;
    backdrop.style.display = "flex";
    const ok = document.getElementById("confirm-ok");
    const cancel = document.getElementById("confirm-cancel");
    const done = (result) => {
      backdrop.style.display = "none";
      ok.removeEventListener("click", onOk);
      cancel.removeEventListener("click", onCancel);
      backdrop.removeEventListener("click", onBackdrop);
      resolve(result);
    };
    const onOk = () => done(true);
    const onCancel = () => done(false);
    const onBackdrop = (e) => {
      if (e.target === backdrop) done(false);
    };
    ok.addEventListener("click", onOk);
    cancel.addEventListener("click", onCancel);
    backdrop.addEventListener("click", onBackdrop);
  });
}
setupEditorFontSize({
  editor,
  storage: { getItem: () => 16, setItem: () => {} },
  outputElement: document.getElementById("output-area"),
  decreaseButton: document.getElementById("font-dec-btn"),
  increaseButton: document.getElementById("font-inc-btn"),
});

// ── Multi-file support ───────────────────────────────────
let files = {};
let activeFile = "";
let viewMode = "code"; // "code" | "images"
function deleteFile(filename) {
  if (Object.keys(files).length <= 1) return; // keep at least one file
  delete files[filename];
  // If we deleted the active file, switch to first available
  if (activeFile === filename) {
    const fallback = Object.keys(files)[0] || "main.py";
    activeFile = fallback;
    editor.setValue(files[fallback] ?? "");
    editor.setOption("mode", editorModeForFile(fallback));
  }
  buildFileTabs();
  markUnsaved();
}

// ── Rename modal ─────────────────────────────────────────
function showRename(oldName) {
  return new Promise((resolve) => {
    const backdrop = document.getElementById("rename-modal");
    const input = document.getElementById("rename-input");
    const okBtn = document.getElementById("rename-ok");
    const cancelBtn = document.getElementById("rename-cancel");
    input.value = oldName;
    input.classList.remove("rename-modal-error");
    backdrop.style.display = "flex";
    setTimeout(() => {
      input.focus();
      input.select();
    }, 50);

    function done(result) {
      backdrop.style.display = "none";
      okBtn.removeEventListener("click", onOk);
      cancelBtn.removeEventListener("click", onCancel);
      backdrop.removeEventListener("click", onBackdrop);
      input.removeEventListener("keydown", onKey);
      resolve(result);
    }
    function onOk() {
      const v = input.value.trim();
      if (!v) {
        input.classList.add("rename-modal-error");
        return;
      }
      done(v);
    }
    function onCancel() {
      done(null);
    }
    function onBackdrop(e) {
      if (e.target === backdrop) done(null);
    }
    function onKey(e) {
      if (e.key === "Enter") {
        e.preventDefault();
        onOk();
      }
      if (e.key === "Escape") done(null);
    }
    okBtn.addEventListener("click", onOk);
    cancelBtn.addEventListener("click", onCancel);
    backdrop.addEventListener("click", onBackdrop);
    input.addEventListener("keydown", onKey);
  });
}

// ── Tab context menu (pencil dropdown) ────────────────────
let _tabMenuTarget = null;

function openTabMenu(pencilBtn, filename) {
  const menu = document.getElementById("tab-menu");
  // Toggle: click again closes
  if (_tabMenuTarget === filename && menu.style.display !== "none") {
    closeTabMenu();
    return;
  }
  _tabMenuTarget = filename;
  const rect = pencilBtn.getBoundingClientRect();
  const menuW = 150;
  // Always show below the tab bar button
  let top = rect.bottom + 4;
  let left = rect.left;
  if (left + menuW > window.innerWidth - 8)
    left = window.innerWidth - menuW - 8;
  if (left < 8) left = 8;
  menu.style.top = top + "px";
  menu.style.left = left + "px";
  menu.style.display = "block";
  // Disable delete when only 1 file remains
  document.getElementById("tab-menu-delete").disabled =
    Object.keys(files).length <= 1;
}

function closeTabMenu() {
  document.getElementById("tab-menu").style.display = "none";
  _tabMenuTarget = null;
}

// Close on outside click
document.addEventListener(
  "click",
  (e) => {
    const menu = document.getElementById("tab-menu");
    if (menu && menu.style.display !== "none" && !menu.contains(e.target))
      closeTabMenu();
  },
  true,
);

document
  .getElementById("tab-menu-rename")
  .addEventListener("click", async () => {
    const oldName = _tabMenuTarget;
    closeTabMenu();
    if (!oldName) return;
    const newName = await showRename(oldName);
    if (!newName || newName === oldName) return;
    if (files[newName] !== undefined) {
      // Duplicate — reopen with error
      const inp = document.getElementById("rename-input");
      inp && inp.classList.add("rename-modal-error");
      return;
    }
    files[newName] = files[oldName];
    delete files[oldName];
    if (activeFile === oldName) activeFile = newName;
    buildFileTabs();
    markUnsaved();
  });

document
  .getElementById("tab-menu-delete")
  .addEventListener("click", async () => {
    const filename = _tabMenuTarget;
    closeTabMenu();
    if (!filename) return;
    const ok = await showConfirm(`למחוק את הקובץ "${filename}"?`);
    if (ok) deleteFile(filename);
  });

function buildFileTabs() {
  const tabsEl = document.getElementById("file-tabs");
  tabsEl.innerHTML = "";
  const fileCount = Object.keys(files).length;

  // File tabs
  Object.keys(files).forEach((filename) => {
    const isActive = viewMode === "code" && filename === activeFile;
    const tab = document.createElement("span");
    tab.className = "file-tab code-file-tab" + (isActive ? " active" : "");
    tab.setAttribute("aria-selected", isActive ? "true" : "false");

    const nameBtn = document.createElement("button");
    nameBtn.className = "file-tab-name";
    nameBtn.textContent = filename;
    nameBtn.addEventListener("click", () => {
      switchToCode();
      switchFile(filename);
    });
    tab.appendChild(nameBtn);

    // Pencil icon → opens rename / delete menu
    const pencilBtn = document.createElement("button");
    pencilBtn.className = "file-tab-pencil";
    pencilBtn.title = "אפשרויות קובץ";
    pencilBtn.textContent = "✏";
    pencilBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      switchToCode();
      switchFile(filename);
      openTabMenu(pencilBtn, filename);
    });
    tab.appendChild(pencilBtn);

    tabsEl.appendChild(tab);
  });

  // HTML and Python editors share the same toolbar controls.
  const spacer = document.createElement("div");
  spacer.style.flex = "1";
  tabsEl.appendChild(spacer);

  // Icon group
  const iconGroup = document.createElement("div");
  iconGroup.className = "file-tab-icons";

  // ▶ Run button (before + button)
  const runEl = document.createElement("button");
  runEl.id = "run-btn";
  runEl.type = "button";
  runEl.className = "btn-run";
  runEl.innerHTML =
    '<img src="images/run_btn.png" alt="הרץ" class="tab-icon" />';
  if (runBtn && runBtn.style.display === "none") runEl.style.display = "none";
  iconGroup.appendChild(runEl);

  // ■ Stop button
  const stopEl = document.createElement("button");
  stopEl.id = "stop-btn";
  stopEl.type = "button";
  stopEl.className = "btn-stop";
  stopEl.innerHTML =
    '<img src="images/pause.png" alt="עצור" class="tab-icon" />';
  stopEl.style.display =
    stopBtn && stopBtn.style.display !== "none" ? "" : "none";
  iconGroup.appendChild(stopEl);

  // + add file
  const addBtn = document.createElement("button");
  addBtn.className = "file-tab-icon-btn";
  addBtn.title = "הוסף קובץ";
  addBtn.innerHTML =
    '<img src="images/plus.png" alt="הוסף קובץ" class="tab-icon" />';
  addBtn.addEventListener("click", addNewFile);
  iconGroup.appendChild(addBtn);

  // image library toggle
  const imgBtn = document.createElement("button");
  imgBtn.className =
    "file-tab-icon-btn" + (viewMode === "images" ? " active" : "");
  imgBtn.title = "ספריית תמונות";
  imgBtn.innerHTML =
    '<img src="images/gallery.png" alt="ספריית תמונות" class="tab-icon" />';
  imgBtn.addEventListener("click", () => {
    if (viewMode === "images") switchToCode();
    else switchToImages();
  });
  iconGroup.appendChild(imgBtn);

  tabsEl.appendChild(iconGroup);

  // Update refs and bind events after every rebuild
  runBtn = document.getElementById("run-btn");
  stopBtn = document.getElementById("stop-btn");
  runBtn.addEventListener("click", runCode);
  stopBtn.addEventListener("click", handleStop);
}

function switchToCode() {
  viewMode = "code";
  document.getElementById("cm-wrapper").style.display = "";
  document.getElementById("images-view").style.display = "none";
  buildFileTabs();
  safeRefresh();
}

function switchToImages() {
  viewMode = "images";
  document.getElementById("cm-wrapper").style.display = "none";
  document.getElementById("images-view").style.display = "flex";
  buildFileTabs();
  renderImages();
}

function editorModeForFile(filename) {
  const lower = filename.toLowerCase();
  if (lower.endsWith(".py")) return "python";
  if (lower.endsWith(".css")) return "css";
  if (lower.endsWith(".js")) return "javascript";
  return "htmlmixed";
}

function newFileTemplate(filename) {
  const lower = filename.toLowerCase();
  if (projectType === "html") {
    if (lower.endsWith(".css")) return `/* ${filename} */\n`;
    if (lower.endsWith(".js")) return `// ${filename}\n`;
    if (lower.endsWith(".html")) return "";
  }
  return `# ${filename}\n`;
}

function switchFile(filename) {
  files[activeFile] = editor.getValue();
  activeFile = filename;
  editor.setValue(files[filename]);
  editor.setOption("mode", editorModeForFile(filename));
  buildFileTabs();
}

function addNewFile() {
  const defaultName = projectType === "html" ? "style.css" : "helper.py";
  const example =
    projectType === "html" ? "style.css או script.js" : "helper.py";
  const name = prompt(`שם הקובץ החדש (למשל ${example}):`, defaultName);
  if (!name) return;
  const safe = name.replace(/[^a-zA-Z0-9._-]/g, "").replace(/\.+/g, ".");
  if (!safe || files[safe]) return;
  files[activeFile] = editor.getValue();
  files[safe] = newFileTemplate(safe);
  activeFile = safe;
  editor.setValue(files[safe]);
  editor.setOption("mode", editorModeForFile(safe));
  switchToCode();
  buildFileTabs();
  markUnsaved();
}
files = Object.assign(Object.create(null), item.code);
activeFile = Object.keys(files)[0];
title.value = item.title;
el("topbar-avatar").textContent = "D";
el("topbar-email").textContent = "Demo";
el("output-placeholder").style.display = "none";
el("html-output-section").style.display = "flex";
document.querySelector(".remix-banner").hidden = !remix;
if (remix) {
  save.textContent = "שמור עותק";
  el("share-btn").hidden = true;
}
editor.setValue(files[activeFile]);
editor.clearHistory();
buildFileTabs();
editor.on("change", () => {
  files[activeFile] = editor.getValue();
  markUnsaved();
});
title.oninput = markUnsaved;
function triggerSave() {
  const data = {
    ...item,
    code: { ...files },
    title: title.value.trim() || "Demo",
  };
  if (remix) {
    const copy = createProject(null, {
      ...data,
      title: data.title + " · Remix",
    });
    location.replace("editor.html?id=" + copy.id);
  } else {
    Object.assign(item, data);
    el("save-status").textContent = "נשמר מקומית";
  }
}
save.onclick = triggerSave;
el("share-btn").onclick = () => {
  state.shared = structuredClone({
    ...item,
    title: title.value,
    code: { ...files },
  });
  location.href = "editor.html?remix=1";
};
el("theme-toggle-btn").onclick = () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  editor.setOption("theme", dark ? "dracula" : "default");
  el("theme-icon").src = "images/" + (dark ? "sun" : "moon") + ".png";
};
function renderImages() {
  const grid = el("images-view-grid");
  grid.replaceChildren();
  const assets = item.images || [];
  el("images-view-count").textContent = assets.length + " תמונות";
  for (const file of assets) {
    const pic = new Image(86);
    pic.src = file.url;
    pic.alt = file.name;
    const cell = document.createElement("div");
    cell.append(pic, document.createElement("br"), file.name);
    grid.append(cell);
  }
}
const policy = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'; frame-src 'none'; worker-src 'none'"><meta name="referrer" content="no-referrer">`;
function runCode() {
  if (projectType === "python") {
    const entry = Object.hasOwn(files, "main.py") ? "main.py" : activeFile;
    output.title = "Python output";
    output.onload = () => {
      output.onload = null;
      output.contentWindow.postMessage({ entry, files }, "*");
    };
    output.src = "python/run.html";
    return;
  }
  output.srcdoc =
    policy +
    buildHtmlPreview(
      files,
      editor.getValue(),
      (item.images || []).map((i) => ({ ...i, url: pilot })),
    );
}
el("refresh-preview-btn").onclick = runCode;
const pilot =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjc5IiBoZWlnaHQ9IjI2NCIgdmlld0JveD0iMCAwIDI3OSAyNjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik0yNTMuMjU3IDEyMi42NTNDMjQ5Ljg5IDEyMS40NTQgMjQ2Ljg1OCAxMjAuOTE3IDI0NC4xMzcgMTIwLjg3NUMyMjcuMzQ0IDEyMC42MTIgMjE3Ljk3OSAxNDEuMTYzIDIxNi40MzUgMTU3Ljg4N0MyMTQuOTMzIDE3NC4xNTMgMjE4LjM5MyAxOTIuMzI0IDIyNC4zNzkgMTk5LjMyNEMyMjUuOTAyIDIwMS4xMDUgMjI3LjUxOSAyMDIuNTQ2IDIyOS4xNTggMjAzLjY5OEMyMzcuODM3IDIwOS43OTggMjUwLjYwNSAyMDguMjM0IDI1OC42MTEgMjAxLjI3NEMyNjkuMTMgMTkyLjEyOSAyNzMuNTcxIDE3NC45OTkgMjc0LjczOCAxNjMuOTQ1QzI3NS4wNTcgMTUyLjY0NSAyNzEuOTc4IDEyOS4zMjIgMjUzLjI1NyAxMjIuNjUzWiIgZmlsbD0iIzE5MTIwNCIgc3Ryb2tlPSIjMUUxNjA2Ii8+CjxwYXRoIGQ9Ik0yNDUuMDQ2IDEyNy40MDlDMjM4Ljg5OCAxMjYuOTMyIDIzMy4wODUgMTMxLjcwOSAyMjkuMzI5IDEzNy43MjNDMjI0LjA3IDE0Ni4xNDUgMjIyLjE0NCAxNTguMzIgMjIyLjI1NSAxNjcuMjQ4QzIyMi4zNTMgMTc1LjE1NSAyMjMuNTA5IDE4NC4wNzcgMjI2LjU3NCAxOTAuODQzQzIyOC4xMDQgMTk0LjIyMiAyMzAuMDk5IDE5Ny4wMzQgMjMyLjY0OCAxOTguOTIyQzIzNS4xODYgMjAwLjgwMiAyMzguMyAyMDEuNzg3IDI0Mi4xMjYgMjAxLjQ3NUMyNTcuMjY0IDIwMC4yMzcgMjY5LjUyNiAxODMuMjAzIDI2OC45NzMgMTU4LjkwMUwyNjguOTM3IDE1Ny43MzlDMjY4LjMxOSAxNTAuMjA3IDI2Ni4xOSAxNDIuMjgyIDI2Mi4yOTUgMTM2LjQxNUMyNTguNDA4IDEzMC41NiAyNTIuNzg4IDEyNi43ODIgMjQ1LjEyNSAxMjcuNDA5TDI0NS4wODUgMTI3LjQxMkwyNDUuMDQ2IDEyNy40MDlaIiBmaWxsPSIjRkFBRTEzIiBzdHJva2U9IiNGQUFFMTMiLz4KPHBhdGggZD0iTTIzNS42NjMgMTYxLjUwMkMyMzQuODcgMTcyLjMyOSAyMzYuOTQ4IDE5Ni43NTggMjUwLjg2OCAxOTcuNjdDMjU5LjkyNSAxOTYuOTMgMjY5Ljc5NCAxNzUuMTExIDI2OC40NjIgMTU4LjgyQzI2Ny43MzYgMTQ5Ljk0MyAyNjQuMzA1IDEzOC4wNCAyNTYuNzk1IDEzMi42ODJDMjU0LjcxOCAxMzEuMTk5IDI1MS45OTIgMTMwLjcxIDI0OS42MSAxMzEuNjI2QzI0Ny4yMSAxMzIuNTQ5IDI0NS41MSAxMzQuMjk2IDI0My4yNzEgMTM3LjMwNUMyMzcuOTkzIDE0NC4zOTggMjM2LjI4NSAxNTMuMDAyIDIzNS42NjMgMTYxLjUwMloiIGZpbGw9IiNFMjhGMDUiIHN0cm9rZT0iI0UyOEYwNSIvPgo8ZWxsaXBzZSBjeD0iMTA2LjQxNyIgY3k9IjI2LjczNjYiIHJ4PSIyNS41Mzk1IiByeT0iMjUuNTM5MyIgdHJhbnNmb3JtPSJyb3RhdGUoLTAuNDAyMDEzIDEwNi40MTcgMjYuNzM2NikiIGZpbGw9ImJsYWNrIi8+CjxlbGxpcHNlIGN4PSIxMDYuNDI1IiBjeT0iMjYuNzM2MyIgcng9IjE5LjQxIiByeT0iMTkuNDA5OSIgdHJhbnNmb3JtPSJyb3RhdGUoLTAuNDAyMDEzIDEwNi40MjUgMjYuNzM2MykiIGZpbGw9IiNGQ0U3QjgiLz4KPHBhdGggZD0iTTkzLjY5MDEgMzEuOTMxN0M5Ny4zMTU3IDM5LjA1NzQgMTAzLjk4NCA0My4wOTY1IDEwOS4xNzIgNDUuMTAzM0MxMDkuNTQxIDQ1Ljc2NjggMTA4Ljg3IDQ2LjEyNzcgMTA2LjU2IDQ2LjE0MzlDOTUuODQwMyA0Ni4yMTkxIDg3LjA4OTMgMzcuNTkwMiA4Ny4wMTQxIDI2Ljg3MDdDODYuOTM4OSAxNi4xNTEyIDk0LjY3NTEgMTEuODI5NiA5NC41NzE4IDEyLjAwNDVDOTEuNTQzIDE3LjEzNDQgOTAuODQxNCAyNi4zMzI5IDkzLjY5MDEgMzEuOTMxN1oiIGZpbGw9IiNGN0Q3OUMiLz4KPHBhdGggZD0iTTEwOS43ODcgMzcuMzlDMTEyLjQ4NCAzNi45NTU5IDExNC4xODEgMzguMDQ5OSAxMTUuMjc2IDM5LjI4MzJDMTE1Ljg0IDM5LjkxODggMTE2LjI0IDQwLjU5MjUgMTE2LjQ5OSA0MS4xMTM5QzExNi42MjcgNDEuMzcyMSAxMTYuNzE3IDQxLjU4NjUgMTE2Ljc3MyA0MS43MzA1QzExNi44MDIgNDEuODAyNCAxMTYuODIxIDQxLjg1NjggMTE2LjgzMiA0MS44ODkyQzExNi44MzcgNDEuOTAyMSAxMTYuODQgNDEuOTExNiAxMTYuODQyIDQxLjkxNzRMMTE2Ljg0MiA0MS45MTgzTDExNi44NjIgNDEuOTc4NUwxMTYuODg2IDQyLjAzNzlMMTI2LjA1NCA2NC4yNzIyTDEwNy4wMTcgNjcuODcyNkwxMDQuNDY4IDQ0LjA2MjFDMTA0LjQ2OSA0NC4wMjU0IDEwNC40NzEgNDMuOTcyNiAxMDQuNDc1IDQzLjkwNTZDMTA0LjQ4NSA0My43NDQ0IDEwNC41MDUgNDMuNTAzMSAxMDQuNTQ3IDQzLjIwNjdDMTA0LjYzMyA0Mi42MDg3IDEwNC44MDcgNDEuODE0NyAxMDUuMTUxIDQxLjAwNTRDMTA1LjgyMiAzOS40MjY2IDEwNy4xMDggMzcuODIxNCAxMDkuNzg3IDM3LjM5WiIgZmlsbD0iIzJGMjkxRCIgc3Ryb2tlPSJibGFjayIgc3Ryb2tlLXdpZHRoPSIzIi8+CjxwYXRoIGQ9Ik0xMTYuNzM2IDE1LjAzODZDMTE3LjQ5OSAxNi4yMDQzIDExNy43NjcgMTcuNzYzNyAxMTcuMDQgMTguOTUyOUMxMTYuMjIxIDIwLjI5MjUgMTE0LjYwMSAyMS4wNTkyIDExMy4wMTcgMjEuMDcwM0MxMTAuNzYgMjEuMDg2MSAxMDcuODk2IDE5LjI3NyAxMDcuODggMTcuMDIwMkMxMDcuODY0IDE0Ljc2MzUgMTA5LjY4MSAxMi45MjA5IDExMS45MzggMTIuOTA1MUMxMTMuNzA1IDEyLjg5MjcgMTE1LjUyNiAxMy4xOTMyIDExNi43MzYgMTUuMDM4NloiIGZpbGw9IiNGQkYyRTIiLz4KPHBhdGggZD0iTTExOC40MjggNjMuOTM3NUwxMjQuMDM5IDYyLjg3NjVDMTIxLjYxNiA1Ny4yNzQ3IDExNi40NTggNDUuMjU2MSAxMTUuMjA5IDQxLjk5NTdDMTEzLjk2IDM4LjczNTQgMTExLjYxIDM4LjYxNTcgMTEwLjU5MSAzOC45NjMzTDExOC40MjggNjMuOTM3NVoiIGZpbGw9IiM4MDc5NkYiLz4KPHBhdGggZD0iTTI1Ny42MDIgMTYyLjU5MkMyNjIuNTg2IDIxNy45ODkgMjIxLjAyNyAyNjQuMjMyIDE0Mi4zMzggMjYwLjY5N0M2My42NzY4IDI2MS4yNDkgMjQuMDY4OCAyMjEuOTUxIDIzLjY0NTkgMTYxLjY4QzIxLjI2NDkgMTEzLjQzNyA3Ny40OTY0IDY2LjAyNzUgMTQwLjk2OSA2NS41ODIyQzIwOS4zODUgNjEuMDE1MSAyNTUuMTQ2IDEwMy44NjkgMjU3LjYwMiAxNjIuNTkyWiIgZmlsbD0iI0ZDRThCQiIgc3Ryb2tlPSJibGFjayIgc3Ryb2tlLXdpZHRoPSI2Ii8+CjxwYXRoIGQ9Ik0xOTcuODM2IDc1Ljk1NTJDMTM1LjE0MSA0OC42OTI1IDc2LjIyNjMgNzguNzA3MyA1MC41NjgxIDEwMS4zMjhDNTAuMTAzOCAxMDEuNzM4IDUwLjkzNzQgMTAyLjg1NyA1MS41MDM4IDEwMi42MDdDNjEuODM3NiA5OC4wNTE4IDgxLjk3NTMgOTQuODY0IDExNS44MzIgMTA2Ljk4MkMxNjcuMzAxIDEyNS40MDUgMTk3LjUzMSAxMDguOTg1IDIwMi4xNzQgOTYuNzMwOEMyMDYuNDUyIDg1LjQ0MTEgMjAxLjkyIDc4LjQ2NTIgMTk3LjgzNiA3NS45NTUyWiIgZmlsbD0iI0ZBQUUxMyIgc3Ryb2tlPSJibGFjayIgc3Ryb2tlLXdpZHRoPSI1Ii8+CjxwYXRoIGQ9Ik0yMzMuMDcxIDEzMy45ODdDMjM1LjA2MSAxMzYuMzU0IDIzNy4xMTQgMTM4LjczIDIzOC44MzcgMTQxLjI5OEMyNDkuOTI2IDE1Ny44MjkgMjQ2LjQxOSAxOTEuMDIzIDIzNi4xNzkgMjA4Ljc1OEMyMzMuNDUyIDIxMy40ODEgMjMwLjEzNyAyMTcuODk4IDIyNi42MTMgMjIyLjA2MUMyMDguMDc2IDI0My45NTkgMTcxLjMyOCAyNDguNDggMTUzLjk0NSAyNDguNjAyQzEyMS4yMjIgMjQ4LjgzMiA2OS4wMzc5IDIzMi4zNDIgNjcuNjE4NSAxNzUuNjUzQzY3LjQ3OTcgMTU1Ljg2NiA3OS4yOTE2IDEzNy4zNDIgMTAxLjUyOSAxMzAuOTc2QzExNi4wNjcgMTI2LjgxNCAxMjkuMDk2IDEyOC43MzkgMTU5Ljc2OCAxMzIuMDk4QzE5MS4wMjcgMTMxLjg3OCAyMTIuNzUgMTA5LjgyIDIzMy4wNzEgMTMzLjk4N1oiIGZpbGw9IiMzNTJFMjIiLz4KPHBhdGggZD0iTTIwNy4zNDkgMTQyLjk5MkMyMjAuNTU5IDE0Mi44OTkgMjMxLjQ1MSAxNTQuODkxIDIzMS41NTcgMTY5LjkwNUMyMzEuNjYyIDE4NC45MTkgMjIwLjkzOSAxOTcuMDYzIDIwNy43MjkgMTk3LjE1NkMxOTQuNTE4IDE5Ny4yNDggMTgzLjYyNyAxODUuMjU2IDE4My41MjIgMTcwLjI0MkMxODMuNDE2IDE1NS4yMjkgMTk0LjEzOCAxNDMuMDg1IDIwNy4zNDkgMTQyLjk5MloiIGZpbGw9ImJsYWNrIiBzdHJva2U9ImJsYWNrIi8+CjxwYXRoIGQ9Ik0yMDcuOTA0IDE0OS41NzRDMjE3LjQ0MiAxNDkuNTA3IDIyNS45MDkgMTU4LjQ1NSAyMjUuOTk0IDE3MC40NTRDMjI2LjA3OCAxODIuNDU0IDIxNy43MzYgMTkxLjUyIDIwOC4xOTkgMTkxLjU4NkMxOTguNjYyIDE5MS42NTMgMTkwLjE5NCAxODIuNzA1IDE5MC4xMSAxNzAuNzA2QzE5MC4wMjYgMTU4LjcwNyAxOTguMzY3IDE0OS42NDEgMjA3LjkwNCAxNDkuNTc0WiIgZmlsbD0iYmxhY2siIHN0cm9rZT0iIzFCQjhCMyIgc3Ryb2tlLXdpZHRoPSI2Ii8+CjxlbGxpcHNlIGN4PSI0LjU5NzEiIGN5PSI1LjEwNzg2IiByeD0iNC41OTcxIiByeT0iNS4xMDc4NiIgdHJhbnNmb3JtPSJtYXRyaXgoMC45NjYyOTggLTAuMjU3NDI2IDAuMjU3NDM0IDAuOTY2Mjk2IDIxMC41MDQgMTU2LjAxKSIgZmlsbD0iI0ZDRkNGQyIvPgo8cGF0aCBkPSJNMTE3LjQ3OCAxNDYuNjg4QzEzMC42ODggMTQ2LjU5NSAxNDEuNTggMTU4LjU4NyAxNDEuNjg1IDE3My42QzE0MS43OTEgMTg4LjYxNCAxMzEuMDY4IDIwMC43NTkgMTE3Ljg1OCAyMDAuODUxQzEwNC42NDcgMjAwLjk0NCA5My43NTU5IDE4OC45NTEgOTMuNjUwNSAxNzMuOTM3QzkzLjU0NTQgMTU4LjkyNCAxMDQuMjY3IDE0Ni43OCAxMTcuNDc4IDE0Ni42ODhaIiBmaWxsPSJibGFjayIgc3Ryb2tlPSJibGFjayIvPgo8cGF0aCBkPSJNMTE4LjAzMyAxNTMuMjY5QzEyNy41NzEgMTUzLjIwMiAxMzYuMDM4IDE2Mi4xNSAxMzYuMTIzIDE3NC4xNUMxMzYuMjA3IDE4Ni4xNDkgMTI3Ljg2NSAxOTUuMjE1IDExOC4zMjggMTk1LjI4MkMxMDguNzkxIDE5NS4zNDkgMTAwLjMyMyAxODYuNDAxIDEwMC4yMzkgMTc0LjQwMUMxMDAuMTU1IDE2Mi40MDIgMTA4LjQ5NiAxNTMuMzM2IDExOC4wMzMgMTUzLjI2OVoiIGZpbGw9ImJsYWNrIiBzdHJva2U9IiMxQkI4QjMiIHN0cm9rZS13aWR0aD0iNiIvPgo8ZWxsaXBzZSBjeD0iNC41OTcxIiBjeT0iNS4xMDc4NiIgcng9IjQuNTk3MSIgcnk9IjUuMTA3ODYiIHRyYW5zZm9ybT0ibWF0cml4KDAuOTY2Mjk4IC0wLjI1NzQyNiAwLjI1NzQzNCAwLjk2NjI5NiAxMjAuNjM3IDE1OS43MDcpIiBmaWxsPSIjRkNGQ0ZDIi8+CjxwYXRoIGQ9Ik0xMzYuNzg4IDIwNS4zMDRDMTU0LjAxIDIxMy43NjQgMTgwLjA1MiAyMDcuNTU0IDE5MC45MiAyMDMuMzkxQzE5OS44OSAyMDAuNjgxIDE5Ny40MjcgMjA4LjcxMyAxOTUuMDc1IDIxMy4wNjdDMTkyLjI0MyAyMTkuOTU0IDE4Ni42NjkgMjI1LjE2OSAxODEuMTAxIDIyOC44MDZDMTczLjUyIDIzMy43NiAxNjMuOTI2IDIzNS4wODggMTU0Ljg3NCAyMzQuODAzQzE0MS41OSAyMzQuMzg1IDEzMS4yNzcgMjIwLjY2NiAxMjguNjU1IDIxMC45NzlDMTI2LjU1NyAyMDMuMjMgMTMzLjIwMyAyMDMuOTY3IDEzNi43ODggMjA1LjMwNFoiIGZpbGw9IiMxOTExMDQiIHN0cm9rZT0iYmxhY2siIHN0cm9rZS13aWR0aD0iMiIvPgo8cGF0aCBkPSJNMTczLjc1NCAyMzIuMTE0QzE2OS42MjMgMjI1Ljg0MyAxNTYuMzcyIDIxNS40ODIgMTM2LjQwOSAyMjQuMjAzQzE0MC41NDEgMjMwLjY0NCAxNTQuMzg3IDIzOC4zOCAxNzMuNzU0IDIzMi4xMTRaIiBmaWxsPSIjQTgyQzJDIi8+CjxwYXRoIGQ9Ik0xOC42Nzg2IDE0MS4zMjRDMjEuNjU2NiAxMzkuOTAzIDI0LjM5NDMgMTM5LjEwNyAyNi44OTk1IDEzOC43OTFDNDMuMzcyOSAxMzYuNzEyIDU0LjA1NzUgMTU2LjY5OSA1Ni45NjE4IDE3My4wNDdDNTkuODIxOCAxODkuMTQ2IDU4LjA2MTYgMjA3LjYyOCA1Mi45MDggMjE1LjE0OUM1MS44NDcgMjE2LjY5NyA1MC43MDc4IDIxOC4wMjcgNDkuNTI5MSAyMTkuMTY0QzQxLjYwMDggMjI2LjgxMyAyNy44OTc5IDIyNi4zNzggMTkuMzY2OCAyMTkuNDA5QzkuMDgyMDQgMjExLjAwNiAzLjYyMDA3IDE5NC45NTQgMS42MTQ3NyAxODQuMzVDMC4zNDQxMTcgMTczLjEyMSAxLjMwMjkgMTQ5LjYxOCAxOC42Nzg2IDE0MS4zMjRaIiBmaWxsPSIjMTkxMjA0IiBzdHJva2U9IiMxRTE2MDYiLz4KPHBhdGggZD0iTTI2Ljk2MiAxNDUuMzM4QzMyLjc5MTUgMTQ0LjMyNCAzOC43NjM2IDE0OC41NTQgNDIuODgxMSAxNTQuMjE4QzQ4LjY0MjMgMTYyLjE0MyA1MS41Mjk0IDE3NC4xMDUgNTIuMTg1OSAxODMuMDExQzUyLjc2NzIgMTkwLjg5NiA1Mi40MjA3IDE5OS44ODkgNTAuMDU5NSAyMDYuOTAxQzQ4Ljg4IDIxMC40MDQgNDcuMjA4IDIxMy4zODEgNDQuOTI4MiAyMTUuNDg1QzQyLjY1ODggMjE3LjU4IDM5Ljc2NDEgMjE4LjgzMSAzNi4wNzk2IDIxOC44NTdDMjguNjYxIDIxOC45MDkgMjEuNjE3NiAyMTQuODU1IDE2LjI2MTIgMjA3LjY0NEMxMS4wNzIyIDIwMC42NTggNy40ODczMiAxOTAuNzMxIDYuNzI3NjMgMTc4LjgxN0w2LjY2MzgzIDE3Ny42NTdDNi42MTMzOSAxNzAuMDk3IDcuOTc2OTEgMTYyLjAxMyAxMS4yMTA5IDE1NS44MjNDMTQuNDM5MiAxNDkuNjQ0IDE5LjQ5OTQgMTQ1LjM5NiAyNi44OCAxNDUuMzQ0TDI2LjkyMSAxNDUuMzQ0TDI2Ljk2MiAxNDUuMzM4WiIgZmlsbD0iI0ZBQUUxMyIgc3Ryb2tlPSIjRkFBRTEzIi8+CjxwYXRoIGQ9Ik0zOC44NjE1IDE3OC40NzFDNDAuNTQ1OCAxODkuMTg2IDQwLjY0MDMgMjEzLjcwNCAyNy4zNzUzIDIxNS44NEMxOC42MzA0IDIxNS45MDIgNy4zMDcyNCAxOTUuMDM4IDcuMTkyNTYgMTc4LjY5NEM3LjEzMDYxIDE2OS44NjUgOS4zNjI4MSAxNTcuODQxIDE1Ljk2NzUgMTUxLjc4N0MxNy45MTMzIDE1MC4wMDQgMjAuNzAxOSAxNDkuMTk2IDIzLjIwNzMgMTUwLjAyNkMyNS40NTUyIDE1MC43NzEgMjcuMTg5NiAxNTIuMzQ2IDI5LjUwMTkgMTU1LjA0QzM1LjE2NyAxNjEuNjQxIDM3LjUzOTUgMTcwLjA2IDM4Ljg2MTUgMTc4LjQ3MVoiIGZpbGw9IiNFMjhGMDUiIHN0cm9rZT0iI0UyOEYwNSIvPgo8cGF0aCBkPSJNMzMuNzY0NyAxODAuNTQ5QzM1LjcyMDggMTkyLjQxMiAzMy4xODQxIDIwMy40MzggMjYuNzk4NCAyMDQuNDkxQzIwLjQxMjcgMjA1LjU0NCAxMy42NTA0IDE5Ni43ODEgMTEuNjk0MiAxODQuOTE4QzkuNzM4MSAxNzMuMDU1IDEzLjMyOSAxNjIuNTg0IDE5LjcxNDYgMTYxLjUzMUMyNi4xMDAzIDE2MC40NzggMzEuODA4NSAxNjguNjg2IDMzLjc2NDcgMTgwLjU0OVoiIGZpbGw9ImJsYWNrIi8+CjxwYXRoIGQ9Ik0xNy40MTI0IDE4MS42ODlDMTcuNDUxNCAxODcuMjM4IDE5LjA5NzEgMTkyLjI0MiAyMS40MjEgMTk1Ljg0MkMyMy43NjM4IDE5OS40NzEgMjYuNzExOCAyMDEuNTU4IDI5LjMwOTggMjAxLjUzOEMyOS40MzA0IDIwMS41MzcgMjkuNTcwMiAyMDEuNTQ3IDI5LjcwMDggMjAxLjU5NEMyOS44MzQ0IDIwMS42NDIgMzAuMDM3MSAyMDEuNzYyIDMwLjEwMzIgMjAyLjAxOEMzMC4xNjIgMjAyLjI0NiAzMC4wNzA2IDIwMi40MzUgMzAuMDE1IDIwMi41MjZDMjkuOTUyMyAyMDIuNjI4IDI5Ljg2ODcgMjAyLjcxNiAyOS43OTAzIDIwMi43ODhDMjkuNDgyNyAyMDMuMDcgMjguOTI4OCAyMDMuMzg3IDI4LjMwNjEgMjAzLjY1NEMyNy42NzE3IDIwMy45MjYgMjYuOTEyNSAyMDQuMTcgMjYuMTY1OSAyMDQuMjc4QzI1LjQ1NDggMjA0LjM4MiAyNC42OTM2IDIwNC4zNjkgMjQuMDYwOSAyMDQuMDgxQzIxLjg2NzMgMjAzLjUzMyAxOS4yMzU0IDIwMS40MjMgMTcuNjQ0IDE5OC44MjlDMTUuODI5OCAxOTYuNTYzIDE0LjI1NzcgMTkzLjMzNyAxMy4xMzMyIDE4OS45MkMxMi4wMDM4IDE4Ni40ODkgMTEuMzExOSAxODIuODI2IDExLjI4OTggMTc5LjY4OUMxMS4yNDEyIDE3Mi43NTIgMTIuMjQ1MSAxNjguNzgyIDE0Ljg1NjMgMTY1LjA3MkMxNS45OTk2IDE2My40NDYgMTguMDQyMSAxNjEuNzc0IDIwLjg1ODYgMTYxLjc1NEMyMS43MDI3IDE2MS43NDggMjIuOTE1OSAxNjIuMDE0IDIzLjc4NzYgMTYyLjM0MkMyNC4yMDg0IDE2Mi41IDI0LjYzMzYgMTYyLjcwMyAyNC44ODM3IDE2Mi45NDlDMjUuMDAzNCAxNjMuMDY4IDI1LjE4NyAxNjMuMjk5IDI1LjE0NDIgMTYzLjYxNUMyNS4xMDAzIDE2My45MzggMjQuODUxOCAxNjQuMTE3IDI0LjY3NDcgMTY0LjIwN0MyMS4yMjkzIDE2NS45NiAxOS4yOTExIDE2OC40MjYgMTguMjY4OCAxNzEuMzc4QzE3LjIzODYgMTc0LjM1MyAxNy4xMzA0IDE3Ny44NDcgMTcuNDExMiAxODEuNjU1TDE3LjQxMjMgMTgxLjY3MUwxNy40MTI0IDE4MS42ODlaIiBmaWxsPSIjQkY3OTA2IiBzdHJva2U9IiNCRjc5MDYiLz4KPC9zdmc+Cg==";
runCode();
// The embedded editor must let keyboard visitors move on to the Run controls.
editor.setOption("extraKeys", {
  ...editor.getOption("extraKeys"),
  Tab: false,
  "Shift-Tab": false,
});
window.changeExample = () => {
  if (projectType === "python") {
    switchToCode();
    const name = Object.keys(files)[0];
    switchFile(name);
    const before = editor.getValue();
    const next = before
      .replace(
        /angle = (91|121)\b/,
        (_, n) => "angle = " + (n === "91" ? 121 : 91),
      )
      .replace(
        /fur = "(#38304a|#884ac0)"/,
        (_, c) => 'fur = "' + (c === "#38304a" ? "#884ac0" : "#38304a") + '"',
      )
      .replace(
        /radius = (32|18)\b/,
        (_, n) => "radius = " + (n === "32" ? 18 : 32),
      );
    editor.setValue(next);
    runCode();
    return;
  }
  const code = files["style.css"];
  if (!code) return;
  switchToCode();
  switchFile("style.css");
  const value = code.includes("#312259")
    ? "#312259"
    : code.match(/#[a-f0-9]{6}/i)?.[0];
  if (!value) return;
  const offset = code.indexOf(value);
  editor.replaceRange(
    value === "#cb4059" ? "#312259" : "#cb4059",
    editor.posFromIndex(offset),
    editor.posFromIndex(offset + 7),
  );
  editor.setSelection(
    editor.posFromIndex(offset),
    editor.posFromIndex(offset + 7),
  );
  runCode();
};
