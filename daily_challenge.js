
/* TNPSC Daily Challenge
   Bilingual daily practice using the existing question bank.
*/

function startTNPSCDailyChallenge(language = "ta") {
  if (typeof questionBank === "undefined" || !questionBank.length) {
    alert("Questions are not available.");
    return;
  }

  const today = new Date().toISOString().slice(0, 10);
  const storageKey = "tnpscDailyChallenge_" + today;

  const previous = localStorage.getItem(storageKey);

  if (previous) {
    const result = JSON.parse(previous);
    showTNPSCDailyChallengeResult(result, language);
    return;
  }

  // Deterministic daily question selection.
  // The same challenge remains available throughout the day.
  const seed = Number(today.replaceAll("-", ""));
  const pool = [...questionBank];
  let randomSeed = seed;

  function random() {
    randomSeed = (randomSeed * 9301 + 49297) % 233280;
    return randomSeed / 233280;
  }

  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  const dailyQuestions = pool.slice(0, Math.min(20, pool.length));

  if (!dailyQuestions.length) {
    alert("No questions available.");
    return;
  }

  window.tnpscDailyChallengeSession = {
    date: today,
    questions: dailyQuestions,
    answers: new Array(dailyQuestions.length).fill(null),
    current: 0,
    language: language
  };

  renderTNPSCDailyChallenge();
}

function renderTNPSCDailyChallenge() {
  const session = window.tnpscDailyChallengeSession;
  if (!session) return;

  const q = session.questions[session.current];
  const lang = session.language;
  const tamil = lang === "ta";

  const content = document.getElementById("content");

  content.innerHTML = `
    <div class="card">
      <h2>📅 ${tamil ? "தினசரி சவால்" : "Daily Challenge"}</h2>
      <p>${tamil ? "கேள்வி" : "Question"}
        ${session.current + 1} / ${session.questions.length}
      </p>
      <div style="background:#e5edf8;height:8px;border-radius:8px">
        <div style="background:#e3ad35;height:8px;border-radius:8px;width:${((session.current + 1) / session.questions.length) * 100}%"></div>
      </div>
    </div>

    <div class="card">
      <h3>${q.question[lang] || q.question.en}</h3>
      ${(q.options[lang] || q.options.en).map((option, index) => `
        <button
          style="display:block;width:100%;margin:8px 0;text-align:left;
          background:${session.answers[session.current] === index ? "#dce9fa" : "#f2f5fa"}"
          onclick="selectTNPSCDailyAnswer(${index})">
          ${String.fromCharCode(65 + index)}. ${option}
        </button>
      `).join("")}
    </div>

    <div class="card">
      <button onclick="moveTNPSCDailyChallenge(-1)"
        ${session.current === 0 ? "disabled" : ""}>
        ← ${tamil ? "முந்தையது" : "Previous"}
      </button>

      <button onclick="moveTNPSCDailyChallenge(1)">
        ${session.current === session.questions.length - 1
          ? (tamil ? "சமர்ப்பிக்கவும்" : "Submit")
          : (tamil ? "அடுத்தது" : "Next →")}
      </button>
    </div>
  `;

  content.scrollIntoView({ behavior: "smooth" });
}

function selectTNPSCDailyAnswer(index) {
  const session = window.tnpscDailyChallengeSession;
  if (!session) return;

  session.answers[session.current] = index;
  renderTNPSCDailyChallenge();
}

function moveTNPSCDailyChallenge(direction) {
  const session = window.tnpscDailyChallengeSession;
  if (!session) return;

  if (direction < 0 && session.current > 0) {
    session.current--;
    renderTNPSCDailyChallenge();
    return;
  }

  if (direction > 0 && session.current < session.questions.length - 1) {
    session.current++;
    renderTNPSCDailyChallenge();
    return;
  }

  if (direction > 0) {
    const unanswered = session.answers.some(answer => answer === null);

    if (unanswered) {
      const lang = session.language;
      alert(lang === "ta"
        ? "அனைத்து கேள்விகளுக்கும் பதிலளிக்கவும்."
        : "Please answer all questions before submitting.");
      return;
    }

    finishTNPSCDailyChallenge();
  }
}

function finishTNPSCDailyChallenge() {
  const session = window.tnpscDailyChallengeSession;
  if (!session) return;

  const score = session.answers.reduce((total, answer, index) => {
    return total + (answer === session.questions[index].answer ? 1 : 0);
  }, 0);

  const result = {
    date: session.date,
    score: score,
    total: session.questions.length
  };

  localStorage.setItem(
    "tnpscDailyChallenge_" + session.date,
    JSON.stringify(result)
  );

  try {
    const history = JSON.parse(
      localStorage.getItem("tnpscDailyChallengeHistory") || "[]"
    );

    history.push(result);

    localStorage.setItem(
      "tnpscDailyChallengeHistory",
      JSON.stringify(history.slice(-90))
    );
  } catch (error) {
    console.log("Daily Challenge history could not be saved.");
  }

  showTNPSCDailyChallengeResult(result, session.language);
}

function showTNPSCDailyChallengeResult(result, language = "ta") {
  const tamil = language === "ta";
  const percentage = Math.round((result.score / result.total) * 100);

  document.getElementById("content").innerHTML = `
    <div class="card" style="text-align:center">
      <div style="font-size:48px">🏆</div>
      <h2>${tamil ? "தினசரி சவால் முடிந்தது!" : "Daily Challenge Completed!"}</h2>
      <h1>${result.score} / ${result.total}</h1>
      <h3>${percentage}%</h3>
      <p>${tamil ? "உங்கள் மதிப்பெண் சேமிக்கப்பட்டது." : "Your result has been saved."}</p>
      <p>${tamil ? "அடுத்த தினசரி சவாலை நாளை முயற்சிக்கவும்!" : "Come back tomorrow for the next challenge!"}</p>
      <button onclick="document.getElementById('content').innerHTML=''">
        ${tamil ? "முகப்புக்குத் திரும்பு" : "Back to Home"}
      </button>
    </div>
  `;

  document.getElementById("content").scrollIntoView({
    behavior: "smooth"
  });
}
