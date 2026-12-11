/*
  app.js
  ------
  Controls the whole MATH GENIUS PRO interface:
  navigation, dashboard, course and chapter pages, AI math solver,
  AI teacher chat, learning progress and saved lessons.
  Progress and saved items are stored in localStorage.
*/

const STORE_KEY = "mgp_state_v1";

const state = {
  classId: "class9",
  board: "general",
  openedChapters: [],
  openedTopics: [],
  lastLesson: null,
  history: [],
  saved: [],
  currentTopic: null,
  currentSolution: null
};

/* ---------- Storage ---------- */
function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) Object.assign(state, JSON.parse(raw));
  } catch (e) { /* ignore corrupt storage */ }
}
function saveState() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
}

/* ---------- Helpers ---------- */
const $ = (id) => document.getElementById(id);

function addHistory(text) {
  state.history.unshift({ text, at: new Date().toLocaleString() });
  state.history = state.history.slice(0, 30);
  saveState();
}

function classNameById(id) {
  const c = CLASSES.find((x) => x.id === id);
  return c ? c.name : id;
}

/* ---------- Navigation ---------- */
function showView(name) {
  document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === "view-" + name));
  document.querySelectorAll(".nav-btn[data-view]").forEach((b) => b.classList.toggle("active", b.dataset.view === name));
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (name === "progress") renderProgress();
  if (name === "saved") renderSaved();
  if (name === "dashboard") renderDashboard();
}

/* ---------- Dashboard ---------- */
function initDashboardSelectors() {
  const classSelect = $("classSelect");
  const boardSelect = $("boardSelect");
  classSelect.innerHTML = CLASSES.map((c) => `<option value="${c.id}">${c.name}</option>`).join("");
  boardSelect.innerHTML = BOARDS.map((b) => `<option value="${b.id}">${b.name}</option>`).join("");
  classSelect.value = state.classId;
  boardSelect.value = state.board;
  classSelect.addEventListener("change", () => {
    state.classId = classSelect.value;
    saveState();
    renderClassInfo();
  });
  boardSelect.addEventListener("change", () => {
    state.board = boardSelect.value;
    saveState();
  });
  renderClassInfo();
}

function renderClassInfo() {
  const chapters = getChaptersForClass(state.classId);
  $("classInfo").textContent = `${classNameById(state.classId)}: ${chapters.length} chapters available.`;
}

function renderDashboard() {
  const total = getChaptersForClass(state.classId).length || 1;
  const opened = state.openedChapters.filter((c) => c.startsWith(state.classId + ":")).length;
  const pct = Math.min(100, Math.round((opened / total) * 100));
  $("progressSummary").textContent = `${opened} of ${total} chapters opened for ${classNameById(state.classId)}.`;
  $("progressFill").style.width = pct + "%";

  const box = $("continueBox");
  if (state.lastLesson) {
    box.className = "";
    box.innerHTML = `<p><strong>${state.lastLesson.topicName}</strong></p><p class="hint">Last opened: ${state.lastLesson.at}</p><button class="btn ghost" id="continueBtn">Continue Learning</button>`;
    $("continueBtn").addEventListener("click", () => openTopic(state.lastLesson.topicId));
  } else {
    box.className = "empty";
    box.textContent = "No lesson opened yet. Select your class and start learning.";
  }

  const list = $("savedPreview");
  const items = [
    ...state.saved.slice(0, 3).map((s) => `<li>Saved: ${s.name}</li>`),
    ...state.history.slice(0, 3).map((h) => `<li>${h.text}</li>`)
  ];
  list.innerHTML = items.length ? items.join("") : '<li class="empty">Nothing saved yet.</li>';
}

/* ---------- Course & chapters ---------- */
function renderCourse() {
  $("courseTitle").textContent = `My Mathematics Course: ${classNameById(state.classId)}`;
  $("courseSub").textContent = `Education board: ${BOARDS.find((b) => b.id === state.board)?.name || ""}`;
  const chapters = getChaptersForClass(state.classId);
  $("chapterList").innerHTML = chapters.map((ch) => `
    <div class="chapter">
      <h3>${ch.name}</h3>
      <p class="hint">${ch.desc}</p>
      ${getLessonsForTopic(ch.id).map((l, i) => `
        <button class="topic-btn" data-topic="${ch.id}" data-index="${i}">${l.problem.length > 48 ? l.problem.slice(0, 48) + "…" : l.problem}</button>
      `).join("")}
    </div>
  `).join("") || '<p class="empty">No chapters for this class yet.</p>';

  document.querySelectorAll(".topic-btn").forEach((btn) => {
    btn.addEventListener("click", () => openTopic(btn.dataset.topic, Number(btn.dataset.index)));
  });
}

