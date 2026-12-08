// ==========================================
// 1. QUESTION BANK (Easy to add more!)
// ==========================================
const QUESTION_BANK = [
  // --- Web Dev ---
  {
    category: "Web Dev",
    difficulty: "easy",
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Hyperlink Text Management Language",
      "Home Tool Markup Language"
    ],
    correctIndex: 0,
    hint: "It defines the structure of web pages using markup tags.",
    explanation: "HTML stands for Hyper Text Markup Language and is the standard language for creating web pages."
  },
  {
    category: "Web Dev",
    difficulty: "easy",
    question: "Which CSS property controls the space inside an element's border?",
    options: ["margin", "padding", "spacing", "gap"],
    correctIndex: 1,
    hint: "Margin is outside the border; this one is inside.",
    explanation: "Padding creates space inside an element between its content and its border."
  },
  {
    category: "Web Dev",
    difficulty: "medium",
    question: "Which HTTP status code indicates that a resource was not found?",
    options: ["200", "301", "404", "500"],
    correctIndex: 2,
    hint: "It belongs to the 4xx client error range.",
    explanation: "404 Not Found means the server could not find the requested resource."
  },
  {
    category: "Web Dev",
    difficulty: "medium",
    question: "In CSS Flexbox, which property aligns items along the main axis?",
    options: ["align-items", "justify-content", "flex-wrap", "place-items"],
    correctIndex: 1,
    hint: "It starts with the word 'justify'.",
    explanation: "justify-content distributes space and aligns flex items along the main axis."
  },
  {
    category: "Web Dev",
    difficulty: "hard",
    question: "Which HTML attribute improves accessibility by naming an element when no visible text exists?",
    options: ["data-label", "aria-label", "alt-text", "role-name"],
    correctIndex: 1,
    hint: "It is part of the ARIA (Accessible Rich Internet Applications) specification.",
    explanation: "aria-label provides a string value that labels an interactive element for screen readers."
  },
  {
    category: "Web Dev",
    difficulty: "hard",
    question: "Which HTTP header helps prevent Cross-Site Scripting (XSS) by restricting script sources?",
    options: [
      "Content-Security-Policy",
      "Access-Control-Allow-Origin",
      "Strict-Transport-Security",
      "X-Frame-Options"
    ],
    correctIndex: 0,
    hint: "Often abbreviated as CSP.",
    explanation: "Content-Security-Policy (CSP) lets site admins declare approved sources of content that browsers can load."
  },

  // --- JavaScript ---
  {
    category: "JavaScript",
    difficulty: "easy",
    question: "Which keyword declares a variable whose reference cannot be reassigned?",
    options: ["var", "let", "const", "fixed"],
    correctIndex: 2,
    hint: "Short for 'constant'.",
    explanation: "const creates a block-scoped read-only reference to a value."
  },
  {
    category: "JavaScript",
    difficulty: "easy",
    question: "Which method converts a JSON string into a JavaScript object?",
    options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.toObject()"],
    correctIndex: 1,
    hint: "It 'parses' the text.",
    explanation: "JSON.parse() parses a JSON string and constructs the JavaScript value or object described by it."
  },
  {
    category: "JavaScript",
    difficulty: "medium",
    question: "What does `typeof null` return in JavaScript?",
    options: ["'null'", "'undefined'", "'object'", "'boolean'"],
    correctIndex: 2,
    hint: "It's a well-known historical quirk in JavaScript.",
    explanation: "Due to a legacy bug from JavaScript's first implementation, typeof null returns 'object'."
  },
  {
    category: "JavaScript",
    difficulty: "medium",
    question: "Which array method returns a new array containing only elements that pass a test?",
    options: ["map()", "forEach()", "filter()", "reduce()"],
    correctIndex: 2,
    hint: "Think of straining out items you don't want.",
    explanation: "Array.prototype.filter() creates a shallow copy of elements that pass the provided callback test."
  },
  {
    category: "JavaScript",
    difficulty: "hard",
    question: "Which mechanism lets an inner function access variables from its outer function even after the outer function returns?",
    options: ["Hoisting", "Closure", "Currying", "Prototyping"],
    correctIndex: 1,
    hint: "It 'closes' over its lexical environment.",
    explanation: "A closure gives a function access to its outer lexical scope even after the outer function finishes executing."
  },
  {
    category: "JavaScript",
    difficulty: "hard",
    question: "In the JavaScript Event Loop, which queue has higher priority after the call stack empties?",
    options: [
      "Macrotask Queue (setTimeout)",
      "Microtask Queue (Promises)",
      "Animation Frame Queue",
      "Network I/O Queue"
    ],
    correctIndex: 1,
    hint: "Promise `.then()` callbacks run before `setTimeout(..., 0)`.",
    explanation: "The Microtask Queue (used by Promises and queueMicrotask) is completely drained before the next macrotask runs."
  },

  // --- Science & Tech ---
  {
    category: "Science & Tech",
    difficulty: "easy",
    question: "How many bits make up one byte?",
    options: ["4", "8", "16", "32"],
    correctIndex: 1,
    hint: "Enough to represent 256 different values (2^8).",
    explanation: "One byte consists of 8 bits."
  },
  {
    category: "Science & Tech",
    difficulty: "easy",
    question: "What gas do plants primarily absorb from the atmosphere for photosynthesis?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    correctIndex: 2,
    hint: "Its chemical formula is CO2.",
    explanation: "Plants absorb carbon dioxide (CO2) and use sunlight to convert it with water into glucose and oxygen."
  },
  {
    category: "Science & Tech",
    difficulty: "medium",
    question: "What does 'CPU' stand for in computing?",
    options: [
      "Central Processing Unit",
      "Computer Personal Unit",
      "Core Program Utility",
      "Central Power Unit"
    ],
    correctIndex: 0,
    hint: "It's the 'brain' that processes instructions.",
    explanation: "CPU stands for Central Processing Unit, responsible for executing program instructions."
  },
  {
    category: "Science & Tech",
    difficulty: "medium",
    question: "Which planet in our solar system has the most confirmed moons?",
    options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
    correctIndex: 1,
    hint: "Famous for its bright icy rings.",
    explanation: "Saturn currently holds the record with the most confirmed moons in our solar system."
  },
  {
    category: "Science & Tech",
    difficulty: "hard",
    question: "What is the time complexity of Binary Search on a sorted array of n elements?",
    options: ["O(n)", "O(n log n)", "O(log n)", "O(1)"],
    correctIndex: 2,
    hint: "It cuts the search space in half each step.",
    explanation: "Because binary search halves the remaining elements every step, its worst-case complexity is O(log n)."
  },
  {
    category: "Science & Tech",
    difficulty: "hard",
    question: "Which particle is responsible for carrying the electromagnetic force?",
    options: ["Gluon", "Photon", "Boson W", "Neutrino"],
    correctIndex: 1,
    hint: "It is also the elementary particle of light.",
    explanation: "Photons are the force carriers of the electromagnetic interaction."
  },

  // --- General Knowledge ---
  {
    category: "General Knowledge",
    difficulty: "easy",
    question: "Which is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
    correctIndex: 2,
    hint: "It lies between Asia/Australia and the Americas.",
    explanation: "The Pacific Ocean is the largest and deepest of Earth's oceanic divisions."
  },
  {
    category: "General Knowledge",
    difficulty: "easy",
    question: "In which country is the city of Kyoto located?",
    options: ["South Korea", "China", "Thailand", "Japan"],
    correctIndex: 3,
    hint: "It was the imperial capital before Tokyo.",
    explanation: "Kyoto is a historic city in Japan famous for its temples and gardens."
  },
  {
    category: "General Knowledge",
    difficulty: "medium",
    question: "Who wrote the novel '1984'?",
    options: ["Aldous Huxley", "George Orwell", "Ray Bradbury", "H.G. Wells"],
    correctIndex: 1,
    hint: "He also wrote 'Animal Farm'.",
    explanation: "George Orwell published the dystopian classic '1984' in 1949."
  },
  {
    category: "General Knowledge",
    difficulty: "medium",
    question: "Which river flows through Cairo, Egypt?",
    options: ["Amazon", "Tigris", "Nile", "Danube"],
    correctIndex: 2,
    hint: "Historically considered the lifeblood of ancient Egypt.",
    explanation: "The Nile River flows northward through Egypt, passing directly through Cairo."
  },
  {
    category: "General Knowledge",
    difficulty: "hard",
    question: "What is the smallest country in the world by land area?",
    options: ["Monaco", "San Marino", "Vatican City", "Liechtenstein"],
    correctIndex: 2,
    hint: "It is an enclave within Rome, Italy.",
    explanation: "Vatican City covers roughly 0.49 square kilometers, making it the smallest independent state."
  },
  {
    category: "General Knowledge",
    difficulty: "hard",
    question: "In what year did the World Wide Web become publicly accessible on the Internet?",
    options: ["1983", "1991", "1995", "1999"],
    correctIndex: 1,
    hint: "Tim Berners-Lee published the first website in August of this year.",
    explanation: "Tim Berners-Lee made the World Wide Web project publicly available in August 1991."
  }
];

