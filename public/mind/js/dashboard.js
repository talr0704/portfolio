import { state, createProject, duplicateProject } from "./store.js";
const STARTER_CODE = {
  python: { "main.py": 'print("Hello, MindPlay!")\n' },
  html: {
    "index.html": `<!DOCTYPE html>
<html>
<head>
  <title>My Page</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Hello MindPlay!</h1>
  <script src="script.js"><\/script>
</body>
</html>`,
    "style.css": `body {
  font-family: sans-serif;
}
`,
    "script.js": `console.log("Hello MindPlay!");
`,
  },
};

let currentUser = { uid: "demo" };
const auth = { currentUser };
let selectedType = "python";
let deleteTarget = null; // { id, title }
let currentFolderId = "all"; // "all" | "root" | folder id
let allProjects = [];
let allFolders = [];
let foldersAvailable = true;
let sortDirection = "newest"; // "newest" | "oldest"
let projectSearchQuery = "";
let selectionMode = false;
let selectedProjectIds = new Set();
// ── New project modal ────────────────────────────────────
let zipMode = false;
let parsedZip = null; // { codeFiles: {}, imageFiles: [{name, file}] }
const createProjectBtn = document.getElementById("create-project-btn");
const createProjectBtnDefaultLabel = createProjectBtn.textContent;
const zipUploadStatusEl = document.getElementById("zip-upload-status");

const CODE_EXTS = new Set(["py", "html", "css", "js", "json", "txt"]);
const IMAGE_EXTS = new Set(["png", "jpg", "jpeg", "gif", "svg", "webp"]);

function setZipUploadStatus(message = "") {
  if (!zipUploadStatusEl) return;
  if (!message) {
    zipUploadStatusEl.textContent = "";
    zipUploadStatusEl.hidden = true;
    return;
  }
  zipUploadStatusEl.textContent = message;
  zipUploadStatusEl.hidden = false;
}
function openNewProjectModal(type = "python") {
  document.getElementById("project-title-input").value = "";
  selectedType = type;
  zipMode = false;
  parsedZip = null;
  setZipUploadStatus("");
  document.getElementById("src-empty-btn").classList.add("active");
  document.getElementById("src-zip-btn").classList.remove("active");
  document
    .querySelector(".new-project-source-toggle")
    ?.classList.remove("is-zip");
  document.getElementById("zip-section").style.display = "none";
  document.getElementById("zip-preview").style.display = "none";
  document.getElementById("zip-drop-label").textContent =
    "גרור תיקיית זיפ לכאן או לחץ בשביל להעלות";
  document.getElementById("zip-file-input").value = "";
  document.getElementById("new-project-modal").style.display = "flex";
  setTimeout(() => document.getElementById("project-title-input").focus(), 100);
}

document
  .getElementById("new-project-btn")
  .addEventListener("click", () => openNewProjectModal("python"));
document
  .getElementById("new-html-project-btn")
  .addEventListener("click", () => openNewProjectModal("html"));

document.getElementById("cancel-modal").addEventListener("click", () => {
  setZipUploadStatus("");
  document.getElementById("new-project-modal").style.display = "none";
});

document
  .getElementById("create-project-btn")
  .addEventListener("click", async () => {
    const title =
      document.getElementById("project-title-input").value.trim() ||
      "פרויקט שלי";
    const btn = document.getElementById("create-project-btn");
    btn.disabled = true;
    setZipUploadStatus("");

    try {
      let codeToSave = STARTER_CODE[selectedType];
      const ref = await createProject(currentUser.uid, {
        title,
        type: selectedType,
        code: codeToSave,
        folderId:
          currentFolderId !== "all" && currentFolderId !== "root"
            ? currentFolderId
            : null,
      });
      const projectId = ref.id;
      window.location.href = "editor.html?id=" + projectId;
    } catch (e) {
      console.error(e);
      alert("אירעה שגיאה ביצירת הפרויקט.");
      btn.disabled = false;
      btn.textContent = createProjectBtnDefaultLabel;
      setZipUploadStatus("");
    }
  });

// ── Delete modal ─────────────────────────────────────────
document.getElementById("cancel-delete").addEventListener("click", () => {
  document.getElementById("delete-modal").style.display = "none";
});

