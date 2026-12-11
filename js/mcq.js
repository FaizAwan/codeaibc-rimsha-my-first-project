/*
  mcq.js
  ------
  Drives the MCQ Practice view.
  - Reads class / chapter / difficulty / mode from the controls in index.html.
  - Uses MCQ_BANK (js/mcq-bank.js). Questions are never mixed between classes.
  - Practice mode: one question at a time. The chosen answer is checked at once
    (green = correct, red = wrong), the explanation is shown, and the next
    question loads automatically after 2 seconds. A Next button is always visible.
  - Quiz mode: fixed-length set, no feedback until the end, then score and review.
  - Previous, Restart and Stop controls, progress bar and counters.
  - Each question accepts only one answer (no multiple selections).
  - Statistics are stored in localStorage under their own key (mcq_stats_v1).
*/

const MCQ_STORE_KEY = "mcq_stats_v1";
const MCQ_QUIZ_LENGTH = 5;
const MCQ_AUTO_NEXT_MS = 2000;

const mcqState = {
  classId: null,
  chapterId: null,
  difficulty: "easy",
  mode: "practice",
  questions: [],
  index: 0,
  answers: [],   // one entry per question index: { chosen, correct, question }
  answered: false,
  timer: null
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

function $m(id) { return document.getElementById(id); }

function clearTimer() {
  if (mcqState.timer) {
    clearTimeout(mcqState.timer);
    mcqState.timer = null;
  }
}

/* ---------- Populate class & chapter selectors ---------- */
function initMcqSelectors() {
  const classSel = $m("mcqClass");
  const chapterSel = $m("mcqChapter");
  if (!classSel || !chapterSel) return;

  classSel.innerHTML = CLASSES.map((c) => `<option value="${c.id}">${c.name}</option>`).join("");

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
  const chapterSel = $m("mcqChapter");
  const chapters = getMcqChapters(classId);
  chapterSel.innerHTML = chapters.length
    ? chapters.map((ch) => `<option value="${ch.id}">${ch.name}</option>`).join("")
    : '<option value="">No chapters yet</option>';
  updateMcqStatsPanel();
}

/* ---------- Build a question set ---------- */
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
  // Practice mode continues through every available question; Quiz mode is fixed length.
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
  clearTimer();
  const errorEl = $m("mcqError");
  errorEl.hidden = true;

  const classId = $m("mcqClass").value;
  const chapterId = $m("mcqChapter").value;
  const difficulty = document.querySelector('input[name="mcqDifficulty"]:checked')?.value || "easy";
  const mode = document.querySelector('input[name="mcqMode"]:checked')?.value || "practice";

  const questions = buildQuestionSet(classId, chapterId, difficulty, mode);
  if (!questions.length) {
    errorEl.textContent = "No questions are available for this chapter and difficulty yet.";
    errorEl.hidden = false;
    return;
  }

  Object.assign(mcqState, {
    classId, chapterId, difficulty, mode, questions,
    index: 0, answers: new Array(questions.length).fill(null), answered: false
  });

  $m("mcqResult").hidden = true;
  $m("mcqQuiz").hidden = false;
  renderQuestion();
}

/* ---------- Progress & navigation ---------- */
function updateProgressBar() {
  const total = mcqState.questions.length;
  const current = mcqState.index + 1;
  const pct = total ? Math.round((current / total) * 100) : 0;
  const bar = $m("mcqProgressFill");
  if (bar) bar.style.width = pct + "%";
  const counter = $m("mcqProgress");
  if (counter) counter.textContent = `Question ${current} of ${total}`;
  const totalEl = $m("mcqTotalAvailable");
  if (totalEl) totalEl.textContent = `${total} available in this set`;
  const prev = $m("mcqPrevBtn");
  if (prev) prev.disabled = mcqState.index === 0;
}

function goToQuestion(index) {
  if (index < 0 || index >= mcqState.questions.length) return;
  clearTimer();
  mcqState.index = index;
  renderQuestion();
}