// ==========================================
// 2. DOM ELEMENTS & STATE
// ==========================================
const QUESTION_TIME = 20;
const LEADERBOARD_KEY = "quizmaster_leaderboard_v1";
const PLAYER_NAME_KEY = "quizmaster_player_name";

const els = {
  themeToggle: document.getElementById("theme-toggle"),
  soundToggle: document.getElementById("sound-toggle"),

  homeScreen: document.getElementById("home-screen"),
  quizScreen: document.getElementById("quiz-screen"),
  resultScreen: document.getElementById("result-screen"),
  leaderboardScreen: document.getElementById("leaderboard-screen"),

  playerName: document.getElementById("player-name"),
  categorySelect: document.getElementById("category-select"),
  difficultySelect: document.getElementById("difficulty-select"),
  countSelect: document.getElementById("count-select"),
  modeSelect: document.getElementById("mode-select"),
  startBtn: document.getElementById("start-btn"),
  viewLeaderboardBtn: document.getElementById("view-leaderboard-btn"),

  hudCategory: document.getElementById("hud-category"),
  difficultyBadge: document.getElementById("difficulty-badge"),
  hudStreak: document.getElementById("hud-streak"),
  hudScore: document.getElementById("hud-score"),
  hudProgress: document.getElementById("hud-progress"),
  quitBtn: document.getElementById("quit-btn"),
  timerWrapper: document.getElementById("timer-wrapper"),
  timerText: document.getElementById("timer-text"),
  timerTrack: document.getElementById("timer-track"),
  timerBar: document.getElementById("timer-bar"),
  progressFill: document.getElementById("progress-fill"),
  questionText: document.getElementById("question-text"),
  hintBox: document.getElementById("hint-box"),
  hintText: document.getElementById("hint-text"),
  optionsContainer: document.getElementById("options-container"),

  lifeline5050: document.getElementById("lifeline-5050"),
  lifelineHint: document.getElementById("lifeline-hint"),
  lifelineSkip: document.getElementById("lifeline-skip"),

  explanationBox: document.getElementById("explanation-box"),
  explanationText: document.getElementById("explanation-text"),
  nextBtn: document.getElementById("next-btn"),

  resultBadge: document.getElementById("result-badge"),
  resultTitle: document.getElementById("result-title"),
  resultSubtitle: document.getElementById("result-subtitle"),
  finalPoints: document.getElementById("final-points"),
  finalAccuracy: document.getElementById("final-accuracy"),
  finalCorrect: document.getElementById("final-correct"),
  finalStreak: document.getElementById("final-streak"),
  finalTime: document.getElementById("final-time"),
  playAgainBtn: document.getElementById("play-again-btn"),
  resultLeaderboardBtn: document.getElementById("result-leaderboard-btn"),
  homeBtn: document.getElementById("home-btn"),
  reviewFilterAll: document.getElementById("review-filter-all"),
  reviewFilterWrong: document.getElementById("review-filter-wrong"),
  reviewList: document.getElementById("review-list"),

  leaderboardBody: document.getElementById("leaderboard-body"),
  emptyLeaderboard: document.getElementById("empty-leaderboard"),
  clearLeaderboardBtn: document.getElementById("clear-leaderboard-btn"),
  lbBackBtn: document.getElementById("lb-back-btn")
};