document
  .getElementById("confirm-delete")
  .addEventListener("click", async () => {
    if (!deleteTarget) return;
    try {
      if (deleteTarget.type === "folder") {
        await deleteFolderAndMoveProjectsToRoot(
          currentUser.uid,
          deleteTarget.id,
        );
        if (currentFolderId === deleteTarget.id) currentFolderId = "all";
      } else {
        await deleteProject(currentUser.uid, deleteTarget.id);
      }
    } catch (e) {
      console.error(e);
    }
    document.getElementById("delete-modal").style.display = "none";
    await loadProjects();
  });

function projectFolderId(project) {
  return project.folderId ?? null;
}

function isInsideFolder() {
  return currentFolderId !== "all" && currentFolderId !== "root";
}

function timestampToTime(value) {
  if (value?.toDate) return value.toDate().getTime();
  if (value instanceof Date) return value.getTime();
  if (typeof value === "number") return value;
  if (typeof value === "string") {
    const parsed = Date.parse(value);
    return Number.isNaN(parsed) ? 0 : parsed;
  }
  return 0;
}

function itemModifiedTime(item) {
  return timestampToTime(
    item?.updatedAt ||
      item?.lastModified ||
      item?.lastChange ||
      item?.createdAt,
  );
}

function itemCreatedTime(item) {
  return timestampToTime(item?.createdAt);
}

function folderModifiedTime(folder) {
  const projectTimes = allProjects
    .filter((p) => projectFolderId(p) === folder.id)
    .map(itemModifiedTime);
  return Math.max(itemModifiedTime(folder), 0, ...projectTimes);
}

function dashboardItemCreatedTime(item) {
  return itemCreatedTime(item.data);
}

function formatModifiedDateFromTime(time) {
  return time ? new Date(time).toLocaleDateString("he-IL") : "עכשיו";
}

function compareCreatedAt(a, b) {
  const oldestFirst = itemCreatedTime(a) - itemCreatedTime(b);
  return sortDirection === "newest" ? -oldestFirst : oldestFirst;
}

function compareDashboardItemsCreatedAt(a, b) {
  const oldestFirst = dashboardItemCreatedTime(a) - dashboardItemCreatedTime(b);
  return sortDirection === "newest" ? -oldestFirst : oldestFirst;
}

function applyDashboardSort(items) {
  return [...items].sort(compareCreatedAt);
}

function updateSortControl() {
  const sortBtn = document.getElementById("sort-projects-btn");
  const sortLabel = document.getElementById("sort-projects-label");
  const sortIcon = sortBtn?.querySelector(".dashboard-sort-icon");
  const label = sortDirection === "newest" ? "מהחדש לישן" : "מהישן לחדש";
  if (sortLabel) sortLabel.textContent = "מיון";
  if (sortIcon) {
    sortIcon.classList.toggle("sort-newest", sortDirection === "newest");
    sortIcon.classList.toggle("sort-oldest", sortDirection === "oldest");
  }
  if (sortBtn) {
    sortBtn.setAttribute("aria-pressed", "true");
    sortBtn.setAttribute("aria-label", `מיון: ${label}`);
    sortBtn.setAttribute("title", label);
  }
}

function visibleProjects() {
  const normalizedQuery = projectSearchQuery.trim().toLocaleLowerCase("he");
  const projects = isInsideFolder()
    ? allProjects.filter((p) => projectFolderId(p) === currentFolderId)
    : normalizedQuery
      ? allProjects
      : allProjects.filter((p) => projectFolderId(p) === null);
  const filteredProjects = normalizedQuery
    ? projects.filter((project) =>
        String(project.title ?? project.name ?? "")
          .toLocaleLowerCase("he")
          .includes(normalizedQuery),
      )
    : projects;
  return applyDashboardSort(filteredProjects);
}

function visibleFolders() {
  const folders =
    foldersAvailable && !isInsideFolder() && !projectSearchQuery.trim()
      ? allFolders
      : [];
  return applyDashboardSort(folders);
}

function pruneSelectedProjects(visibleProjectIds = null) {
  const allowed =
    visibleProjectIds || new Set(visibleProjects().map((p) => p.id));
  selectedProjectIds = new Set(
    [...selectedProjectIds].filter((id) => allowed.has(id)),
  );
}

