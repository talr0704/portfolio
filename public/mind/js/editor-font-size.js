export const EDITOR_FONT_SIZE_STORAGE_KEY = "mindplayCodeFontSize";
export const DEFAULT_EDITOR_FONT_SIZE = 12;
export const MIN_EDITOR_FONT_SIZE = 10;
export const MAX_EDITOR_FONT_SIZE = 26;
export const MIN_OUTPUT_FONT_SIZE = 13;

export function normalizeEditorFontSize(value) {
  if (value === null || value === undefined || value === "") {
    return DEFAULT_EDITOR_FONT_SIZE;
  }

  const numericValue = Number(value);
  if (!Number.isFinite(numericValue)) return DEFAULT_EDITOR_FONT_SIZE;
  return Math.min(MAX_EDITOR_FONT_SIZE, Math.max(MIN_EDITOR_FONT_SIZE, Math.round(numericValue)));
}

export function getEditorFontSize(storage = localStorage) {
  return normalizeEditorFontSize(storage.getItem(EDITOR_FONT_SIZE_STORAGE_KEY));
}

export function setEditorFontSize(size, storage = localStorage) {
  const normalizedSize = normalizeEditorFontSize(size);
  storage.setItem(EDITOR_FONT_SIZE_STORAGE_KEY, String(normalizedSize));
  return normalizedSize;
}

export function applyEditorFontSize(editor, size) {
  const normalizedSize = normalizeEditorFontSize(size);
  const wrapper = editor.getWrapperElement();
  wrapper.style.setProperty("font-size", `${normalizedSize}px`, "important");

  const scroll = typeof editor.getScrollInfo === "function" ? editor.getScrollInfo() : null;
  editor.refresh();
  if (scroll && typeof editor.scrollTo === "function") editor.scrollTo(scroll.left, scroll.top);
  return normalizedSize;
}

export function applyOutputFontSize(outputElement, editorSize) {
  if (!outputElement) return MIN_OUTPUT_FONT_SIZE;

  const normalizedEditorSize = normalizeEditorFontSize(editorSize);
  const outputSize = MIN_OUTPUT_FONT_SIZE + Math.max(0, normalizedEditorSize - DEFAULT_EDITOR_FONT_SIZE);
  outputElement.style.setProperty("font-size", `${outputSize}px`, "important");
  return outputSize;
}

export function setupEditorFontSize({ editor, outputElement, decreaseButton, increaseButton, storage = localStorage }) {
  let currentSize = applyEditorFontSize(editor, getEditorFontSize(storage));
  applyOutputFontSize(outputElement, currentSize);

  decreaseButton?.addEventListener("click", () => {
    currentSize = setEditorFontSize(currentSize - 2, storage);
    applyEditorFontSize(editor, currentSize);
    applyOutputFontSize(outputElement, currentSize);
  });
  increaseButton?.addEventListener("click", () => {
    currentSize = setEditorFontSize(currentSize + 2, storage);
    applyEditorFontSize(editor, currentSize);
    applyOutputFontSize(outputElement, currentSize);
  });

  return currentSize;
}
