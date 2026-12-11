/*
  mcq.js
  ------
  Drives the MCQ Practice view.
  - Reads class / chapter / difficulty / mode from the controls in index.html.
  - Uses MCQ_BANK (js/mcq-bank.js). Questions are never mixed between classes.
  - Every MCQ has a 15-second countdown (MCQ_TIME_LIMIT). The timer resets for each
    new question, changes colour (green 15-10, orange 9-5, red 4-1), and flashes red at 0.
  - Time expires: options lock, "Time's Up!" is shown with the correct answer and
    explanation, and the next MCQ loads automatically after 2 seconds.
  - Answer selected: the countdown stops, options lock, the correct answer is shown
    in green, the student's wrong choice in red, and the solution is displayed.
  - Practice mode: instant feedback and auto-advance after the explanation.
  - Quiz mode: no feedback until the end; the timer still applies to each question.
  - Statistics are stored in localStorage under their own key (mcq_stats_v1).
*/

const MCQ_STORE_KEY = "mcq_stats_v1";
const MCQ_QUIZ_LENGTH = 5;
const MCQ_AUTO_NEXT_MS = 2000;
const MCQ_TIME_LIMIT = 15;

const mcqState = {
  classId: null,
  chapterId: null,
  difficulty: "easy",
  mode: "practice",
  questions: [],
  index: 0,
  answers: [],        // one entry per question index: { chosen, correct, question, timedOut }
  answered: false,
  timer: null,        // interval id for the countdown
  advanceTimer: null, // timeout id for auto-next after feedback
  remaining: MCQ_TIME_LIMIT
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

/* Stop the countdown only. */
function stopCountdown() {
  if (mcqState.timer) {
    clearInterval(mcqState.timer);
    mcqState.timer = null;
  }
}

/* Stop the auto-advance timeout only. */
function stopAdvance() {
  if (mcqState.advanceTimer) {
    clearTimeout(mcqState.advanceTimer);
    mcqState.advanceTimer = null;
  }
}

/* Stop everything (countdown and auto-advance). */
function clearTimer() {
  stopCountdown();
  stopAdvance();
}

/* ---------- Countdown timer ---------- */
function timerColourClass(seconds) {
  if (seconds <= 0) return "timer-zero";
  if (seconds <= 4) return "timer-red";
  if (seconds <= 9) return "timer-orange";
  return "timer-green";
}

function paintTimer() {
  const box = $m("mcqTimer");
  const num = $m("mcqTimerValue");
  const fill = $m("mcqTimerFill");
  if (!box || !num || !fill) return;
  const s = mcqState.remaining;
  num.textContent = s;
  box.classList.remove("timer-green", "timer-orange", "timer-red", "timer-zero");
  box.classList.add(timerColourClass(s));
  fill.style.width = ((s / MCQ_TIME_LIMIT) * 100) + "%";
  box.setAttribute("aria-valuenow", String(s));
}

function startCountdown() {
  stopCountdown();
  mcqState.remaining = MCQ_TIME_LIMIT;
  paintTimer();
  mcqState.timer = setInterval(() => {
    mcqState.remaining -= 1;
    if (mcqState.remaining < 0) mcqState.remaining = 0;
    paintTimer();
    if (mcqState.remaining <= 0) {
      stopCountdown();
      handleTimeUp();
    }
  }, 1000);
}

function showTimerVisible(visible) {
  const box = $m("mcqTimerWrap");
  if (box) box.hidden = !visible;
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
  if (mode === "quiz") pool = pool.slice(0, MCQ_QUIZ_LENGTH);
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

  showTimerVisible(true);

  if (prior) {
    // Already answered (came back via Previous): show locked state, no timer.
    showTimerVisible(false);
    restoreAnswered(prior);
  } else {
    startCountdown();
  }

  $m("mcqQuiz").scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------- Lock and highlight options ---------- */
function lockOptions(chosen, correctIndex, mode) {
  const buttons = document.querySelectorAll("#mcqOptions .mcq-option");
  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (mode === "practice") {
      if (i === correctIndex) btn.classList.add("correct");
      if (chosen !== null && i === chosen && chosen !== correctIndex) btn.classList.add("wrong");
    } else if (chosen !== null && i === chosen) {
      btn.classList.add("selected");
    }
  });
}

function restoreAnswered(prior) {
  mcqState.answered = true;
  const q = mcqState.questions[mcqState.index];
  lockOptions(prior.chosen, q.answer, mcqState.mode);
  if (mcqState.mode === "practice") {
    showFeedback(q, prior.chosen, prior.chosen === q.answer, prior.timedOut);
  }
  $m("mcqNextBtn").hidden = false;
}