function updateSelectionControls() {
  const selectBtn = document.getElementById("select-projects-btn");
  const checkbox = document.getElementById("selection-action-checkbox");
  const bulkMoveBtn = document.getElementById("bulk-move-btn");
  if (selectBtn)
    selectBtn.setAttribute("aria-pressed", selectionMode ? "true" : "false");
  if (checkbox) checkbox.classList.toggle("checked", selectionMode);
  if (bulkMoveBtn) {
    bulkMoveBtn.hidden = !selectionMode || selectedProjectIds.size === 0;
    bulkMoveBtn.textContent = isInsideFolder() ? "העבר" : "העבר לתיקייה";
  }
}

function folderName(folderId) {
  if (!folderId) return "ללא תיקייה";
  return allFolders.find((f) => f.id === folderId)?.name || "תיקייה";
}

function folderCreateErrorMessage(e) {
  if (e?.code === "permission-denied")
    return "אין הרשאה ליצור תיקייה. יש לפרוס את Firebase rules.";
  if (e?.code === "unauthenticated") return "נא להתחבר מחדש לפני יצירת תיקייה.";
  if (e?.code === "unavailable") return "אין חיבור לרשת. נסה שוב בעוד רגע.";
  return "שגיאה ביצירת תיקייה. נסה שנית";
}

function openCreateFolderModal(defaultName = "") {
  const modal = document.getElementById("create-folder-modal");
  const input = document.getElementById("create-folder-input");
  const saveBtn = document.getElementById("create-folder-save");
  const cancelBtn = document.getElementById("create-folder-cancel");
  if (!modal || !input || !saveBtn || !cancelBtn) return Promise.resolve(null);

  return new Promise((resolve) => {
    let settled = false;
    const close = (value) => {
      if (settled) return;
      settled = true;
      modal.classList.remove("is-open");
      modal.style.display = "none";
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("create-folder-modal-open");
      saveBtn.removeEventListener("click", onSave);
      cancelBtn.removeEventListener("click", onCancel);
      modal.removeEventListener("click", onBackdrop);
      input.removeEventListener("input", updateSaveState);
      input.removeEventListener("keydown", onKeydown);
      document.removeEventListener("keydown", onDocumentKeydown);
      resolve(value);
    };
    const updateSaveState = () => {
      saveBtn.disabled = input.value.trim().length === 0;
    };
    const onSave = () => {
      const clean = input.value.trim();
      if (!clean) return;
      close(clean);
    };
    const onCancel = () => close(null);
    const onBackdrop = (e) => {
      if (e.target === modal) close(null);
    };
    const onKeydown = (e) => {
      if (e.key === "Enter") onSave();
      if (e.key === "Escape") close(null);
    };
    const onDocumentKeydown = (e) => {
      if (e.key === "Escape") close(null);
    };

    input.value = defaultName;
    updateSaveState();
    modal.style.display = "flex";
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("create-folder-modal-open");
    saveBtn.addEventListener("click", onSave);
    cancelBtn.addEventListener("click", onCancel);
    modal.addEventListener("click", onBackdrop);
    input.addEventListener("input", updateSaveState);
    input.addEventListener("keydown", onKeydown);
    document.addEventListener("keydown", onDocumentKeydown);
    requestAnimationFrame(() => input.focus());
  });
}

async function createNewFolderFromPrompt() {
  const authUid = auth.currentUser?.uid ?? null;
  const uid = authUid || currentUser?.uid || null;
  if (!uid) {
    showToast("נא להתחבר מחדש לפני יצירת תיקייה.", true);
    return;
  }
  const clean = await openCreateFolderModal();
  if (!clean) return;
  const btn = document.getElementById("top-new-folder-btn");
  if (btn) btn.disabled = true;
  try {
    const ref = await createFolder(uid, { name: clean });
    foldersAvailable = true;
    currentFolderId = ref.id;
    await loadProjects();
  } catch (e) {
    console.error("[folders] createFolder failed", e?.code || e?.message || e);
    showToast(folderCreateErrorMessage(e), true);
  } finally {
    if (btn) btn.disabled = false;
  }
}

