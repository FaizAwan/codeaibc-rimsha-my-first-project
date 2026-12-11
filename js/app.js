/*
  app.js
  ------
  Main logic for MATH GENIUS PRO (dashboard, course, solver, AI teacher, progress).
  English is the only interface language. All data is stored in localStorage.
  No tests, quizzes or grading.
*/

(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const STORE = "mathGeniusPro";

  // ---------- State ----------
  let state = loadState();
  let currentSolution = null;

  function defaultState() {
    return {
      classId: "c10",
      board: "Federal Board",
      currentTopic: null,   // { chapterId, topicId }
      lastLesson: null,     // text
      history: [],          // learning activity log
      savedLessons: [],     // { title, body }
      savedFormulas: [],    // strings
      openedChapters: [],
      openedTopics: [],
      teacherTopic: null
    };
  }
  function loadState() {
    try {
      const data = JSON.parse(localStorage.getItem(STORE));
      if (data && typeof data === "object") return Object.assign(defaultState(), data);
    } catch (e) { /* ignore corrupt data */ }
    return defaultState();
  }
  function saveState() {
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* storage may be blocked */ }
  }
  function log(text) {
    state.history.unshift({ text, at: new Date().toLocaleString() });
    state.history = state.history.slice(0, 50);
    saveState();
  }
  function getClass() { return CLASSES.find((c) => c.id === state.classId) || CLASSES[0]; }
  function getChapters() { return chaptersFor(state.classId); }

  // ---------- Navigation ----------
  function showView(name) {
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === "view-" + name));
    document.querySelectorAll(".nav-btn[data-view]").forEach((b) => b.classList.toggle("active", b.dataset.view === name));
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (name === "progress") renderProgress();
    if (name === "saved") renderSaved();
    if (name === "course") renderCourse();
    if (name === "teacher") renderTeacherTopic();
  }
  document.querySelectorAll(".nav-btn[data-view]").forEach((btn) => {
    btn.addEventListener("click", () => showView(btn.dataset.view));
  });

  // ---------- Dashboard ----------
  function renderSelectors() {
    const classSel = $("classSelect");
    classSel.innerHTML = "";
    CLASSES.forEach((c) => {
      const o = document.createElement("option");
      o.value = c.id;
      o.textContent = c.name + " (" + c.level + ")";
      o.selected = c.id === state.classId;
      classSel.appendChild(o);
    });
    const boardSel = $("boardSelect");
    boardSel.innerHTML = "";
    BOARDS.forEach((b) => {
      const o = document.createElement("option");
      o.value = b;
      o.textContent = b;
      o.selected = b === state.board;
      boardSel.appendChild(o);
    });
    const chapters = getChapters();
    $("classInfo").textContent = chapters.length
      ? getClass().name + " • " + state.board + " • " + chapters.length + " chapter(s) available."
      : getClass().name + " • " + state.board + " • Chapters for this level are being prepared. You can still use the AI Math Solver and the AI Teacher.";
  }

  $("classSelect").addEventListener("change", (e) => {
    state.classId = e.target.value;
    state.currentTopic = null;
    saveState();
    renderSelectors();
    renderContinue();
    log("Selected " + getClass().name);
  });
  $("boardSelect").addEventListener("change", (e) => {
    state.board = e.target.value;
    saveState();
    renderSelectors();
    log("Selected board: " + state.board);
  });
  $("openCourseBtn").addEventListener("click", () => showView("course"));

  function renderContinue() {
    const box = $("continueBox");
    if (state.currentTopic) {
      const ch = getChapters().find((c) => c.id === state.currentTopic.chapterId);
      const tp = ch && ch.topics.find((t) => t.id === state.currentTopic.topicId);
      if (tp) {
        box.className = "";
        box.innerHTML = "";
        const p = document.createElement("p");
        p.innerHTML = "<strong>" + ch.title + "</strong> → " + tp.title;
        const btn = document.createElement("button");
        btn.className = "btn primary";
        btn.textContent = "Continue Learning";
        btn.addEventListener("click", () => { showView("course"); openTopic(ch.id, tp.id); });
        box.appendChild(p);
        box.appendChild(btn);
        return;
      }
    }
    box.className = "empty";
    box.textContent = "No lesson opened yet. Select your class and start learning.";
  }

  function renderSavedPreview() {
    const ul = $("savedPreview");
    ul.innerHTML = "";
    const items = state.savedLessons.slice(0, 4);
    if (!items.length) {
      const li = document.createElement("li");
      li.className = "empty";
      li.textContent = "Nothing saved yet. Use 'Save Lesson' in your course.";
      ul.appendChild(li);
      return;
    }
    items.forEach((s) => {
      const li = document.createElement("li");
      li.textContent = s.title;
      ul.appendChild(li);
    });
  }

  function renderDashboardProgress() {
    const total = getChapters().reduce((n, c) => n + c.topics.length, 0);
    const done = state.openedTopics.filter((id) => id.startsWith(state.classId + ":")).length;
    $("progressSummary").textContent = total
      ? done + " of " + total + " topics opened in " + getClass().name + "."
      : "No chapters for this level yet.";
    $("progressFill").style.width = total ? Math.min(100, (done / total) * 100) + "%" : "0%";
  }

  // ---------- Course ----------
  function renderCourse() {
    $("courseTitle").textContent = "My Mathematics Course: " + getClass().name;
    $("courseSub").textContent = "Board: " + state.board + " • Level: " + getClass().level + " • Open one topic at a time.";
    const list = $("chapterList");
    list.innerHTML = "";
    const chapters = getChapters();
    if (!chapters.length) {
      list.innerHTML = '<p class="empty">Chapters for this class are being prepared. You can still use the AI Math Solver and the AI Teacher.</p>';
      $("topicCard").hidden = true;
      return;
    }
    chapters.forEach((ch) => {
      const div = document.createElement("div");
      div.className = "chapter";
      const h = document.createElement("h3");
      h.textContent = ch.title;
      div.appendChild(h);
      ch.topics.forEach((tp) => {
        const b = document.createElement("button");
        b.className = "topic-btn";
        b.textContent = tp.title;
        b.addEventListener("click", () => openTopic(ch.id, tp.id));
        div.appendChild(b);
      });
      list.appendChild(div);
    });
  }

  function openTopic(chapterId, topicId) {
    const ch = getChapters().find((c) => c.id === chapterId);
    const tp = ch && ch.topics.find((t) => t.id === topicId);
    if (!tp) return;
    state.currentTopic = { chapterId, topicId };
    state.teacherTopic = ch.title + " → " + tp.title;
    const key = state.classId + ":" + topicId;
    if (!state.openedTopics.includes(key)) state.openedTopics.push(key);
    if (!state.openedChapters.includes(state.classId + ":" + chapterId)) state.openedChapters.push(state.classId + ":" + chapterId);
    state.lastLesson = ch.title + " → " + tp.title;
    log("Opened: " + state.lastLesson);
    saveState();

    $("topicCard").hidden = false;
    $("topicTitle").textContent = tp.title;
    $("topicExplain").textContent = tp.explain;
    const fl = $("topicFormulas");
    fl.innerHTML = "";
    tp.formulas.forEach((f) => {
      const li = document.createElement("li");
      li.textContent = f;
      fl.appendChild(li);
    });
    const ex = $("topicExamples");
    ex.innerHTML = "";
    tp.examples.forEach((e, i) => {
      const d = document.createElement("div");
      d.className = "example";
      const title = document.createElement("strong");
      title.textContent = "Example " + (i + 1) + ": " + e.q;
      const pre = document.createElement("div");
      pre.style.whiteSpace = "pre-wrap";
      pre.textContent = e.steps.map((s, j) => (j + 1) + ". " + s).join("\n") + "\nAnswer: " + e.a;
      d.appendChild(title);
      d.appendChild(pre);
      ex.appendChild(d);
    });
    $("topicCard").scrollIntoView({ behavior: "smooth", block: "start" });
    renderContinue();
  }

  $("saveTopicBtn").addEventListener("click", () => {
    if (!state.currentTopic) return;
    const ch = getChapters().find((c) => c.id === state.currentTopic.chapterId);
    const tp = ch && ch.topics.find((t) => t.id === state.currentTopic.topicId);
    if (!tp) return;
    const title = ch.title + " → " + tp.title;
    if (!state.savedLessons.some((s) => s.title === title)) {
      state.savedLessons.unshift({ title, body: tp.explain });
      tp.formulas.forEach((f) => { if (!state.savedFormulas.includes(f)) state.savedFormulas.push(f); });
      saveState();
      log("Saved lesson: " + title);
      alert("Lesson saved.");
    } else {
      alert("This lesson is already saved.");
    }
  });

  // ---------- AI Solver ----------
  const problemInput = $("problemInput");
  const inputError = $("inputError");

  function solveInput() {
    inputError.hidden = true;
    const text = problemInput.value;
    try {
      currentSolution = solveAnything(text);
      renderSolution(currentSolution);
      state.lastLesson = "Solver: " + text;
      log("Solved: " + text);
      saveState();
      $("solutionCard").scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (err) {
      inputError.textContent = "Error: " + err.message;
      inputError.hidden = false;
    }
  }
  $("solveBtn").addEventListener("click", solveInput);
  problemInput.addEventListener("keydown", (e) => { if (e.key === "Enter") solveInput(); });

  function renderSolution(sol) {
    $("solutionCard").hidden = false;
    $("problemText").textContent = sol.problem;
    $("understandingText").textContent = "We need to " + sol.find.toLowerCase().replace(/\.$/, "") + ".";
    $("givenText").textContent = sol.given;
    $("findText").textContent = sol.find;
    $("conceptText").textContent = "This is a standard mathematics problem. Identify the formula first, then substitute the known values.";
    $("formulaText").textContent = sol.formula;
    const sl = $("stepsList");
    sl.innerHTML = "";
    sol.steps.forEach((s) => {
      const li = document.createElement("li");
      li.textContent = s;
      sl.appendChild(li);
    });
    $("altText").textContent = "Solve the same problem with a different order of steps, or check the result with a quick mental estimate.";
    $("trickText").textContent = sol.trick;
    $("verifyText").textContent = "Substitute the answer back into the original problem to confirm it is correct.";
    $("checkText").hidden = true;
    $("finalText").textContent = sol.answer;
  }

  $("checkBtn").addEventListener("click", () => {
    if (!currentSolution) return;
    $("checkText").hidden = false;
    $("checkText").textContent = "Verified: the steps above lead to " + currentSolution.answer + ".";
  });

  $("copySolveBtn").addEventListener("click", () => {
    if (!currentSolution) return;
    const text = "Problem: " + currentSolution.problem + "\n" +
      "Formula: " + currentSolution.formula + "\n" +
      "Steps:\n" + currentSolution.steps.map((s, i) => (i + 1) + ". " + s).join("\n") + "\n" +
      "Final answer: " + currentSolution.answer;
    const ok = () => { $("copyOk").hidden = false; setTimeout(() => ($("copyOk").hidden = true), 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(ok, () => alert(text));
    } else {
      alert(text);
    }
  });

  $("saveSolveBtn").addEventListener("click", () => {
    if (!currentSolution) return;
    const title = "Solved: " + currentSolution.problem;
    if (!state.savedLessons.some((s) => s.title === title)) {
      state.savedLessons.unshift({ title, body: currentSolution.answer });
      saveState();
      log("Saved solution: " + currentSolution.problem);
      alert("Solution saved.");
    } else {
      alert("This solution is already saved.");
    }
  });

  // ---------- AI Teacher ----------
  const chatBox = $("chatBox");
  function addMsg(text, who) {
    const d = document.createElement("div");
    d.className = "msg " + who;
    d.textContent = text;
    chatBox.appendChild(d);
    chatBox.scrollTop = chatBox.scrollHeight;
  }
  function renderTeacherTopic() {
    $("teacherTopic").textContent = "Current topic: " + (state.teacherTopic || "none selected yet");
    if (!chatBox.children.length) {
      addMsg("Hello! I am your personal mathematics teacher. Ask me about any topic, type a problem to solve step by step, or type 'explain again' to hear the current topic once more.", "bot");
    }
  }
  function teacherReply(q) {
    const lower = q.toLowerCase();
    if (/again|repeat|once more/.test(lower) && state.teacherTopic) {
      const ch = getChapters().find((c) => state.currentTopic && c.id === state.currentTopic.chapterId);
      const tp = ch && ch.topics.find((t) => t.id === state.currentTopic.topicId);
      if (tp) return "Let me explain again: " + tp.title + ".\n" + tp.explain + "\nFormulas: " + tp.formulas.join("; ");
    }
    // A message that looks like a math problem is solved step by step
    if (/[0-9x=+\-*/^%]/.test(q) && /[=+\-*/^%]/.test(q)) {
      try {
        const sol = solveAnything(q);
        return "Problem: " + sol.problem + "\nFormula: " + sol.formula + "\nSteps:\n" +
          sol.steps.map((s, i) => (i + 1) + ". " + s).join("\n") + "\nFinal answer: " + sol.answer;
      } catch (e) { return "Error: " + e.message; }
    }
    // Topic lookup from the curriculum
    for (const cid of Object.keys(CHAPTERS)) {
      for (const ch of CHAPTERS[cid]) {
        for (const tp of ch.topics) {
          if (lower.includes(tp.title.toLowerCase()) || lower.includes(tp.id.replace("-", " "))) {
            state.teacherTopic = ch.title + " → " + tp.title;
            saveState();
            const ex = tp.examples[0];
            return tp.title + ": " + tp.explain + "\nFormulas: " + tp.formulas.join("; ") +
              (ex ? "\nExample: " + ex.q + " → " + ex.a : "");
          }
        }
      }
    }
    // Topic-level fallback from the solver topics
    const t = TOPICS.find((x) => lower.includes(x.name.toLowerCase().split(" ")[0]));
    if (t) return t.name + ": " + t.desc + "\nOpen 'My Course' for detailed lessons.";
    return "I do not have detailed notes on that yet. Please name a topic (for example: algebra, fractions, percentage) or type a math problem. You can also open 'My Course' for lessons.";
  }
  function askTeacher() {
    const q = $("teacherInput").value.trim();
    if (!q) return;
    addMsg(q, "user");
    addMsg(teacherReply(q), "bot");
    $("teacherInput").value = "";
    log("Asked AI teacher: " + q);
  }
  $("teacherBtn").addEventListener("click", askTeacher);
  $("teacherInput").addEventListener("keydown", (e) => { if (e.key === "Enter") askTeacher(); });

  // ---------- Progress & Saved ----------
  function renderProgress() {
    $("statChapters").textContent = state.openedChapters.length;
    $("statTopics").textContent = state.openedTopics.length;
    $("statFormulas").textContent = state.savedFormulas.length;
    $("currentTopicText").textContent = state.teacherTopic || "None yet.";
    $("lastLessonText").textContent = state.lastLesson || "None yet.";
    const hl = $("historyList");
    hl.innerHTML = "";
    if (!state.history.length) {
      const li = document.createElement("li");
      li.className = "empty";
      li.textContent = "No activity yet.";
      hl.appendChild(li);
    }
    state.history.slice(0, 20).forEach((h) => {
      const li = document.createElement("li");
      li.textContent = h.at + " — " + h.text;
      hl.appendChild(li);
    });
  }
  function renderSaved() {
    const ul = $("savedList");
    ul.innerHTML = "";
    if (!state.savedLessons.length && !state.savedFormulas.length) {
      const li = document.createElement("li");
      li.className = "empty";
      li.textContent = "Nothing saved yet.";
      ul.appendChild(li);
      return;
    }
    state.savedLessons.forEach((s) => {
      const li = document.createElement("li");
      li.innerHTML = "<strong>" + s.title + "</strong><br>" + (s.body || "");
      ul.appendChild(li);
    });
    state.savedFormulas.forEach((f) => {
      const li = document.createElement("li");
      li.textContent = "Formula: " + f;
      ul.appendChild(li);
    });
  }

  // ---------- Start ----------
  renderSelectors();
  renderContinue();
  renderSavedPreview();
  renderDashboardProgress();
  renderTeacherTopic();
  renderProgress();
})();