/* ---------- Answer a question ---------- */
function chooseOption(chosen) {
  if (mcqState.answered) return; // only one answer per question
  mcqState.answered = true;
  stopCountdown(); // stop the countdown immediately

  const idx = mcqState.index;
  const q = mcqState.questions[idx];
  const isCorrect = chosen === q.answer;
  mcqState.answers[idx] = { chosen, correct: q.answer, question: q, timedOut: false };
  recordAnswer(mcqState.classId, isCorrect);

  lockOptions(chosen, q.answer, mcqState.mode);
  showTimerVisible(false);

  if (mcqState.mode === "practice") {
    showFeedback(q, chosen, isCorrect, false);
    scheduleAutoNext(idx);
  }

  const nextBtn = $m("mcqNextBtn");
  nextBtn.hidden = false;
  nextBtn.onclick = () => advanceOrFinish();
  updateMcqStatsPanel();

  if (mcqState.mode === "quiz") {
    nextBtn.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

/* ---------- Time expired ---------- */
function handleTimeUp() {
  if (mcqState.answered) return;
  mcqState.answered = true;

  const idx = mcqState.index;
  const q = mcqState.questions[idx];
  mcqState.answers[idx] = { chosen: null, correct: q.answer, question: q, timedOut: true };
  recordAnswer(mcqState.classId, false);

  // Lock every option and reveal the correct answer.
  lockOptions(null, q.answer, mcqState.mode === "practice" ? "practice" : "quiz");
  const buttons = document.querySelectorAll("#mcqOptions .mcq-option");
  buttons.forEach((btn, i) => { if (i === q.answer) btn.classList.add("correct"); });

  const timerBox = $m("mcqTimer");
  if (timerBox) timerBox.classList.add("timer-zero");

  if (mcqState.mode === "practice") {
    showFeedback(q, null, false, true);
    scheduleAutoNext(idx);
  } else {
    // Quiz mode: no feedback until the end, but still move on after 2 seconds.
    scheduleAutoNext(idx);
  }

  $m("mcqNextBtn").hidden = false;
  updateMcqStatsPanel();
}

/* Auto-load the next MCQ after 2 seconds, only if the student is still on this question. */
function scheduleAutoNext(indexAtAnswer) {
  stopAdvance();
  mcqState.advanceTimer = setTimeout(() => {
    mcqState.advanceTimer = null;
    if (mcqState.index === indexAtAnswer) advanceOrFinish();
  }, MCQ_AUTO_NEXT_MS);
}

/* ---------- Feedback & explanation ---------- */
function showFeedback(q, chosen, isCorrect, timedOut) {
  const box = $m("mcqFeedback");
  const stepsHtml = q.steps && q.steps.length
    ? `<h4>Step-by-step solution</h4><ol class="steps">${q.steps.map((s) => `<li>${mcqEscape(s)}</li>`).join("")}</ol>`
    : "";

  let verdict;
  let yourAnswer = "";
  if (timedOut) {
    verdict = `<p class="mcq-verdict bad">Time's Up!</p>`;
  } else if (isCorrect) {
    verdict = `<p class="mcq-verdict ok">Correct!</p>`;
  } else {
    verdict = `<p class="mcq-verdict bad">Not quite.</p>`;
    yourAnswer = `<p><strong>Your answer:</strong> ${LETTERS[chosen]}. ${mcqEscape(q.options[chosen])}</p>`;
  }

  box.innerHTML = `
    ${verdict}
    ${yourAnswer}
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
  const correct = answered.filter((a) => a.chosen !== null && a.chosen === a.correct).length;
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
    const ok = a.chosen !== null && a.chosen === a.correct;
    const yourLine = a.timedOut
      ? "<p>Your answer: Time's Up (no answer)</p>"
      : `<p>Your answer: ${LETTERS[a.chosen]}. ${mcqEscape(a.question.options[a.chosen])} ${ok ? "✓" : "✗"}</p>`;
    return `<div class="mcq-review-item ${ok ? "ok" : "bad"}">
      <p><strong>Q${i + 1}.</strong> ${mcqEscape(a.question.q)}</p>
      ${yourLine}
      ${ok ? "" : `<p>Correct: ${LETTERS[a.correct]}. ${mcqEscape(a.question.options[a.correct])}</p>`}
      <p class="hint">${mcqEscape(a.question.explanation)}</p>
    </div>`;
  }).join("") || '<p class="empty">No questions were answered.</p>';

  showTimerVisible(false);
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

  document.querySelectorAll('.nav-btn[data-view="mcq"]').forEach((b) =>
    b.addEventListener("click", updateMcqStatsPanel)
  );
}

document.addEventListener("DOMContentLoaded", initMcq);