document
  .getElementById("top-new-folder-btn")
  .addEventListener("click", createNewFolderFromPrompt);

function renderFolderToolbar() {
  const bar = document.getElementById("folder-toolbar");
  if (bar) bar.style.display = "none";
}

function renderDashboardHeader(projectCount, folderCount) {
  const header = document.querySelector(".dashboard-header");
  const title = document.getElementById("dashboard-title");
  const count = document.getElementById("project-count");
  const newFolderBtn = document.getElementById("top-new-folder-btn");
  const folder = isInsideFolder()
    ? allFolders.find((f) => f.id === currentFolderId)
    : null;
  const insideFolder = Boolean(folder);

  header?.classList.toggle("dashboard-header-folder", insideFolder);
  if (insideFolder) {
    title.innerHTML = `<button class="dashboard-home-title" id="dashboard-home-title" type="button">הפרויקטים שלי</button> / ${esc(folder.name || "תיקייה")}`;
  } else {
    title.textContent = "הפרויקטים שלי";
  }
  count.textContent = insideFolder
    ? "מיון בתיקייה"
    : `${projectCount} פרויקט${projectCount !== 1 ? "ים" : ""}${folderCount ? ` · ${folderCount} תיקיות` : ""}`;
  if (newFolderBtn) newFolderBtn.style.display = insideFolder ? "none" : "";
  updateSelectionControls();
  updateSortControl();
}

function renderFolderCard(folder) {
  const title = esc(folder.name || "תיקייה");
  const modifiedTime = folderModifiedTime(folder);
  const date = formatModifiedDateFromTime(modifiedTime);
  const count = allProjects.filter(
    (p) => projectFolderId(p) === folder.id,
  ).length;
  return `
        <div class="project-card folder-card" data-folder-card-id="${esc(folder.id)}">
          <div class="card-top">
            <div class="folder-card-icon" aria-hidden="true">
              <img src="images/folder-icon.png" alt="" class="folder-card-icon-img" />
              <span class="folder-card-icon-fallback" hidden>📁</span>
            </div>
            <div class="project-card-body">
              <h3 class="project-name">${title}</h3>
              <p class="project-meta">${count} פרויקט${count !== 1 ? "ים" : ""} · last change: ${date}</p>
            </div>
          </div>
          <div class="project-card-actions">
            <button class="btn-folder-open" data-folder-id="${esc(folder.id)}">פתח</button>

            <button class="btn-folder-delete" data-folder-id="${esc(folder.id)}" data-folder-name="${title}">מחק</button>
          </div>
        </div>`;
}