let state = {
  playerName: "Player",
  category: "all",
  difficulty: "all",
  mode: "timed",
  questions: [],
  currentIndex: 0,
  score: 0,
  correctCount: 0,
  streak: 0,
  bestStreak: 0,
  answered: false,
  timerId: null,
  timeLeft: QUESTION_TIME,
  quizStartTime: 0,
  totalTimeSec: 0,
  lifelines: { fiftyFifty: false, hint: false, skip: false },
  reviewData: [],
  soundEnabled: true
};

// ==========================================
// 3. WEB AUDIO SOUND SYNTHESIZER (Offline)
// ==========================================
let audioCtx = null;

function playTone(freq, duration = 0.15, type = "sine", delay = 0) {
  if (!state.soundEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime + delay);
    gain.gain.setValueAtTime(0.12, audioCtx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + delay + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(audioCtx.currentTime + delay);
    osc.stop(audioCtx.currentTime + delay + duration);
  } catch (_) {
    // Ignore audio errors if blocked
  }
}

const sfx = {
  correct: () => {
    playTone(523.25, 0.12, "triangle", 0);
    playTone(659.25, 0.18, "triangle", 0.1);
  },
  wrong: () => {
    playTone(220, 0.18, "sawtooth", 0);
    playTone(170, 0.25, "sawtooth", 0.14);
  },
  finish: () => {
    playTone(523.25, 0.12, "triangle", 0);
    playTone(659.25, 0.12, "triangle", 0.12);
    playTone(783.99, 0.25, "triangle", 0.24);
  }
};

