/*
  mcq.js
  ------
  MCQ learning system. Uses MCQ_BANK from mcq-bank.js.
  Modes:
    - Practice: one question at a time, instant feedback after each answer.
    - Quiz: a fixed set of questions, feedback and score shown at the end.
  Scores are stored in localStorage under "mathGeniusProMCQ".
  Questions are strictly separated by class.
*/

(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const KEY = "mathGeniusProMCQ";
  const LETTERS = ["A", "B", "C", "D"];
  const QUIZ_SIZE = 5;

  let session = null; // current practice/quiz state
  let scores = loadScores();

  function loadScores() {
    try { return JSON.parse(localStorage.getItem(KEY)) || { attempts: 0, correct: 0, byClass: {} }; }
    catch (e) { return { attempts: 0, correct: 0, byClass: {} }; }
  }
  function saveScores() {
    try { localStorage.setItem(KEY, JSON.stringify(scores)); } catch (e) { /* storage blocked */ }
  }
  function recordAnswer(classId, isCorrect) {
    scores.attempts += 1;
    if (isCorrect) scores.correct += 1;
    if (!scores.byClass[classId]) scores.byClass[classId] = { attempts: 0, correct: 0 };
    scores.byClass[classId].attempts += 1;
    if (isCorrect) scores.byClass[classId].correct += 1;
    saveScores();
  }

  // ---------- Selectors ----------
  function populateClasses() {
    const sel = $("mcqClass");
    sel.innerHTML = "";
    Object.keys(MCQ_BANK).forEach((id) => {
      sel.appendChild(new Option(MCQ_BANK[id].label, id));
    });
    populateChapters();
  }
  function populateChapters() {
    const cls = MCQ_BANK[$("mcqClass").value];
    const sel = $("mcqChapter");
    sel.innerHTML = "";
    if (!cls) return;
    cls.chapters.forEach((ch) => sel.appendChild(new Option(ch.title, ch.id)));
  }
  function currentChapter() {
    const cls = MCQ_BANK[$("mcqClass").value];
    return cls ? cls.chapters.find((c) => c.id === $("mcqChapter").value) : null;
  }
  function currentDifficulty() {
    const d = document.querySelector('input[name="mcqDifficulty"]:checked');
    return d ? d.value : "easy";
  }
  function currentMode() {
    const m = document.querySelector('input[name="mcqMode"]:checked');
    return m ? m.value : "practice";
  }

  $("mcqClass").addEventListener("change", populateChapters);
  $("mcqStartBtn").addEventListener("click", startSession);
  $("mcqNextBtn").addEventListener("click", nextQuestion);
  $("mcqRestartBtn").addEventListener("click", startSession);

  // ---------- Session ----------
  function startSession() {
    const ch = currentChapter();
    if (!ch) { $("mcqError").textContent = "Please choose a class and chapter."; $("mcqError").hidden = false; return; }
    const difficulty = currentDifficulty();
    const pool = ch.questions[difficulty] || [];
    if (!pool.length) {
      $("mcqError").textContent = "No " + difficulty + " questions are available for this chapter yet. Try another difficulty.";
      $("mcqError").hidden = false;
      $("mcqQuiz").hidden = true;
      return;
    }
    $("mcqError").hidden = true;
    const mode = currentMode();
    // Quiz uses a shuffled subset; practice uses the whole pool in order
    const list = shuffle(pool.slice());
    const questions = mode === "quiz" ? list.slice(0, QUIZ_SIZE) : list;
    session = {
      classId: $("mcqClass").value,
      classLabel: MCQ_BANK[$("mcqClass").value].label,
      chapterTitle: ch.title,
      difficulty,
      mode,
      questions,
      index: 0,
      results: [],
      answered: false
    };
    $("mcqQuiz").hidden = false;
    $("mcqResult").hidden = true;
    showQuestion();
  }

  function showQuestion() {
    const s = session;
    const q = s.questions[s.index];
    s.answered = false;
    $("mcqMeta").textContent = s.classLabel + " • " + s.chapterTitle + " • " + capitalise(s.difficulty) +
      " • " + (s.mode === "quiz" ? "Quiz" : "Practice");
    $("mcqProgress").textContent = "Question " + (s.index + 1) + " of " + s.questions.length;
    $("mcqQuestion").textContent = q.q;
    $("mcqFeedback").hidden = true;
    $("mcqFeedback").innerHTML = "";
    $("mcqNextBtn").hidden = true;
    $("mcqNextBtn").textContent = s.index === s.questions.length - 1 ? "See Results" : "Next Question";

    const box = $("mcqOptions");
    box.innerHTML = "";
    q.options.forEach((opt, i) => {
      const b = document.createElement("button");
      b.className = "mcq-option";
      b.type = "button";
      b.innerHTML = '<span class="mcq-letter">' + LETTERS[i] + '</span><span class="mcq-text"></span>';
      b.querySelector(".mcq-text").textContent = opt;
      b.addEventListener("click", () => selectAnswer(i));
      box.appendChild(b);
    });
  }

  function selectAnswer(choice) {
    const s = session;
    if (!s || s.answered) return;
    s.answered = true;
    const q = s.questions[s.index];
    const isCorrect = choice === q.answer;
    s.results.push(isCorrect);
    recordAnswer(s.classId, isCorrect);

    const buttons = $("mcqOptions").querySelectorAll(".mcq-option");
    buttons.forEach((b, i) => {
      b.disabled = true;
      if (i === q.answer) b.classList.add("correct");
      if (i === choice && !isCorrect) b.classList.add("wrong");
    });

    // Quiz mode defers feedback until the end; practice shows it now
    if (s.mode === "practice") {
      showFeedback(q, choice, isCorrect);
    } else {
      $("mcqFeedback").hidden = false;
      $("mcqFeedback").innerHTML = "<p class='mcq-note'>Answer recorded. Feedback will be shown at the end of the quiz.</p>";
    }
    $("mcqNextBtn").hidden = false;
  }

  function showFeedback(q, choice, isCorrect) {
    const f = $("mcqFeedback");
    f.hidden = false;
    let html = "<p class='mcq-verdict " + (isCorrect ? "ok" : "bad") + "'>" +
      (isCorrect ? "Correct!" : "Not quite. You selected " + LETTERS[choice] + ".") + "</p>";
    html += "<p><strong>Correct answer: " + LETTERS[q.answer] + ") " + escapeHtml(q.options[q.answer]) + "</strong></p>";
    html += "<p><strong>Why:</strong> " + escapeHtml(q.explain) + "</p>";
    if (q.steps && q.steps.length) {
      html += "<h4>Step-by-step solution</h4><ol class='steps'>" +
        q.steps.map((s) => "<li>" + escapeHtml(s) + "</li>").join("") + "</ol>";
    }
    f.innerHTML = html;
  }

  function nextQuestion() {
    const s = session;
    if (!s) return;
    if (s.index < s.questions.length - 1) {
      s.index += 1;
      showQuestion();
    } else {
      showResults();
    }
  }

  function showResults() {
    const s = session;
    const total = s.results.length;
    const correct = s.results.filter(Boolean).length;
    const pct = total ? Math.round((correct / total) * 100) : 0;
    $("mcqQuiz").hidden = true;
    $("mcqResult").hidden = false;
    $("mcqScore").textContent = correct + " / " + total + " (" + pct + "%)";
    let msg = pct >= 80 ? "Excellent work! Try a harder difficulty next." :
              pct >= 50 ? "Good effort. Review the explanations and try again." :
              "Keep practising. Read each explanation carefully.";
    $("mcqScoreNote").textContent = msg;

    // In quiz mode, show full review now that the quiz has ended
    const review = $("mcqReview");
    review.innerHTML = "";
    if (s.mode === "quiz") {
      s.questions.forEach((q, i) => {
        const d = document.createElement("div");
        d.className = "mcq-review-item";
        const ok = s.results[i];
        d.innerHTML = "<p><strong>Q" + (i + 1) + ":</strong> " + escapeHtml(q.q) + "</p>" +
          "<p class='" + (ok ? "ok" : "bad") + "'>" + (ok ? "Correct" : "Incorrect") + " • Correct answer: " +
          LETTERS[q.answer] + ") " + escapeHtml(q.options[q.answer]) + "</p>" +
          "<p class='mcq-note'>" + escapeHtml(q.explain) + "</p>";
        review.appendChild(d);
      });
    }
    renderStats();
  }

  // ---------- Stats ----------
  function renderStats() {
    $("mcqTotal").textContent = scores.attempts;
    $("mcqAccuracy").textContent = scores.attempts ? Math.round((scores.correct / scores.attempts) * 100) + "%" : "0%";
    const list = $("mcqClassStats");
    list.innerHTML = "";
    Object.keys(MCQ_BANK).forEach((id) => {
      const st = scores.byClass[id];
      const li = document.createElement("li");
      if (!st || !st.attempts) {
        li.className = "empty";
        li.textContent = MCQ_BANK[id].label + ": no attempts yet.";
      } else {
        li.textContent = MCQ_BANK[id].label + ": " + st.correct + " / " + st.attempts + " correct (" +
          Math.round((st.correct / st.attempts) * 100) + "%)";
      }
      list.appendChild(li);
    });
  }

  // ---------- Helpers ----------
  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
  function capitalise(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  // ---------- Init ----------
  populateClasses();
  renderStats();
})();