function renderProjectCard(p) {
  const color = p.type === "html" ? "card-html" : "card-python";
  const date = p.updatedAt?.toDate
    ? p.updatedAt.toDate().toLocaleDateString("he-IL")
    : "עכשיו";
  const title = esc(p.title ?? p.name ?? "ללא שם");
  const typeLabel = p.type === "html" ? "HTML & CSS" : "Python";
  const folderLabel = esc(folderName(projectFolderId(p)));
  const thumb =
    p.images && p.images.length > 0
      ? `<img src="${esc(p.images[0].url)}" alt="" class="project-thumb" loading="lazy" />`
      : `<div class="project-card-icon project-card-icon-${esc(p.type)}">${p.type === "html" ? "HTML" : "PY"}</div>`;
  const isSelected = selectedProjectIds.has(p.id);

  return `
        <div class="project-card ${color}${selectionMode ? " is-selectable" : ""}${isSelected ? " is-selected" : ""}" data-project-card-id="${p.id}" draggable="${selectionMode ? "false" : "true"}">
          ${selectionMode ? `<input type="checkbox" class="project-select-checkbox" data-id="${p.id}" aria-label="בחר פרויקט ${title}" ${isSelected ? "checked" : ""} />` : ""}
          <div class="card-top">
            ${thumb}
            <div class="project-card-body">
              <h3 class="project-name">${title}</h3>
              <p class="project-meta">${typeLabel} · ${date} · <span class="project-folder-label">${folderLabel}</span></p>
            </div>
          </div>
          <div class="project-card-actions">
            <a href="editor.html?id=${encodeURIComponent(p.id)}&type=${encodeURIComponent(p.type || "python")}${p.publicId ? `&public=${encodeURIComponent(p.publicId)}&owner=${encodeURIComponent(currentUser.uid)}` : ""}" class="btn-open">פתח</a>

            <button class="btn-duplicate" data-id="${p.id}" title="שכפל פרויקט">שכפל</button>
            <button class="btn-del" data-id="${p.id}" data-title="${title}" title="מחק פרויקט">מחק</button>
          </div>
        </div>`;
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  renderFolderToolbar();

  const projects = visibleProjects();
  const folders = visibleFolders();
  const visibleProjectIds = new Set(projects.map((p) => p.id));
  pruneSelectedProjects(visibleProjectIds);
  renderDashboardHeader(projects.length, folders.length);
  const searchStatus = document.getElementById("project-search-status");
  if (searchStatus) {
    searchStatus.textContent = projectSearchQuery.trim()
      ? `נמצאו ${projects.length} פרויקטים`
      : "";
  }

  if (projects.length === 0 && folders.length === 0) {
    const inFolder = isInsideFolder();
    const isSearching = Boolean(projectSearchQuery.trim());
    grid.innerHTML = `
          <div class="empty-state">
            <h2>${isSearching ? "לא נמצאו פרויקטים" : inFolder ? "אין פרויקטים בתיקייה הזו" : "עדיין אין פרויקטים"}</h2>
            <p>${isSearching ? "אפשר לנסות שם אחר בחיפוש." : inFolder ? "אפשר ליצור כאן פרויקט חדש." : 'לחץ על <strong>"+ פרויקט חדש"</strong> כדי להתחיל לכתוב קוד.'}</p>
          </div>`;
    return;
  }

  const dashboardItems = [
    ...folders.map((folder) => ({ kind: "folder", data: folder })),
    ...projects.map((project) => ({ kind: "project", data: project })),
  ];
  const orderedItems = [...dashboardItems].sort(compareDashboardItemsCreatedAt);
  grid.innerHTML = orderedItems
    .map((item) =>
      item.kind === "folder"
        ? renderFolderCard(item.data)
        : renderProjectCard(item.data),
    )
    .join("");

  function toggleProjectSelection(projectId) {
    if (!projectId) return;
    if (selectedProjectIds.has(projectId)) selectedProjectIds.delete(projectId);
    else selectedProjectIds.add(projectId);
    renderProjects();
  }

  grid.querySelectorAll(".project-select-checkbox").forEach((input) => {
    input.addEventListener("click", (e) => e.stopPropagation());
    input.addEventListener("change", () =>
      toggleProjectSelection(input.dataset.id),
    );
  });

  grid.querySelectorAll(".project-card.is-selectable").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".project-card-actions, a, button, input")) return;
      toggleProjectSelection(card.dataset.projectCardId);
    });
  });

  grid.querySelectorAll(".folder-card-icon-img").forEach((img) => {
    img.addEventListener(
      "error",
      () => {
        img.hidden = true;
        const fallback = img.nextElementSibling;
        if (fallback) fallback.hidden = false;
      },
      { once: true },
    );
  });

  enableProjectDragToFolders(grid, projects);

  grid.querySelectorAll(".btn-folder-open").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFolderId = btn.dataset.folderId;
      selectionMode = false;
      selectedProjectIds.clear();
      renderProjects();
    });
  });

  grid.querySelectorAll(".btn-folder-delete").forEach((btn) => {
    btn.addEventListener("click", () => {
      const folder = allFolders.find((f) => f.id === btn.dataset.folderId);
      if (!folder) return;
      deleteTarget = {
        id: folder.id,
        title: folder.name || "תיקייה",
        type: "folder",
      };
      document.getElementById("delete-modal-title").textContent =
        "מחיקת תיקייה";
      document.getElementById("delete-modal-subject").textContent = "התיקייה";
      document.getElementById("delete-project-name").textContent =
        deleteTarget.title;
      document.getElementById("delete-modal").style.display = "flex";
    });
  });

  grid.querySelectorAll(".btn-del").forEach((btn) => {
    btn.addEventListener("click", () => {
      deleteTarget = {
        id: btn.dataset.id,
        title: btn.dataset.title,
        type: "project",
      };
      document.getElementById("delete-modal-title").textContent =
        "מחיקת פרויקט";
      document.getElementById("delete-modal-subject").textContent = "הפרויקט";
      document.getElementById("delete-project-name").textContent =
        btn.dataset.title;
      document.getElementById("delete-modal").style.display = "flex";
    });
  });

  // ── Per-project duplicate ─────────────────────────────
  grid.querySelectorAll(".btn-duplicate").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (!currentUser) {
        window.location.href = "index.html";
        return;
      }
      btn.disabled = true;
      btn.textContent = "...";
      try {
        await duplicateProject(currentUser.uid, btn.dataset.id);
        showToast("הפרויקט שוכפל בהצלחה ✓");
        await loadProjects(); // refresh the grid
      } catch (e) {
        console.error("Duplicate project error:", e);
        showToast("שגיאה בשכפול הפרויקט. נסה שנית.", true);
        btn.disabled = false;
        btn.textContent = "שכפל";
      }
    });
  });
}