// ==========================================
// 4. UTILITIES & SCREEN NAVIGATION
// ==========================================
function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function showScreen(screenEl) {
  [els.homeScreen, els.quizScreen, els.resultScreen, els.leaderboardScreen].forEach((s) =>
    s.classList.add("hide")
  );
  screenEl.classList.remove("hide");
}

function buildQuestionList(category, difficulty, desiredCount) {
  let primary = QUESTION_BANK.filter((q) => {
    const catOk = category === "all" || q.category === category;
    const diffOk = difficulty === "all" || q.difficulty === difficulty;
    return catOk && diffOk;
  });

  primary = shuffle(primary);

  // Pad if selected category+difficulty has fewer questions than requested
  if (primary.length < desiredCount) {
    const sameCategory = shuffle(
      QUESTION_BANK.filter(
        (q) => (category === "all" || q.category === category) && !primary.includes(q)
      )
    );
    primary = [...primary, ...sameCategory];
  }
  if (primary.length < desiredCount) {
    const remaining = shuffle(QUESTION_BANK.filter((q) => !primary.includes(q)));
    primary = [...primary, ...remaining];
  }

  return primary.slice(0, desiredCount);
}

// ==========================================
// 5. QUIZ ENGINE
// ==========================================
function startQuiz() {
  const rawName = els.playerName.value.trim();
  state.playerName = rawName || "Player";
  localStorage.setItem(PLAYER_NAME_KEY, state.playerName);

  state.category = els.categorySelect.value;
  state.difficulty = els.difficultySelect.value;
  state.mode = els.modeSelect.value;
  const count = parseInt(els.countSelect.value, 10);

  state.questions = buildQuestionList(state.category, state.difficulty, count);
  state.currentIndex = 0;
  state.score = 0;
  state.correctCount = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.reviewData = [];
  state.lifelines = { fiftyFifty: false, hint: false, skip: false };
  state.quizStartTime = Date.now();

  els.lifeline5050.disabled = false;
  els.lifelineHint.disabled = false;
  els.lifelineSkip.disabled = false;

  if (state.mode === "practice") {
    els.timerWrapper.classList.add("hide");
    els.timerTrack.classList.add("hide");
  } else {
    els.timerWrapper.classList.remove("hide");
    els.timerTrack.classList.remove("hide");
  }

  showScreen(els.quizScreen);
  renderQuestion();
}