/* ---------- Render one question ---------- */
function renderQuestion() {
  clearTimer();
  const idx = mcqState.index;
  const q = mcqState.questions[idx];
  const prior = mcqState.answers[idx];
  const className = CLASSES.find((c) => c.id === mcqState.classId)?.name || mcqState.classId;

  $m("mcqMeta").textContent =
    `${className} · ${q.chapterName} · ${difficultyLabel(mcqState.difficulty)} · ${mcqState.mode === "quiz" ? "Quiz" : "Practice"}`;
  updateProgressBar();
  $m("mcqQuestion").textContent = q.q;

  const optionsEl = $m("mcqOptions");
  optionsEl.innerHTML = q.options.map((opt, i) => `
    <button type="button" class="mcq-option" data-index="${i}">
      <span class="mcq-letter">${LETTERS[i]}</span>
      <span class="mcq-text">${mcqEscape(opt)}</span>
    </button>`).join("");

  optionsEl.querySelectorAll(".mcq-option").forEach((btn) => {
    btn.addEventListener("click", () => chooseOption(Number(btn.dataset.index)));
  });

  const feedback = $m("mcqFeedback");
  feedback.hidden = true;
  feedback.innerHTML = "";
  mcqState.answered = false;

  const nextBtn = $m("mcqNextBtn");
  nextBtn.hidden = true;
  nextBtn.textContent = idx === mcqState.questions.length - 1 ? "See Result" : "Next Question";

  // If this question was already answered (came back via Previous), restore the locked state.
  if (prior) {
    restoreAnswered(prior);
  }

  $m("mcqQuiz").scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------- Answer a question ---------- */
function lockOptions(chosen, correctIndex, mode) {
  const buttons = document.querySelectorAll("#mcqOptions .mcq-option");
  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (mode === "practice") {
      if (i === correctIndex) btn.classList.add("correct");
      if (i === chosen && chosen !== correctIndex) btn.classList.add("wrong");
    } else if (i === chosen) {
      btn.classList.add("selected");
    }
  });
}

function restoreAnswered(prior) {
  mcqState.answered = true;
  const q = mcqState.questions[mcqState.index];
  lockOptions(prior.chosen, q.answer, mcqState.mode);
  if (mcqState.mode === "practice") {
    showFeedback(q, prior.chosen, prior.chosen === q.answer);
  }
  const nextBtn = $m("mcqNextBtn");
  nextBtn.hidden = false;
}

