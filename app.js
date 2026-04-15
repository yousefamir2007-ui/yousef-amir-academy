// ============================================================
// YOUSEF AMIR ACADEMY — App logic
// ============================================================

const STORAGE = {
  lessonsRead: "ya_lessons_read",
  quizCount: "ya_quiz_count",
  quizCorrect: "ya_quiz_correct",
  history: "ya_history"
};

const state = {
  currentSection: "learn",
  quizFilterLevel: "all",
  quizFilterTopic: "all",
  currentScenario: null,
  answered: false
};

// ---------- Utilities ----------
const $ = sel => document.querySelector(sel);
const $$ = sel => document.querySelectorAll(sel);

function lget(k, def) {
  try { const v = localStorage.getItem(k); return v === null ? def : JSON.parse(v); }
  catch { return def; }
}
function lset(k, v) { localStorage.setItem(k, JSON.stringify(v)); }

function fmtDate(ts) {
  const d = new Date(ts);
  const pad = n => n.toString().padStart(2, "0");
  return `${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

// ---------- Section navigation ----------
function showSection(name) {
  state.currentSection = name;
  $$(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.section === name));
  $$(".section").forEach(s => s.classList.toggle("active", s.id === `section-${name}`));
  if (name === "history") renderHistory();
  if (name === "quiz" && !state.currentScenario) nextScenario();
}

$$(".nav-item").forEach(b => b.addEventListener("click", () => showSection(b.dataset.section)));

// ---------- Learn: lesson list + search ----------
function renderLessonList(filter = "") {
  const list = $("#lesson-list");
  list.innerHTML = "";
  const q = filter.trim().toLowerCase();

  const groups = { 1: [], 2: [], 3: [] };
  LESSONS.forEach(l => {
    const hay = (l.title + " " + l.tags.join(" ")).toLowerCase();
    if (!q || hay.includes(q)) groups[l.level].push(l);
  });

  [1, 2, 3].forEach(level => {
    if (!groups[level].length) return;
    const h = document.createElement("div");
    h.className = "lesson-level";
    h.textContent = `Level ${level}`;
    list.appendChild(h);
    groups[level].forEach(lesson => {
      const item = document.createElement("div");
      item.className = "lesson-item";
      item.textContent = lesson.title;
      item.dataset.id = lesson.id;
      item.addEventListener("click", () => openLesson(lesson.id));
      list.appendChild(item);
    });
  });

  if (!Object.values(groups).flat().length) {
    const none = document.createElement("div");
    none.className = "lesson-item";
    none.style.color = "var(--muted)";
    none.textContent = "No lessons match.";
    list.appendChild(none);
  }
}

function openLesson(id) {
  const lesson = LESSONS.find(l => l.id === id);
  if (!lesson) return;
  $$(".lesson-item").forEach(el => el.classList.toggle("active", el.dataset.id === id));
  const content = $("#lesson-content");
  content.innerHTML = lesson.html + `
    <button class="take-quiz" data-lesson="${id}">Take the quiz for this lesson →</button>
  `;
  content.querySelector(".take-quiz").addEventListener("click", () => {
    const topics = LESSON_TOPIC_MAP[id] || [];
    if (topics.length) state.quizFilterTopic = topics[0];
    state.quizFilterLevel = String(lesson.level);
    updateQuizFilters();
    showSection("quiz");
    nextScenario();
  });
  // mark as read
  const read = lget(STORAGE.lessonsRead, []);
  if (!read.includes(id)) { read.push(id); lset(STORAGE.lessonsRead, read); updateStats(); }
}

$("#lesson-search").addEventListener("input", e => renderLessonList(e.target.value));

// ---------- Quiz ----------
function updateQuizFilters() {
  $$(".filter-btn").forEach(b => b.classList.toggle("active", b.dataset.filter === state.quizFilterLevel));
  $("#topic-filter").value = state.quizFilterTopic;
}

$$(".filter-btn").forEach(b => b.addEventListener("click", () => {
  state.quizFilterLevel = b.dataset.filter;
  updateQuizFilters();
  nextScenario();
}));
$("#topic-filter").addEventListener("change", e => {
  state.quizFilterTopic = e.target.value;
  nextScenario();
});
$("#new-quiz").addEventListener("click", nextScenario);

function pickScenario() {
  let pool = SCENARIOS.filter(s => {
    if (state.quizFilterLevel !== "all" && String(s.level) !== state.quizFilterLevel) return false;
    if (state.quizFilterTopic !== "all" && s.topic !== state.quizFilterTopic) return false;
    return true;
  });
  if (!pool.length) pool = SCENARIOS;
  const def = pool[Math.floor(Math.random() * pool.length)];
  // instantiate (randomize numbers / brand)
  const instance = def.gen();
  instance.level = def.level;
  instance.topic = def.topic;
  // shuffle options but remember correct index
  const indexed = instance.options.map((o, i) => ({ ...o, originalIndex: i }));
  for (let i = indexed.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
  }
  instance.options = indexed;
  return instance;
}

function nextScenario() {
  state.currentScenario = pickScenario();
  state.answered = false;
  renderScenario();
}

function renderScenario() {
  const s = state.currentScenario;
  const area = $("#quiz-area");
  const statsHtml = (s.stats && s.stats.length)
    ? `<div class="scenario-stats">${s.stats.map(([k, v]) => `<div class="stat-box"><div class="label">${k}</div><div class="val">${v}</div></div>`).join("")}</div>`
    : "";
  area.innerHTML = `
    <div class="scenario-card">
      <div class="scenario-tag">Level ${s.level} · ${s.tag}</div>
      <div class="scenario-title">${s.title}</div>
      <div class="scenario-body">${s.body}</div>
      ${statsHtml}
      <div class="options">
        ${s.options.map((o, i) => `<button class="option" data-i="${i}">${o.t}</button>`).join("")}
      </div>
      <div id="feedback-slot"></div>
    </div>
  `;
  area.querySelectorAll(".option").forEach(btn => {
    btn.addEventListener("click", () => handleAnswer(parseInt(btn.dataset.i, 10)));
  });
}

function handleAnswer(idx) {
  if (state.answered) return;
  state.answered = true;
  const s = state.currentScenario;
  const picked = s.options[idx];
  const correct = picked.c;

  $$("#quiz-area .option").forEach((el, i) => {
    el.disabled = true;
    if (s.options[i].c) el.classList.add("correct");
    if (i === idx && !s.options[i].c) el.classList.add("wrong");
  });

  const slot = $("#feedback-slot");
  slot.innerHTML = `
    <div class="feedback ${correct ? "ok" : "err"}">
      <h4>${correct ? "Correct" : "Not quite"}</h4>
      <p>${s.explain}</p>
    </div>
    <button class="primary next-btn" id="next-scenario">Next scenario →</button>
  `;
  $("#next-scenario").addEventListener("click", nextScenario);

  recordAttempt(s, correct);
}

// ---------- History + stats ----------
function recordAttempt(scenario, correct) {
  const total = lget(STORAGE.quizCount, 0) + 1;
  const right = lget(STORAGE.quizCorrect, 0) + (correct ? 1 : 0);
  lset(STORAGE.quizCount, total);
  lset(STORAGE.quizCorrect, right);

  // History: keep last 5, reset after 5th
  let history = lget(STORAGE.history, []);
  if (history.length >= 5) history = []; // reset cycle
  history.push({
    title: scenario.title,
    tag: scenario.tag,
    level: scenario.level,
    correct,
    date: Date.now()
  });
  lset(STORAGE.history, history);

  updateStats();
  if (state.currentSection === "history") renderHistory();
}

function renderHistory() {
  const list = $("#history-list");
  const history = lget(STORAGE.history, []);
  if (!history.length) {
    list.innerHTML = `<div class="history-empty">No quiz history yet. Take a scenario and it'll show up here.</div>`;
    return;
  }
  list.innerHTML = history.slice().reverse().map(h => `
    <div class="history-item">
      <div class="history-result ${h.correct ? "ok" : "err"}"></div>
      <div>
        <div class="history-title">${h.title}</div>
        <div class="history-level">Level ${h.level} · ${h.tag}</div>
      </div>
      <div class="history-date">${fmtDate(h.date)}</div>
      <div class="history-badge ${h.correct ? "ok" : "err"}">${h.correct ? "Correct" : "Wrong"}</div>
    </div>
  `).join("");

  // Cycle indicator
  if (history.length === 5) {
    const note = document.createElement("div");
    note.className = "history-empty";
    note.style.marginTop = "12px";
    note.textContent = "History will reset on your next quiz (5 complete).";
    list.appendChild(note);
  }
}

function updateStats() {
  const read = lget(STORAGE.lessonsRead, []);
  const total = lget(STORAGE.quizCount, 0);
  const right = lget(STORAGE.quizCorrect, 0);
  $("#lessons-count").textContent = read.length;
  $("#quiz-count").textContent = total;
  $("#accuracy").textContent = total ? `${Math.round((right/total)*100)}%` : "—";
}

// ---------- Init ----------
renderLessonList();
updateStats();
updateQuizFilters();