function renderQuestion() {
  clearInterval(state.timerId);
  state.answered = false;

  const q = state.questions[state.currentIndex];
  const total = state.questions.length;

  els.hudCategory.textContent = q.category;
  els.difficultyBadge.textContent = q.difficulty.toUpperCase();
  els.difficultyBadge.className = `pill diff-${q.difficulty}`;
  els.hudStreak.textContent = `🔥 ${state.streak}`;
  els.hudScore.textContent = `${state.score} pts`;
  els.hudProgress.textContent = `Question ${state.currentIndex + 1} of ${total}`;
  els.progressFill.style.width = `${((state.currentIndex + 1) / total) * 100}%`;

  els.questionText.textContent = q.question;
  els.hintBox.classList.add("hide");
  els.explanationBox.classList.add("hide");
  els.nextBtn.classList.add("hide");
  els.optionsContainer.innerHTML = "";

  q.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.dataset.index = idx;

    const keySpan = document.createElement("span");
    keySpan.className = "option-key";
    keySpan.textContent = idx + 1;

    const textSpan = document.createElement("span");
    textSpan.textContent = optText;

    btn.appendChild(keySpan);
    btn.appendChild(textSpan);
    btn.addEventListener("click", () => handleAnswer(idx));
    els.optionsContainer.appendChild(btn);
  });

  if (state.mode === "timed") {
    startTimer();
  }
}

function startTimer() {
  state.timeLeft = QUESTION_TIME;
  updateTimerUI();

  state.timerId = setInterval(() => {
    state.timeLeft--;
    updateTimerUI();

    if (state.timeLeft <= 0) {
      clearInterval(state.timerId);
      handleTimeOut();
    }
  }, 1000);
}

function updateTimerUI() {
  els.timerText.textContent = `${state.timeLeft}s`;
  const pct = (state.timeLeft / QUESTION_TIME) * 100;
  els.timerBar.style.width = `${pct}%`;

  if (state.timeLeft <= 5) {
    els.timerWrapper.classList.add("low-time");
    els.timerBar.style.backgroundColor = "var(--danger)";
  } else if (state.timeLeft <= 10) {
    els.timerWrapper.classList.remove("low-time");
    els.timerBar.style.backgroundColor = "var(--warning)";
  } else {
    els.timerWrapper.classList.remove("low-time");
    els.timerBar.style.backgroundColor = "var(--success)";
  }
}

function lockOptionsAndReveal(selectedIndex = null) {
  const q = state.questions[state.currentIndex];
  const buttons = els.optionsContainer.querySelectorAll(".option-btn");

  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.correctIndex) {
      btn.classList.add("correct");
    } else if (selectedIndex !== null && idx === selectedIndex) {
      btn.classList.add("wrong");
    }
  });

  els.explanationText.textContent = q.explanation;
  els.explanationBox.classList.remove("hide");
  els.nextBtn.textContent =
    state.currentIndex === state.questions.length - 1 ? "Finish Quiz →" : "Next Question →";
  els.nextBtn.classList.remove("hide");
}

function handleAnswer(selectedIndex) {
  if (state.answered) return;
  state.answered = true;
  clearInterval(state.timerId);

  const q = state.questions[state.currentIndex];
  const isCorrect = selectedIndex === q.correctIndex;

  if (isCorrect) {
    state.correctCount++;
    state.streak++;
    if (state.streak > state.bestStreak) state.bestStreak = state.streak;

    const basePoints = q.difficulty === "hard" ? 150 : q.difficulty === "medium" ? 120 : 100;
    const speedBonus = state.mode === "timed" ? state.timeLeft * 5 : 0;
    const streakBonus = (state.streak - 1) * 20;
    state.score += basePoints + speedBonus + streakBonus;
    sfx.correct();
  } else {
    state.streak = 0;
    sfx.wrong();
  }

  els.hudStreak.textContent = `🔥 ${state.streak}`;
  els.hudScore.textContent = `${state.score} pts`;

  state.reviewData.push({
    question: q.question,
    options: q.options,
    correctIndex: q.correctIndex,
    selectedIndex,
    status: isCorrect ? "correct" : "wrong",
    explanation: q.explanation
  });

  lockOptionsAndReveal(selectedIndex);
}

function handleTimeOut() {
  if (state.answered) return;
  state.answered = true;
  state.streak = 0;
  sfx.wrong();

  els.hudStreak.textContent = `🔥 0`;
  const q = state.questions[state.currentIndex];

  state.reviewData.push({
    question: q.question,
    options: q.options,
    correctIndex: q.correctIndex,
    selectedIndex: null,
    status: "wrong",
    timedOut: true,
    explanation: q.explanation
  });

  lockOptionsAndReveal(null);
}