function chooseOption(chosen) {
  if (mcqState.answered) return; // only one answer per question
  mcqState.answered = true;

  const idx = mcqState.index;
  const q = mcqState.questions[idx];
  const isCorrect = chosen === q.answer;
  mcqState.answers[idx] = { chosen, correct: q.answer, question: q };
  recordAnswer(mcqState.classId, isCorrect);

  lockOptions(chosen, q.answer, mcqState.mode);

  if (mcqState.mode === "practice") {
    showFeedback(q, chosen, isCorrect);
    // Auto-advance after the explanation has been shown for 2 seconds.
    const indexAtAnswer = idx;
    mcqState.timer = setTimeout(() => {
      if (mcqState.index === indexAtAnswer) advanceOrFinish();
    }, MCQ_AUTO_NEXT_MS);
  }

  const nextBtn = $m("mcqNextBtn");
  nextBtn.hidden = false;
  nextBtn.onclick = () => advanceOrFinish();
  updateMcqStatsPanel();

  if (mcqState.mode === "quiz") {
    nextBtn.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

function showFeedback(q, chosen, isCorrect) {
  const box = $m("mcqFeedback");
  const stepsHtml = q.steps && q.steps.length
    ? `<h4>Step-by-step solution</h4><ol class="steps">${q.steps.map((s) => `<li>${mcqEscape(s)}</li>`).join("")}</ol>`
    : "";
  box.innerHTML = `
    <p class="mcq-verdict ${isCorrect ? "ok" : "bad"}">${isCorrect ? "Correct!" : "Not quite."}</p>
    ${isCorrect ? "" : `<p><strong>Your answer:</strong> ${LETTERS[chosen]}. ${mcqEscape(q.options[chosen])}</p>`}
    <p><strong>Correct answer:</strong> ${LETTERS[q.answer]}. ${mcqEscape(q.options[q.answer])}</p>
    <h4>Why this is correct</h4>
    <p>${mcqEscape(q.explanation)}</p>
    ${stepsHtml}
    <p class="hint">Next question loads automatically in 2 seconds, or press Next.</p>`;
  box.hidden = false;
}

/* ---------- Move on / finish ---------- */
function advanceOrFinish() {
  clearTimer();
  if (mcqState.index < mcqState.questions.length - 1) {
    mcqState.index += 1;
    renderQuestion();
  } else {
    showResult();
  }
}

function stopPractice() {
  clearTimer();
  if (!mcqState.questions.length) return;
  showResult(true);
}

function restartPractice() {
  clearTimer();
  startMcq();
}

function showResult(stopped = false) {
  clearTimer();
  $m("mcqQuiz").hidden = true;
  const result = $m("mcqResult");
  result.hidden = false;

  const answered = mcqState.answers.filter(Boolean);
  const correct = answered.filter((a) => a.chosen === a.correct).length;
  const total = mcqState.questions.length;
  const denom = answered.length || 1;
  const pct = Math.round((correct / denom) * 100);

  $m("mcqScore").textContent = stopped
    ? `${correct} / ${answered.length} answered correctly (${pct}%)`
    : `${correct} / ${total} correct (${pct}%)`;
  $m("mcqScoreNote").textContent = stopped
    ? "Practice stopped early. Your answers are saved to your statistics."
    : pct >= 80 ? "Excellent work. Try the Advanced level next."
      : pct >= 50 ? "Good effort. Review the explanations and try again."
      : "Keep practising. Read the explanations, then retry the Easy level.";

  $m("mcqReview").innerHTML = answered.map((a, i) => {
    const ok = a.chosen === a.correct;
    return `<div class="mcq-review-item ${ok ? "ok" : "bad"}">
      <p><strong>Q${i + 1}.</strong> ${mcqEscape(a.question.q)}</p>
      <p>Your answer: ${LETTERS[a.chosen]}. ${mcqEscape(a.question.options[a.chosen])} ${ok ? "✓" : "✗"}</p>
      ${ok ? "" : `<p>Correct: ${LETTERS[a.correct]}. ${mcqEscape(a.question.options[a.correct])}</p>`}
      <p class="hint">${mcqEscape(a.question.explanation)}</p>
    </div>`;
  }).join("") || '<p class="empty">No questions were answered.</p>';

  updateMcqStatsPanel();
  result.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------- Statistics panel ---------- */
function updateMcqStatsPanel() {
  const total = mcqStats.total;
  const acc = total ? Math.round((mcqStats.correct / total) * 100) : 0;
  const totalEl = $m("mcqTotal");
  const accEl = $m("mcqAccuracy");
  if (totalEl) totalEl.textContent = total;
  if (accEl) accEl.textContent = acc + "%";

  const list = $m("mcqClassStats");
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

  const startBtn = $m("mcqStartBtn");
  if (startBtn) startBtn.addEventListener("click", startMcq);

  const restartBtn = $m("mcqRestartBtn");
  if (restartBtn) restartBtn.addEventListener("click", restartPractice);

  const quizRestart = $m("mcqQuizRestartBtn");
  if (quizRestart) quizRestart.addEventListener("click", restartPractice);

  const prevBtn = $m("mcqPrevBtn");
  if (prevBtn) prevBtn.addEventListener("click", () => goToQuestion(mcqState.index - 1));

  const nextBtn = $m("mcqNextBtn");
  if (nextBtn) nextBtn.addEventListener("click", () => advanceOrFinish());

  const stopBtn = $m("mcqStopBtn");
  if (stopBtn) stopBtn.addEventListener("click", stopPractice);

  // Refresh the stats panel whenever the MCQ view is opened.
  document.querySelectorAll('.nav-btn[data-view="mcq"]').forEach((b) =>
    b.addEventListener("click", updateMcqStatsPanel)
  );
}

document.addEventListener("DOMContentLoaded", initMcq);