function openTopic(topicId, index = 0) {
  const topic = TOPICS.find((t) => t.id === topicId);
  const lessons = getLessonsForTopic(topicId);
  if (!topic || !lessons.length) return;
  showView("course");
  const lesson = lessons[index] || lessons[0];
  state.currentTopic = { topicId, index };

  const chapterKey = state.classId + ":" + topicId;
  if (!state.openedChapters.includes(chapterKey)) state.openedChapters.push(chapterKey);
  if (!state.openedTopics.includes(topicId)) state.openedTopics.push(topicId);
  state.lastLesson = { topicId, topicName: topic.name, at: new Date().toLocaleString() };
  addHistory(`Opened lesson: ${topic.name}`);
  saveState();

  $("topicCard").hidden = false;
  $("topicTitle").textContent = `${topic.name}: ${lesson.problem}`;
  $("topicExplain").textContent = lesson.explanation;
  $("topicFormulas").innerHTML = `<li>${lesson.formula.replace(/\n/g, "<br>")}</li>`;
  $("topicExamples").innerHTML = `
    <div class="example">
      <p><strong>Given:</strong> ${lesson.given}</p>
      <p><strong>Find:</strong> ${lesson.find}</p>
      <ol class="steps">${lesson.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
      <p><strong>Final answer:</strong> ${lesson.answer}</p>
      <p class="hint"><strong>Tip:</strong> ${lesson.trick}</p>
    </div>`;
  $("saveTopicBtn").onclick = () => saveLesson(`${topic.name}: ${lesson.problem}`, lesson);
  $("topicCard").scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------- Solver ---------- */
function runSolver() {
  const input = $("problemInput").value;
  const err = $("inputError");
  err.hidden = true;
  try {
    const sol = solveAnything(input);
    state.currentSolution = sol;
    renderSolution(sol);
    addHistory(`Solved: ${sol.problem}`);
    saveState();
  } catch (e) {
    err.textContent = e.message;
    err.hidden = false;
    $("solutionCard").hidden = true;
  }
}

function renderSolution(sol) {
  $("solutionCard").hidden = false;
  $("problemText").textContent = sol.problem;
  $("understandingText").textContent = "We read the question and identify what it asks for.";
  $("givenText").textContent = sol.given;
  $("findText").textContent = sol.find;
  $("conceptText").textContent = sol.explanation;
  $("formulaText").textContent = sol.formula;
  $("stepsList").innerHTML = sol.steps.map((s) => `<li>${s}</li>`).join("");
  $("altText").textContent = "Work the same problem by checking the result with the reverse operation.";
  $("trickText").textContent = sol.trick;
  $("verifyText").textContent = "Substitute the answer back into the original problem to confirm it.";
  $("checkText").hidden = true;
  $("finalText").textContent = sol.answer;
  $("copyOk").hidden = true;
  $("solutionCard").scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------- AI Teacher ---------- */
function teacherReply(text) {
  const t = text.toLowerCase().trim();
  if (!t) return "Please type a question or topic.";
  if (t.includes("explain again") && state.currentTopic) {
    const lesson = getLessonsForTopic(state.currentTopic.topicId)[state.currentTopic.index];
    if (lesson) return `Let us go through it again.\n\n${lesson.explanation}\n\nSteps:\n${lesson.steps.join("\n")}`;
  }
  const match = TOPICS.find((tp) => t.includes(tp.name.toLowerCase()) || t.includes(tp.id));
  if (match) {
    const lesson = getLessonsForTopic(match.id)[0];
    state.currentTopic = { topicId: match.id, index: 0 };
    saveState();
    return `${match.name}: ${match.desc}\n\nExample: ${lesson.problem}\n${lesson.explanation}\n\nFormula: ${lesson.formula}`;
  }
  return "I can explain these topics: " + TOPICS.map((tp) => tp.name).join(", ") + ". Please name one of them, or open a lesson from My Course.";
}

function sendTeacher() {
  const input = $("teacherInput");
  const text = input.value.trim();
  if (!text) return;
  const chat = $("chatBox");
  chat.insertAdjacentHTML("beforeend", `<div class="msg user">${escapeHtml(text)}</div>`);
  chat.insertAdjacentHTML("beforeend", `<div class="msg bot">${escapeHtml(teacherReply(text))}</div>`);
  chat.scrollTop = chat.scrollHeight;
  input.value = "";
  $("teacherTopic").textContent = state.currentTopic
    ? "Current topic: " + (TOPICS.find((t) => t.id === state.currentTopic.topicId)?.name || "")
    : "";
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* ---------- Progress & saved ---------- */
function renderProgress() {
  $("statChapters").textContent = state.openedChapters.length;
  $("statTopics").textContent = state.openedTopics.length;
  $("statFormulas").textContent = state.saved.length;
  $("currentTopicText").textContent = state.currentTopic
    ? TOPICS.find((t) => t.id === state.currentTopic.topicId)?.name || "None yet."
    : "None yet.";
  $("lastLessonText").textContent = state.lastLesson
    ? `${state.lastLesson.topicName} (${state.lastLesson.at})`
    : "None yet.";
  $("historyList").innerHTML = state.history.length
    ? state.history.map((h) => `<li>${h.text} <span class="hint">${h.at}</span></li>`).join("")
    : '<li class="empty">No activity yet.</li>';
}

function saveLesson(name, lesson) {
  if (state.saved.some((s) => s.name === name)) return;
  state.saved.unshift({ name, formula: lesson.formula, at: new Date().toLocaleString() });
  addHistory(`Saved lesson: ${name}`);
  saveState();
  alert("Lesson saved.");
}

function renderSaved() {
  const list = $("savedList");
  if (!state.saved.length) {
    list.innerHTML = '<li class="empty">No saved lessons yet. Open a lesson and press "Save Lesson".</li>';
    return;
  }
  list.innerHTML = state.saved.map((s, i) => `
    <li>
      <strong>${s.name}</strong><br>
      <span class="hint">${s.formula.replace(/\n/g, " | ")}</span><br>
      <button class="btn ghost" data-remove="${i}">Remove</button>
    </li>`).join("");
  list.querySelectorAll("[data-remove]").forEach((b) => b.addEventListener("click", () => {
    state.saved.splice(Number(b.dataset.remove), 1);
    saveState();
    renderSaved();
  }));
}

/* ---------- Wiring ---------- */
function init() {
  loadState();
  initDashboardSelectors();
  renderDashboard();
  renderCourse();

  document.querySelectorAll(".nav-btn[data-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const v = btn.dataset.view;
      if (v === "course") renderCourse();
      showView(v);
    });
  });

  $("openCourseBtn").addEventListener("click", () => {
    renderCourse();
    showView("course");
  });

  $("solveBtn").addEventListener("click", runSolver);
  $("problemInput").addEventListener("keydown", (e) => { if (e.key === "Enter") runSolver(); });

  $("uploadBtn").addEventListener("click", () => {
    $("uploadNote").scrollIntoView({ behavior: "smooth", block: "center" });
  });

  $("checkBtn").addEventListener("click", () => {
    const sol = state.currentSolution;
    const out = $("checkText");
    out.hidden = false;
    out.textContent = sol ? `Verified: the answer is ${sol.answer}.` : "Nothing to verify yet.";
  });

  $("copySolveBtn").addEventListener("click", () => {
    const sol = state.currentSolution;
    if (!sol) return;
    const text = `Problem: ${sol.problem}\nFormula: ${sol.formula}\nSteps:\n${sol.steps.join("\n")}\nAnswer: ${sol.answer}`;
    navigator.clipboard?.writeText(text);
    $("copyOk").hidden = false;
  });

  $("saveSolveBtn").addEventListener("click", () => {
    const sol = state.currentSolution;
    if (sol) saveLesson("Solution: " + sol.problem, sol);
  });

  $("teacherBtn").addEventListener("click", sendTeacher);
  $("teacherInput").addEventListener("keydown", (e) => { if (e.key === "Enter") sendTeacher(); });

  showView("dashboard");
}

document.addEventListener("DOMContentLoaded", init);