// ==========================================
// 6. LIFELINES
// ==========================================
els.lifeline5050.addEventListener("click", () => {
  if (state.lifelines.fiftyFifty || state.answered) return;
  state.lifelines.fiftyFifty = true;
  els.lifeline5050.disabled = true;

  const q = state.questions[state.currentIndex];
  const buttons = Array.from(els.optionsContainer.querySelectorAll(".option-btn"));
  const wrongIndices = shuffle(
    buttons.map((_, i) => i).filter((i) => i !== q.correctIndex)
  ).slice(0, 2);

  wrongIndices.forEach((idx) => {
    buttons[idx].disabled = true;
    buttons[idx].classList.add("faded");
  });
});

els.lifelineHint.addEventListener("click", () => {
  if (state.lifelines.hint || state.answered) return;
  state.lifelines.hint = true;
  els.lifelineHint.disabled = true;

  const q = state.questions[state.currentIndex];
  els.hintText.textContent = q.hint;
  els.hintBox.classList.remove("hide");
});

els.lifelineSkip.addEventListener("click", () => {
  if (state.lifelines.skip || state.answered) return;
  state.lifelines.skip = true;
  els.lifelineSkip.disabled = true;
  clearInterval(state.timerId);

  const q = state.questions[state.currentIndex];
  state.reviewData.push({
    question: q.question,
    options: q.options,
    correctIndex: q.correctIndex,
    selectedIndex: null,
    status: "skipped",
    explanation: q.explanation
  });

  goToNextQuestion();
});

function goToNextQuestion() {
  state.currentIndex++;
  if (state.currentIndex < state.questions.length) {
    renderQuestion();
  } else {
    finishQuiz();
  }
}

// ==========================================
// 7. RESULTS, REVIEW & LEADERBOARD
// ==========================================
function finishQuiz() {
  clearInterval(state.timerId);
  state.totalTimeSec = Math.round((Date.now() - state.quizStartTime) / 1000);
  sfx.finish();

  const total = state.questions.length;
  const accuracy = Math.round((state.correctCount / total) * 100);

  els.finalPoints.textContent = state.score;
  els.finalAccuracy.textContent = `${accuracy}%`;
  els.finalCorrect.textContent = `${state.correctCount}/${total}`;
  els.finalStreak.textContent = state.bestStreak;
  els.finalTime.textContent = `${state.totalTimeSec}s`;

  if (accuracy >= 80) {
    els.resultBadge.textContent = "🏆";
    els.resultTitle.textContent = `Outstanding, ${state.playerName}!`;
    els.resultSubtitle.textContent = "You crushed this quiz!";
  } else if (accuracy >= 50) {
    els.resultBadge.textContent = "🎯";
    els.resultTitle.textContent = `Good Effort, ${state.playerName}!`;
    els.resultSubtitle.textContent = "Review the missed questions below to level up.";
  } else {
    els.resultBadge.textContent = "📚";
    els.resultTitle.textContent = `Keep Practicing, ${state.playerName}!`;
    els.resultSubtitle.textContent = "Every attempt makes you sharper.";
  }

  saveScore({
    name: state.playerName,
    category: state.category === "all" ? "Mixed" : state.category,
    accuracy: `${accuracy}%`,
    points: state.score
  });

  els.reviewFilterAll.classList.add("active");
  els.reviewFilterWrong.classList.remove("active");
  renderReviewList("all");
  showScreen(els.resultScreen);
}

function renderReviewList(filter) {
  els.reviewList.innerHTML = "";
  const items =
    filter === "wrong"
      ? state.reviewData.filter((item) => item.status !== "correct")
      : state.reviewData;

  if (items.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-msg";
    empty.textContent = "Perfect score! No incorrect answers to review.";
    els.reviewList.appendChild(empty);
    return;
  }

  items.forEach((item, idx) => {
    const card = document.createElement("div");
    card.className = `review-item is-${item.status}`;

    const qEl = document.createElement("div");
    qEl.className = "review-q";
    qEl.textContent = `${idx + 1}. ${item.question}`;

    const meta = document.createElement("div");
    meta.className = "review-meta";

    const yourAnswer =
      item.status === "skipped"
        ? "Skipped (Lifeline)"
        : item.timedOut
        ? "Time Ran Out"
        : item.options[item.selectedIndex];

    const line1 = document.createElement("div");
    line1.textContent = `Your Answer: ${yourAnswer}`;

    const line2 = document.createElement("div");
    line2.textContent = `Correct Answer: ${item.options[item.correctIndex]}`;

    const line3 = document.createElement("div");
    line3.textContent = `Why: ${item.explanation}`;

    meta.appendChild(line1);
    meta.appendChild(line2);
    meta.appendChild(line3);

    card.appendChild(qEl);
    card.appendChild(meta);
    els.reviewList.appendChild(card);
  });
}

