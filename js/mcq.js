/*
  mcq.js
  ------
  Drives the MCQ Practice view.
  - Reads class / chapter / difficulty / mode from the controls in index.html.
  - Uses MCQ_BANK (js/mcq-bank.js). Questions are never mixed between classes.
  - Practice mode: instant green/red feedback, correct answer, explanation and steps.
  - Quiz mode: no feedback until the end, then a score and review.
  - Statistics are stored in localStorage under their own key (mcq_stats_v1).
*/

const MCQ_STORE_KEY = "mcq_stats_v1";
const MCQ_QUIZ_LENGTH = 5;

const mcqState = {
  classId: null,
  chapterId: null,
  difficulty: "easy",
  mode: "practice",
  questions: [],
  index: 0,
  answers: [],   // { chosen, correct, question }
  answered: false
};

const mcqStats = loadMcqStats();

/* ---------- Storage ---------- */
function loadMcqStats() {
  try {
    const raw = localStorage.getItem(MCQ_STORE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* ignore corrupt storage */ }
  return { total: 0, correct: 0, byClass: {} };
}

function saveMcqStats() {
  try { localStorage.setItem(MCQ_STORE_KEY, JSON.stringify(mcqStats)); } catch (e) { /* ignore */ }
}

function recordAnswer(classId, isCorrect) {
  mcqStats.total += 1;
  if (isCorrect) mcqStats.correct += 1;
  if (!mcqStats.byClass[classId]) mcqStats.byClass[classId] = { total: 0, correct: 0 };
  mcqStats.byClass[classId].total += 1;
  if (isCorrect) mcqStats.byClass[classId].correct += 1;
  saveMcqStats();
}

/* ---------- Helpers ---------- */
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const LETTERS = ["A", "B", "C", "D"];

function mcqEscape(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function difficultyLabel(d) {
  return { easy: "Easy", medium: "Medium", advanced: "Advanced" }[d] || d;
}

/* ---------- Populate class & chapter selectors ---------- */
function initMcqSelectors() {
  const classSel = document.getElementById("mcqClass");
  const chapterSel = document.getElementById("mcqChapter");
  if (!classSel || !chapterSel) return;

  classSel.innerHTML = CLASSES.map((c) => `<option value="${c.id}">${c.name}</option>`).join("");

  // Default to the class chosen on the dashboard, if there is one.
  let startClass = "class9";
  try {
    const saved = JSON.parse(localStorage.getItem("mgp_state_v1") || "{}");
    if (saved.classId) startClass = saved.classId;
  } catch (e) { /* ignore */ }
  classSel.value = startClass;

  classSel.addEventListener("change", () => fillChapters(classSel.value));
  fillChapters(classSel.value);
}

function fillChapters(classId) {
  const chapterSel = document.getElementById("mcqChapter");
  const chapters = getMcqChapters(classId);
  chapterSel.innerHTML = chapters.length
    ? chapters.map((ch) => `<option value="${ch.id}">${ch.name}</option>`).join("")
    : '<option value="">No chapters yet</option>';
  updateMcqStatsPanel();
}

/* ---------- Build a quiz / practice set ---------- */
function buildQuestionSet(classId, chapterId, difficulty, mode) {
  const chapter = getMcqChapters(classId).find((ch) => ch.id === chapterId);
  if (!chapter) return [];
  let pool = (chapter.questions[difficulty] || []).map((q) => ({
    ...q,
    classId,
    chapterId,
    chapterName: chapter.name,
    difficulty
  }));
  pool = shuffle(pool);
  if (mode === "quiz") pool = pool.slice(0, MCQ_QUIZ_LENGTH);
  // Shuffle options per question while tracking the correct answer.
  return pool.map((q) => {
    const order = shuffle([0, 1, 2, 3]);
    return {
      ...q,
      options: order.map((i) => q.options[i]),
      answer: order.indexOf(q.answer),
      steps: q.steps || []
    };
  });
}

/* ---------- Start ---------- */
function startMcq() {
  const errorEl = document.getElementById("mcqError");
  errorEl.hidden = true;

  const classId = document.getElementById("mcqClass").value;
  const chapterId = document.getElementById("mcqChapter").value;
  const difficulty = document.querySelector('input[name="mcqDifficulty"]:checked')?.value || "easy";
  const mode = document.querySelector('input[name="mcqMode"]:checked')?.value || "practice";

  const questions = buildQuestionSet(classId, chapterId, difficulty, mode);
  if (!questions.length) {
    errorEl.textContent = "No questions are available for this chapter and difficulty yet.";
    errorEl.hidden = false;
    return;
  }

  Object.assign(mcqState, { classId, chapterId, difficulty, mode, questions, index: 0, answers: [], answered: false });

  document.getElementById("mcqResult").hidden = true;
  document.getElementById("mcqQuiz").hidden = false;
  renderQuestion();
}

/* ---------- Render one question ---------- */
function renderQuestion() {
  const q = mcqState.questions[mcqState.index];
  const className = CLASSES.find((c) => c.id === mcqState.classId)?.name || mcqState.classId;

  document.getElementById("mcqMeta").textContent =
    `${className} · ${q.chapterName} · ${difficultyLabel(mcqState.difficulty)} · ${mcqState.mode === "quiz" ? "Quiz" : "Practice"}`;
  document.getElementById("mcqProgress").textContent =
    `Question ${mcqState.index + 1} of ${mcqState.questions.length}`;
  document.getElementById("mcqQuestion").textContent = q.q;

  const optionsEl = document.getElementById("mcqOptions");
  optionsEl.innerHTML = q.options.map((opt, i) => `
    <button type="button" class="mcq-option" data-index="${i}">
      <span class="mcq-letter">${LETTERS[i]}</span>
      <span class="mcq-text">${mcqEscape(opt)}</span>
    </button>`).join("");

  optionsEl.querySelectorAll(".mcq-option").forEach((btn) => {
    btn.addEventListener("click", () => chooseOption(Number(btn.dataset.index)));
  });

  const feedback = document.getElementById("mcqFeedback");
  feedback.hidden = true;
  feedback.innerHTML = "";
  mcqState.answered = false;

  const nextBtn = document.getElementById("mcqNextBtn");
  nextBtn.hidden = true;
  nextBtn.textContent = mcqState.index === mcqState.questions.length - 1 ? "See Result" : "Next Question";

  document.getElementById("mcqQuiz").scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------- Answer a question ---------- */
function chooseOption(chosen) {
  if (mcqState.answered) return;
  mcqState.answered = true;

  const q = mcqState.questions[mcqState.index];
  const isCorrect = chosen === q.answer;
  mcqState.answers.push({ chosen, correct: q.answer, question: q });
  recordAnswer(mcqState.classId, isCorrect);

  const buttons = document.querySelectorAll("#mcqOptions .mcq-option");
  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (mcqState.mode === "practice") {
      if (i === q.answer) btn.classList.add("correct");
      if (i === chosen && !isCorrect) btn.classList.add("wrong");
    } else if (i === chosen) {
      btn.classList.add("selected");
    }
  });

  if (mcqState.mode === "practice") {
    showFeedback(q, chosen, isCorrect);
  }

  const nextBtn = document.getElementById("mcqNextBtn");
  nextBtn.hidden = false;
  nextBtn.onclick = nextQuestion;
  if (mcqState.mode === "quiz") {
    nextBtn.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  updateMcqStatsPanel();
}

function showFeedback(q, chosen, isCorrect) {
  const box = document.getElementById("mcqFeedback");
  const stepsHtml = q.steps && q.steps.length
    ? `<h4>Step-by-step solution</h4><ol class="steps">${q.steps.map((s) => `<li>${mcqEscape(s)}</li>`).join("")}</ol>`
    : "";
  box.innerHTML = `
    <p class="mcq-verdict ${isCorrect ? "ok" : "bad"}">${isCorrect ? "Correct!" : "Not quite."}</p>
    ${isCorrect ? "" : `<p><strong>Your answer:</strong> ${mcqEscape(q.options[chosen])}</p>`}
    <p><strong>Correct answer:</strong> ${LETTERS[q.answer]}. ${mcqEscape(q.options[q.answer])}</p>
    <h4>Why this is correct</h4>
    <p>${mcqEscape(q.explanation)}</p>
    ${stepsHtml}`;
  box.hidden = false;
}

/* ---------- Move on / finish ---------- */
function nextQuestion() {
  if (mcqState.index < mcqState.questions.length - 1) {
    mcqState.index += 1;
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("mcqQuiz").hidden = true;
  const result = document.getElementById("mcqResult");
  result.hidden = false;

  const correct = mcqState.answers.filter((a) => a.chosen === a.correct).length;
  const total = mcqState.questions.length;
  const pct = Math.round((correct / total) * 100);

  document.getElementById("mcqScore").textContent = `${correct} / ${total} correct (${pct}%)`;
  document.getElementById("mcqScoreNote").textContent =
    pct >= 80 ? "Excellent work. Try the Advanced level next."
      : pct >= 50 ? "Good effort. Review the explanations and try again."
      : "Keep practising. Read the explanations, then retry the Easy level.";

  document.getElementById("mcqReview").innerHTML = mcqState.answers.map((a, i) => {
    const ok = a.chosen === a.correct;
    return `<div class="mcq-review-item ${ok ? "ok" : "bad"}">
      <p><strong>Q${i + 1}.</strong> ${mcqEscape(a.question.q)}</p>
      <p>Your answer: ${LETTERS[a.chosen]}. ${mcqEscape(a.question.options[a.chosen])} ${ok ? "✓" : "✗"}</p>
      ${ok ? "" : `<p>Correct: ${LETTERS[a.correct]}. ${mcqEscape(a.question.options[a.correct])}</p>`}
      <p class="hint">${mcqEscape(a.question.explanation)}</p>
    </div>`;
  }).join("");

  updateMcqStatsPanel();
  result.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------- Statistics panel ---------- */
function updateMcqStatsPanel() {
  const total = mcqStats.total;
  const acc = total ? Math.round((mcqStats.correct / total) * 100) : 0;
  const totalEl = document.getElementById("mcqTotal");
  const accEl = document.getElementById("mcqAccuracy");
  if (totalEl) totalEl.textContent = total;
  if (accEl) accEl.textContent = acc + "%";

  const list = document.getElementById("mcqClassStats");
  if (!list) return;
  const entries = Object.keys(mcqStats.byClass);
  list.innerHTML = entries.length
    ? entries.map((id) => {
        const s = mcqStats.byClass[id];
        const name = CLASSES.find((c) => c.id === id)?.name || id;
        const a = s.total ? Math.round((s.correct / s.total) * 100) : 0;
        return `<li><strong>${mcqEscape(name)}</strong>: ${s.correct} / ${s.total} correct (${a}%)</li>`;
      }).join("")
    : '<li class="empty">No MCQ answers yet.</li>';
}

/* ---------- Wiring ---------- */
function initMcq() {
  initMcqSelectors();
  updateMcqStatsPanel();

  const startBtn = document.getElementById("mcqStartBtn");
  if (startBtn) startBtn.addEventListener("click", startMcq);

  const restartBtn = document.getElementById("mcqRestartBtn");
  if (restartBtn) restartBtn.addEventListener("click", startMcq);

  // Refresh the stats panel whenever the MCQ view is opened.
  document.querySelectorAll('.nav-btn[data-view="mcq"]').forEach((b) =>
    b.addEventListener("click", updateMcqStatsPanel)
  );
}

document.addEventListener("DOMContentLoaded", initMcq);