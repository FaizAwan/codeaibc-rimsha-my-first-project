/*
  admin.js
  --------
  Admin panel logic. Edits CLASSES, BOARDS and CHAPTERS and saves them to
  localStorage under "mathGeniusProCurriculum". The student app (app.js)
  reads from the curriculum loaded in curriculum.js, so the admin overrides
  are applied below on load.
  Demo password: admin123 (change ADMIN_PASSWORD below).
*/

(function () {
  "use strict";

  const ADMIN_PASSWORD = "admin123";
  const CURR_KEY = "mathGeniusProCurriculum";
  const AI_KEY = "mathGeniusProAI";
  const $ = (id) => document.getElementById(id);

  // ---------- Load / save curriculum overrides ----------
  try {
    const saved = JSON.parse(localStorage.getItem(CURR_KEY));
    if (saved) {
      if (Array.isArray(saved.classes)) { CLASSES.length = 0; saved.classes.forEach((c) => CLASSES.push(c)); }
      if (Array.isArray(saved.boards)) { BOARDS.length = 0; saved.boards.forEach((b) => BOARDS.push(b)); }
      if (saved.chapters && typeof saved.chapters === "object") {
        Object.keys(CHAPTERS).forEach((k) => delete CHAPTERS[k]);
        Object.assign(CHAPTERS, saved.chapters);
      }
    }
  } catch (e) { /* ignore corrupt data */ }

  function persist() {
    try {
      localStorage.setItem(CURR_KEY, JSON.stringify({ classes: CLASSES, boards: BOARDS, chapters: CHAPTERS }));
    } catch (e) { alert("Could not save: storage is blocked."); }
  }
  function msg(text) { $("adminMsg").textContent = text; }

  // ---------- Login ----------
  $("loginBtn").addEventListener("click", tryLogin);
  $("adminPass").addEventListener("keydown", (e) => { if (e.key === "Enter") tryLogin(); });
  function tryLogin() {
    if ($("adminPass").value === ADMIN_PASSWORD) {
      $("loginCard").hidden = true;
      $("adminConsole").hidden = false;
      $("loginError").hidden = true;
      renderAll();
    } else {
      $("loginError").hidden = false;
    }
  }

  // ---------- Classes ----------
  function renderClassSelectors() {
    const pick = $("classPick");
    const chPick = $("chapterClass");
    pick.innerHTML = "";
    chPick.innerHTML = "";
    CLASSES.forEach((c) => {
      pick.appendChild(new Option(c.name + " (" + c.level + ")", c.id));
      chPick.appendChild(new Option(c.name, c.id));
    });
    loadClassFields();
    renderChapterAdmin();
    renderTopicChapterOptions();
  }
  function loadClassFields() {
    const c = CLASSES.find((x) => x.id === $("classPick").value) || CLASSES[0];
    if (!c) return;
    $("className").value = c.name;
    $("classLevel").value = c.level;
  }
  $("classPick").addEventListener("change", loadClassFields);
  $("saveClassBtn").addEventListener("click", () => {
    const c = CLASSES.find((x) => x.id === $("classPick").value);
    if (!c) return;
    c.name = $("className").value.trim() || c.name;
    c.level = $("classLevel").value.trim() || c.level;
    persist();
    renderClassSelectors();
    msg("Class saved: " + c.name);
  });
  $("newClassBtn").addEventListener("click", () => {
    const name = prompt("Class name (e.g. Class 13):");
    if (!name) return;
    const id = "cls" + Date.now();
    CLASSES.push({ id, name: name.trim(), level: "Custom" });
    CHAPTERS[id] = [];
    persist();
    renderClassSelectors();
    msg("Class added: " + name);
  });

  // ---------- Boards ----------
  function renderBoards() {
    const ul = $("boardList");
    ul.innerHTML = "";
    BOARDS.forEach((b, i) => {
      const li = document.createElement("li");
      li.textContent = b + " ";
      const del = document.createElement("button");
      del.className = "btn ghost";
      del.textContent = "Remove";
      del.addEventListener("click", () => {
        if (BOARDS.length <= 1) { alert("Keep at least one board."); return; }
        BOARDS.splice(i, 1);
        persist();
        renderBoards();
      });
      li.appendChild(del);
      ul.appendChild(li);
    });
  }
  $("addBoardBtn").addEventListener("click", () => {
    const b = $("newBoard").value.trim();
    if (!b) return;
    if (BOARDS.includes(b)) { alert("This board already exists."); return; }
    BOARDS.push(b);
    persist();
    $("newBoard").value = "";
    renderBoards();
    msg("Board added: " + b);
  });

  // ---------- Chapters & topics ----------
  function renderChapterAdmin() {
    const cid = $("chapterClass").value || (CLASSES[0] && CLASSES[0].id);
    const box = $("chapterAdmin");
    box.innerHTML = "";
    const chapters = CHAPTERS[cid] || [];
    if (!chapters.length) {
      box.innerHTML = '<p class="empty">No chapters yet for this class.</p>';
      return;
    }
    chapters.forEach((ch, i) => {
      const div = document.createElement("div");
      div.className = "chapter";
      const h = document.createElement("h3");
      h.textContent = ch.title + " (" + ch.topics.length + " topic(s))";
      const del = document.createElement("button");
      del.className = "btn ghost";
      del.textContent = "Delete chapter";
      del.addEventListener("click", () => {
        if (!confirm("Delete this chapter?")) return;
        chapters.splice(i, 1);
        persist();
        renderChapterAdmin();
        renderTopicChapterOptions();
      });
      div.appendChild(h);
      div.appendChild(del);
      box.appendChild(div);
    });
  }
  $("chapterClass").addEventListener("change", () => { renderChapterAdmin(); renderTopicChapterOptions(); });
  $("addChapterBtn").addEventListener("click", () => {
    const title = $("newChapterTitle").value.trim();
    const cid = $("chapterClass").value;
    if (!title) return;
    if (!CHAPTERS[cid]) CHAPTERS[cid] = [];
    CHAPTERS[cid].push({ id: "ch" + Date.now(), title, topics: [] });
    persist();
    $("newChapterTitle").value = "";
    renderChapterAdmin();
    renderTopicChapterOptions();
    msg("Chapter added: " + title);
  });

  function renderTopicChapterOptions() {
    const sel = $("topicChapter");
    sel.innerHTML = "";
    const cid = $("chapterClass").value;
    (CHAPTERS[cid] || []).forEach((ch) => sel.appendChild(new Option(ch.title, ch.id)));
  }

  $("addTopicBtn").addEventListener("click", () => {
    const cid = $("chapterClass").value;
    const chId = $("topicChapter").value;
    const ch = (CHAPTERS[cid] || []).find((c) => c.id === chId);
    const title = $("topicTitleInput").value.trim();
    if (!ch) { msg("Add a chapter first."); return; }
    if (!title) { msg("Enter a topic title."); return; }
    const formulas = $("topicFormulasInput").value.split("\n").map((s) => s.trim()).filter(Boolean);
    const steps = $("exSteps").value.split("\n").map((s) => s.trim()).filter(Boolean);
    const examples = $("exQ").value.trim()
      ? [{ q: $("exQ").value.trim(), steps: steps.length ? steps : ["(no steps given)"], a: $("exA").value.trim() }]
      : [];
    ch.topics.push({
      id: "tp" + Date.now(),
      title,
      explain: $("topicExplainInput").value.trim(),
      formulas,
      examples
    });
    persist();
    ["topicTitleInput", "topicExplainInput", "topicFormulasInput", "exQ", "exSteps", "exA"].forEach((id) => ($(id).value = ""));
    renderChapterAdmin();
    msg("Topic added to " + ch.title + ".");
  });

  // ---------- AI settings ----------
  function loadAi() {
    try {
      const a = JSON.parse(localStorage.getItem(AI_KEY)) || {};
      $("aiProvider").value = a.provider || "";
      $("aiModel").value = a.model || "";
    } catch (e) { /* ignore */ }
  }
  $("saveAiBtn").addEventListener("click", () => {
    localStorage.setItem(AI_KEY, JSON.stringify({ provider: $("aiProvider").value.trim(), model: $("aiModel").value.trim() }));
    msg("AI settings saved.");
  });

  function renderAll() {
    renderClassSelectors();
    renderBoards();
    loadAi();
  }
})();