let draggedProjectId = null;
let activeDropFolderId = null;

function clearFolderDropTargets(grid) {
  grid
    .querySelectorAll(".folder-card.is-drop-target")
    .forEach((card) => card.classList.remove("is-drop-target"));
  activeDropFolderId = null;
}

function enableProjectDragToFolders(grid, projects) {
  draggedProjectId = null;
  activeDropFolderId = null;
  const projectIds = new Set(projects.map((project) => project.id));

  grid
    .querySelectorAll(".project-card[data-project-card-id]")
    .forEach((card) => {
      card.addEventListener("dragstart", (e) => {
        if (
          selectionMode ||
          e.target.closest(".project-card-actions, a, button, input")
        ) {
          e.preventDefault();
          return;
        }
        const projectId = card.dataset.projectCardId;
        if (!projectIds.has(projectId)) {
          e.preventDefault();
          return;
        }
        draggedProjectId = projectId;
        card.classList.add("is-dragging");
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", projectId);
        e.dataTransfer.setData("application/x-mindplay-project-id", projectId);
      });

      card.addEventListener("dragend", () => {
        card.classList.remove("is-dragging");
        clearFolderDropTargets(grid);
        draggedProjectId = null;
      });
    });

  grid
    .querySelectorAll(".folder-card[data-folder-card-id]")
    .forEach((folderCard) => {
      folderCard.addEventListener("dragover", (e) => {
        if (!draggedProjectId) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
        if (activeDropFolderId !== folderCard.dataset.folderCardId) {
          clearFolderDropTargets(grid);
          activeDropFolderId = folderCard.dataset.folderCardId;
        }
        folderCard.classList.add("is-drop-target");
      });

      folderCard.addEventListener("dragleave", (e) => {
        if (folderCard.contains(e.relatedTarget)) return;
        folderCard.classList.remove("is-drop-target");
        if (activeDropFolderId === folderCard.dataset.folderCardId)
          activeDropFolderId = null;
      });

      folderCard.addEventListener("drop", async (e) => {
        if (!draggedProjectId || !currentUser) return;
        e.preventDefault();
        const targetFolderId = folderCard.dataset.folderCardId;
        const projectId =
          e.dataTransfer.getData("application/x-mindplay-project-id") ||
          draggedProjectId;
        clearFolderDropTargets(grid);
        if (!projectId || !targetFolderId) return;

        try {
          await moveProjectToFolder(currentUser.uid, projectId, targetFolderId);
          const folder = allFolders.find((f) => f.id === targetFolderId);
          showToast(`הפרויקט הועבר לתיקייה ${folder?.name || "הנבחרת"} ✓`);
          await loadProjects();
        } catch (err) {
          console.error("Drag project to folder failed:", err);
          showToast("שגיאה בהעברת הפרויקט לתיקייה. נסה שנית.", true);
        } finally {
          draggedProjectId = null;
        }
      });
    });
}

document.getElementById("dashboard-title")?.addEventListener("click", (e) => {
  if (!e.target.closest("#dashboard-home-title")) return;
  currentFolderId = "all";
  selectionMode = false;
  selectedProjectIds.clear();
  renderProjects();
});