function getLeaderboard() {
  try {
    return JSON.parse(localStorage.getItem(LEADERBOARD_KEY)) || [];
  } catch {
    return [];
  }
}

function saveScore(entry) {
  const board = getLeaderboard();
  board.push(entry);
  board.sort((a, b) => b.points - a.points);
  localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(board.slice(0, 10)));
}

function renderLeaderboard() {
  const board = getLeaderboard();
  els.leaderboardBody.innerHTML = "";

  if (board.length === 0) {
    els.emptyLeaderboard.classList.remove("hide");
    return;
  }

  els.emptyLeaderboard.classList.add("hide");
  board.forEach((entry, index) => {
    const tr = document.createElement("tr");
    const cells = [index + 1, entry.name, entry.category, entry.accuracy, `${entry.points} pts`];
    cells.forEach((val) => {
      const td = document.createElement("td");
      td.textContent = val;
      tr.appendChild(td);
    });
    els.leaderboardBody.appendChild(tr);
  });
}

// ==========================================
// 8. EVENT LISTENERS & INIT
// ==========================================
els.startBtn.addEventListener("click", startQuiz);
els.nextBtn.addEventListener("click", goToNextQuestion);
els.playAgainBtn.addEventListener("click", startQuiz);

els.quitBtn.addEventListener("click", () => {
  clearInterval(state.timerId);
  showScreen(els.homeScreen);
});

els.homeBtn.addEventListener("click", () => showScreen(els.homeScreen));

els.viewLeaderboardBtn.addEventListener("click", () => {
  renderLeaderboard();
  showScreen(els.leaderboardScreen);
});

els.resultLeaderboardBtn.addEventListener("click", () => {
  renderLeaderboard();
  showScreen(els.leaderboardScreen);
});

els.lbBackBtn.addEventListener("click", () => showScreen(els.homeScreen));

els.clearLeaderboardBtn.addEventListener("click", () => {
  localStorage.removeItem(LEADERBOARD_KEY);
  renderLeaderboard();
});

els.reviewFilterAll.addEventListener("click", () => {
  els.reviewFilterAll.classList.add("active");
  els.reviewFilterWrong.classList.remove("active");
  renderReviewList("all");
});

els.reviewFilterWrong.addEventListener("click", () => {
  els.reviewFilterWrong.classList.add("active");
  els.reviewFilterAll.classList.remove("active");
  renderReviewList("wrong");
});

els.themeToggle.addEventListener("click", () => {
  const html = document.documentElement;
  const isDark = html.getAttribute("data-theme") === "dark";
  html.setAttribute("data-theme", isDark ? "light" : "dark");
  els.themeToggle.textContent = isDark ? "🌙" : "☀️";
});

els.soundToggle.addEventListener("click", () => {
  state.soundEnabled = !state.soundEnabled;
  els.soundToggle.textContent = state.soundEnabled ? "🔊" : "🔇";
});

// Keyboard shortcuts (1-4 to answer, Enter for Next)
document.addEventListener("keydown", (e) => {
  if (els.quizScreen.classList.contains("hide")) return;

  if (!state.answered && ["1", "2", "3", "4"].includes(e.key)) {
    const idx = parseInt(e.key, 10) - 1;
    const btn = els.optionsContainer.querySelectorAll(".option-btn")[idx];
    if (btn && !btn.disabled) {
      handleAnswer(idx);
    }
  } else if (state.answered && e.key === "Enter") {
    goToNextQuestion();
  }
});

// Load saved player name
const savedName = localStorage.getItem(PLAYER_NAME_KEY);
if (savedName) els.playerName.value = savedName;