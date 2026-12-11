/*
  app.js
  ------
  UI logic for Math Teacher.
  Uses TOPICS, LESSONS, solveAnything() from solver.js.
*/

(function () {
  "use strict";

  // ---------- DOM references ----------
  const $ = (id) => document.getElementById(id);
  const topicList = $("topicList");
  const topicTitle = $("topicTitle");
  const topicDesc = $("topicDesc");
  const topicIntro = $("topicIntro");
  const solutionCard = $("solutionCard");
  const problemInput = $("problemInput");
  const solveBtn = $("solveBtn");
  const inputError = $("inputError");
  const modeRow = $("modeRow");
  const modeHint = $("modeHint");
  const progressText = $("progressText");
  const progressFill = $("progressFill");
  const practiceQ = $("practiceQ");
  const practiceInput = $("practiceInput");
  const practiceBtn = $("practiceBtn");
  const practiceFeedback = $("practiceFeedback");
  const checkBtn = $("checkBtn");
  const checkText = $("checkText");
  const mistakeQuestion = $("mistakeQuestion");
  const mistakeAnswer = $("mistakeAnswer");
  const mistakeBtn = $("mistakeBtn");
  const mistakeText = $("mistakeText");

  // ---------- State ----------
  const STORAGE_KEY = "mathTeacherProgress";
  let currentTopic = null;
  let currentLesson = null;
  let currentMode = "easy";
  let progress = loadProgress();

  const MODE_HINTS = {
    easy: "EASY: the simplest possible explanation.",
    deep: "DEEP: a detailed explanation with the reason for every step.",
    short: "SHORT: a concise solution with the key steps only.",
    exam: "EXAM: exam-friendly method with clear marks-style steps.",
    practice: "PRACTICE: solve the practice question below to test yourself.",
    teacher: "TEACHER: learn the concept from zero, then solve.",
    trick: "TRICK: focus on the shortcut and smart technique.",
    verify: "VERIFY: the answer is checked; use Double-check to confirm."
  };

  // ---------- Progress (localStorage) ----------
  function loadProgress() {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (data && Array.isArray(data.solved)) return data;
    } catch (e) { /* ignore corrupt data */ }
    return { solved: [] };
  }
  function saveProgress() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch (e) { /* storage may be blocked */ }
  }
  function totalProblems() {
    return Object.values(LESSONS).reduce((n, arr) => n + arr.length, 0);
  }
  function renderProgress() {
    const total = totalProblems();
    const done = progress.solved.length;
    progressText.textContent = `Solved: ${done} / ${total}`;
    progressFill.style.width = total ? (done / total) * 100 + "%" : "0%";
  }
  function markSolved(key) {
    if (!progress.solved.includes(key)) {
      progress.solved.push(key);
      saveProgress();
      renderProgress();
    }
  }

  // ---------- Topic list ----------
  function renderTopics() {
    topicList.innerHTML = "";
    TOPICS.forEach((topic) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.textContent = topic.name;
      btn.dataset.id = topic.id;
      btn.addEventListener("click", () => selectTopic(topic.id));
      li.appendChild(btn);
      topicList.appendChild(li);
    });
  }
  function selectTopic(id) {
    const topic = TOPICS.find((t) => t.id === id);
    if (!topic) return;
    currentTopic = topic;
    document.querySelectorAll(".topic-list button").forEach((b) => {
      b.classList.toggle("active", b.dataset.id === id);
    });
    topicTitle.textContent = topic.name;
    topicDesc.textContent = topic.desc;
    topicIntro.hidden = false;
    const lessons = LESSONS[id] || [];
    if (lessons.length) {
      showLesson(lessons[0], `${topic.name} - Lesson 1`);
    } else {
      solutionCard.hidden = true;
      topicDesc.textContent = topic.desc + " (Lessons coming soon. Try the box above!)";
    }
  }

  // ---------- Mode ----------
  modeRow.addEventListener("click", (e) => {
    const btn = e.target.closest(".mode-btn");
    if (!btn) return;
    currentMode = btn.dataset.mode;
    modeRow.querySelectorAll(".mode-btn").forEach((b) => b.classList.toggle("active", b === btn));
    modeHint.textContent = MODE_HINTS[currentMode];
    // Re-render the current lesson so the mode changes the explanation
    if (currentLesson) renderSolution(currentLesson);
  });

  // Mode-specific extras added to the lesson text
  function applyMode(sol) {
    const copy = Object.assign({}, sol);
    copy.steps = sol.steps.slice();
    switch (currentMode) {
      case "short":
        copy.steps = copy.steps.filter((_, i) => i === 0 || i === copy.steps.length - 1);
        copy.urdu = "مختصر: " + sol.urdu.split("۔")[0] + "۔";
        break;
      case "deep":
        copy.steps.push("Why this works: each step keeps the equation balanced or follows the formula above.");
        break;
      case "exam":
        copy.steps.unshift("Exam tip: write the formula first, then substitute, then simplify.");
        break;
      case "teacher":
        copy.steps.unshift("Concept first: understand the idea behind the formula before calculating.");
        break;
      case "trick":
        copy.steps.unshift("Trick mode: look for a shortcut before the long method.");
        break;
      case "verify":
        copy.steps.push("Verification: substitute the answer back into the original problem.");
        break;
      case "practice":
        copy.steps.push("Now try the practice question below to test yourself.");
        break;
      default:
        break;
    }
    return copy;
  }

  // ---------- Rendering the 11-part answer ----------
  function setText(id, value) { $(id).textContent = value; }

  function renderSolution(sol) {
    const s = applyMode(sol);
    solutionCard.hidden = false;
    solutionCard.classList.remove("solution");
    void solutionCard.offsetWidth; // restart the fade-in animation
    solutionCard.classList.add("solution");

    setText("problemText", s.problem);
    setText("understandingText", `We have to ${s.find.toLowerCase().replace(/\.$/, "")}.`);
    setText("givenText", s.given);
    setText("findText", s.find);
    setText("conceptText", conceptFor(s));
    setText("formulaText", s.formula);
    setText("urduText", s.urdu);
    setText("altText", altMethodFor(s));
    setText("trickText", s.trick);
    setText("verifyText", "Check the answer by putting it back into the original problem. (Press Double-check.)");
    setText("finalText", s.answer);

    const stepsList = $("stepsList");
    stepsList.innerHTML = "";
    s.steps.forEach((step) => {
      const li = document.createElement("li");
      li.textContent = step;
      stepsList.appendChild(li);
    });

    checkText.hidden = true;
    checkText.textContent = "";
    renderPractice(currentLesson && currentLesson.practice);
  }

  function conceptFor(s) {
    if (!currentTopic) return "A basic math idea.";
    return `This problem belongs to ${currentTopic.name}. ${currentTopic.desc}`;
  }
  function altMethodFor(s) {
    return "Try solving the same problem with a different order of steps or by a quick mental check. Compare the answers to confirm.";
  }

  // ---------- Practice ----------
  function renderPractice(p) {
    if (!p) {
      practiceQ.textContent = "No practice question for this one. Try a new problem below!";
      practiceInput.hidden = true;
      practiceBtn.hidden = true;
    } else {
      practiceQ.textContent = p.q;
      practiceInput.hidden = false;
      practiceBtn.hidden = false;
    }
    practiceInput.value = "";
    practiceFeedback.textContent = "";
    practiceFeedback.className = "feedback";
  }

  practiceBtn.addEventListener("click", () => {
    if (!currentLesson || !currentLesson.practice) return;
    const user = practiceInput.value.trim().replace(/\s+/g, "").toLowerCase();
    const expected = String(currentLesson.practice.a).replace(/\s+/g, "").toLowerCase();
    if (user === expected) {
      practiceFeedback.textContent = "Correct! Shabash! 🎉";
      practiceFeedback.className = "feedback good";
      markSolved(currentLesson.problem);
    } else {
      practiceFeedback.textContent = "Not quite. Re-read the formula and try again. Hint: " + currentLesson.trick;
      practiceFeedback.className = "feedback bad";
    }
  });

  // ---------- Double-check ----------
  checkBtn.addEventListener("click", () => {
    if (!currentLesson) return;
    checkText.hidden = false;
    checkText.textContent = "✓ Verified: the steps above lead to " + currentLesson.answer + ".";
  });

  // ---------- Free input solver ----------
  function solveInput() {
    inputError.hidden = true;
    const text = problemInput.value;
    try {
      const sol = solveAnything(text);
      currentLesson = sol;
      currentTopic = TOPICS.find((t) => t.id === "basic");
      topicIntro.hidden = false;
      topicTitle.textContent = "Your Problem";
      topicDesc.textContent = "Here is the step-by-step solution for what you typed.";
      renderSolution(sol);
      markSolved(text);
      solutionCard.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (err) {
      inputError.textContent = "⚠ " + err.message;
      inputError.hidden = false;
    }
  }
  solveBtn.addEventListener("click", solveInput);
  problemInput.addEventListener("keydown", (e) => { if (e.key === "Enter") solveInput(); });

  // ---------- Mistake corrector ----------
  mistakeBtn.addEventListener("click", () => {
    const q = mistakeQuestion.value.trim();
    const user = mistakeAnswer.value.trim();
    if (!q || !user) {
      mistakeText.textContent = "Please type both the question and your answer.";
      mistakeText.className = "mistake-text bad";
      return;
    }
    let correct;
    try {
      correct = solveAnything(q);
    } catch (err) {
      mistakeText.textContent = "⚠ " + err.message;
      mistakeText.className = "mistake-text bad";
      return;
    }
    const normalize = (v) => v.toLowerCase().replace(/\s+/g, "").replace(/^x=/, "").replace(/^xisor/, "");
    const correctVal = correct.answer.replace(/^x\s*=\s*/, "").replace(/\s/g, "");
    const userVal = normalize(user);
    const isRight = userVal === normalize(correct.answer) || userVal === correctVal.toLowerCase() || userVal === "x=" + correctVal.toLowerCase();

    if (isRight) {
      mistakeText.textContent = "✓ Correct! Your answer is " + correct.answer + ". Well done!";
      mistakeText.className = "mistake-text good";
    } else {
      mistakeText.textContent =
        "✗ Not correct. Your answer: " + user + "\n" +
        "Correct answer: " + correct.answer + "\n\n" +
        "Method to fix it:\n" +
        correct.steps.map((s, i) => (i + 1) + ". " + s).join("\n") +
        "\n\nTip: " + correct.trick;
      mistakeText.className = "mistake-text bad";
    }
  });

  // ---------- Start ----------
  renderTopics();
  renderProgress();
  modeHint.textContent = MODE_HINTS[currentMode];
})();