document.getElementById("sort-projects-btn")?.addEventListener("click", () => {
  sortDirection = sortDirection === "newest" ? "oldest" : "newest";
  renderProjects();
});

document
  .getElementById("project-search")
  ?.addEventListener("input", (event) => {
    projectSearchQuery = event.target.value;
    document
      .getElementById("project-search-field")
      ?.classList.toggle("has-value", Boolean(projectSearchQuery));
    renderProjects();
  });

document
  .getElementById("select-projects-btn")
  ?.addEventListener("click", () => {
    selectionMode = !selectionMode;
    selectedProjectIds.clear();
    renderProjects();
  });

function closeMoveFolderModal(result = null) {
  const modal = document.getElementById("move-folder-modal");
  if (!modal || !moveFolderModalResolve) return;
  const resolve = moveFolderModalResolve;
  moveFolderModalResolve = null;
  document.body.classList.remove("move-folder-modal-open");
  document.removeEventListener("keydown", onMoveFolderModalKeydown);
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  window.setTimeout(() => {
    if (!modal.classList.contains("is-open")) modal.style.display = "none";
  }, 220);
  resolve(result);
}

function updateMoveFolderArrows() {
  const list = document.getElementById("move-folder-list");
  const prev = document.getElementById("move-folder-prev");
  const next = document.getElementById("move-folder-next");
  if (!list || !prev || !next) return;
  const maxScroll = Math.max(0, list.scrollWidth - list.clientWidth);
  const shouldShow = allFolders.length > 5 && maxScroll > 1;
  prev.hidden = !shouldShow;
  next.hidden = !shouldShow;
  if (!shouldShow) return;
  const current = Math.max(0, Math.min(maxScroll, list.scrollLeft));
  prev.disabled = current <= 1;
  next.disabled = current >= maxScroll - 1;
}

function scrollMoveFolderList(direction) {
  const list = document.getElementById("move-folder-list");
  if (!list) return;
  const maxScroll = Math.max(0, list.scrollWidth - list.clientWidth);
  const amount = Math.max(96, Math.floor(list.clientWidth * 0.8));
  const nextLeft = Math.max(
    0,
    Math.min(maxScroll, list.scrollLeft + direction * amount),
  );
  list.scrollTo({ left: nextLeft, behavior: "smooth" });
  window.setTimeout(updateMoveFolderArrows, 260);
}

function onMoveFolderModalKeydown(e) {
  if (e.key === "Escape") closeMoveFolderModal(null);
}

let moveFolderModalResolve = null;
function openMoveFolderModal() {
  const modal = document.getElementById("move-folder-modal");
  const list = document.getElementById("move-folder-list");
  const closeBtn = document.getElementById("move-folder-close");
  const prev = document.getElementById("move-folder-prev");
  const next = document.getElementById("move-folder-next");
  if (!modal || !list || !closeBtn || !prev || !next)
    return Promise.resolve(null);

  if (moveFolderModalResolve) closeMoveFolderModal(null);
  list.innerHTML = allFolders
    .map(
      (folder) => `
        <button class="move-folder-card" type="button" data-folder-id="${esc(folder.id)}" title="${esc(folder.name || "תיקייה")}">
          <img src="images/folder-icon.png" alt="" aria-hidden="true" />
          <span class="move-folder-name">${esc(folder.name || "תיקייה")}</span>
        </button>
      `,
    )
    .join("");
  list.scrollLeft = 0;

  return new Promise((resolve) => {
    moveFolderModalResolve = resolve;
    modal.style.display = "flex";
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("move-folder-modal-open");
    requestAnimationFrame(() => {
      modal.classList.add("is-open");
      updateMoveFolderArrows();
      list.querySelector(".move-folder-card")?.focus({ preventScroll: true });
    });
    document.addEventListener("keydown", onMoveFolderModalKeydown);
  });
}

document.getElementById("move-folder-modal")?.addEventListener("click", (e) => {
  if (e.target.id === "move-folder-modal") closeMoveFolderModal(null);
});
document
  .getElementById("move-folder-close")
  ?.addEventListener("click", () => closeMoveFolderModal(null));
document.getElementById("move-folder-list")?.addEventListener("click", (e) => {
  const card = e.target.closest(".move-folder-card");
  if (card) closeMoveFolderModal(card.dataset.folderId || null);
});
document
  .getElementById("move-folder-list")
  ?.addEventListener("scroll", updateMoveFolderArrows, { passive: true });
document
  .getElementById("move-folder-prev")
  ?.addEventListener("click", () => scrollMoveFolderList(-1));
document
  .getElementById("move-folder-next")
  ?.addEventListener("click", () => scrollMoveFolderList(1));

async function moveSelectedProjects(targetFolderId, ids) {
  const btn = document.getElementById("bulk-move-btn");
  if (btn) btn.disabled = true;
  try {
    await Promise.all(
      ids.map((id) => moveProjectToFolder(currentUser.uid, id, targetFolderId)),
    );
    showToast(
      isInsideFolder()
        ? "הפרויקטים הועברו למסך הבית ✓"
        : "הפרויקטים הועברו לתיקייה ✓",
    );
    selectionMode = false;
    selectedProjectIds.clear();
    await loadProjects();
  } catch (e) {
    console.error(e);
    showToast("שגיאה בהעברת הפרויקטים. נסה שנית.", true);
  } finally {
    if (btn) btn.disabled = false;
  }
}

document
  .getElementById("bulk-move-btn")
  ?.addEventListener("click", async () => {
    const ids = [...selectedProjectIds];
    if (!ids.length || !currentUser) return;
    let targetFolderId = null;

    if (!isInsideFolder()) {
      if (!allFolders.length) {
        showToast("אין תיקיות קיימות להעברה.", true);
        return;
      }
      targetFolderId = await openMoveFolderModal();
      if (targetFolderId === null) return;
    }

    await moveSelectedProjects(targetFolderId, ids);
  });

// ── Load & render projects ───────────────────────────────
async function loadProjects() {
  const grid = document.getElementById("projects-grid");
  grid.innerHTML =
    '<div class="loading-spinner"><div class="spinner"></div><p>טוען...</p></div>';

  try {
    allProjects = await listProjects(currentUser.uid);
    try {
      allFolders = await listFolders(currentUser.uid);
      foldersAvailable = true;
    } catch (folderError) {
      // Folder support is additive. If folder reads fail because rules/indexes
      // are not deployed yet, keep the legacy projects page working.
      console.warn(
        "[folders] Could not load project folders; showing projects without folder controls.",
        folderError,
      );
      allFolders = [];
      foldersAvailable = false;
      currentFolderId = "all";
    }
    if (
      currentFolderId !== "all" &&
      currentFolderId !== "root" &&
      !allFolders.some((f) => f.id === currentFolderId)
    ) {
      currentFolderId = "all";
    }
    renderProjects();
  } catch (e) {
    console.error(e);
    grid.innerHTML =
      '<p class="error-msg">לא ניתן לטעון פרויקטים. נסה לרענן.</p>';
  }
}

// ── Toast helper ─────────────────────────────────────────
let _toastTimer = null;
function showToast(msg, isError = false) {
  const el = document.getElementById("dashboard-toast");
  if (!el) return;
  clearTimeout(_toastTimer);
  el.textContent = msg;
  el.classList.toggle("toast-error", isError);
  el.classList.add("show");
  _toastTimer = setTimeout(() => el.classList.remove("show"), 3000);
}

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

document.getElementById("user-name").textContent = "Demo";
document.getElementById("new-project-btn").textContent = "פרויקט Python";
const listProjects = () => state.projects.slice(),
  listFolders = () => state.folders.slice();
const deleteProject = (_, id) =>
  (state.projects = state.projects.filter((p) => p.id !== id));
const createFolder = (_, folder) => {
  const item = { ...folder, id: crypto.randomUUID(), createdAt: Date.now() };
  state.folders.push(item);
  return item;
};
const moveProjectToFolder = (_, id, folderId) => {
  state.projects.find((p) => p.id === id).folderId = folderId;
};
function deleteFolderAndMoveProjectsToRoot(_, id) {
  state.projects.forEach((p) => {
    if (p.folderId === id) p.folderId = null;
  });
  state.folders = state.folders.filter((f) => f.id !== id);
}
loadProjects();
