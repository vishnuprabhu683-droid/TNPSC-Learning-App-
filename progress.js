
function saveTNPSCResult(score, total) {
  try {
    let data = JSON.parse(
      localStorage.getItem("tnpscProgress") || "{}"
    );

    data.tests = (data.tests || 0) + 1;
    data.questions = (data.questions || 0) + total;
    data.correct = (data.correct || 0) + score;
    data.best = Math.max(data.best || 0, score);

    localStorage.setItem(
      "tnpscProgress",
      JSON.stringify(data)
    );
  } catch (e) {
    console.log("Progress could not be saved");
  }
}

function openTNPSCProgress() {
  const area = document.getElementById("content");

  let data = {};

  try {
    data = JSON.parse(
      localStorage.getItem("tnpscProgress") || "{}"
    );
  } catch (e) {}

  const tests = data.tests || 0;
  const questions = data.questions || 0;
  const correct = data.correct || 0;
  const best = data.best || 0;

  const accuracy = questions
    ? Math.round(correct / questions * 100)
    : 0;

  const lang =
    localStorage.getItem("tnpscLanguage") || "ta";

  area.innerHTML = `
    <div class="card">
      <h2>📊 ${lang === "ta"
        ? "எனது கற்றல் முன்னேற்றம்"
        : "My Learning Progress"}</h2>

      <div class="grid">
        <div class="item">
          <div class="emoji">📝</div>
          <h2>${tests}</h2>
          <p>${lang === "ta" ? "தேர்வுகள்" : "Tests Completed"}</p>
        </div>

        <div class="item">
          <div class="emoji">🏆</div>
          <h2>${best}</h2>
          <p>${lang === "ta" ? "அதிக மதிப்பெண்" : "Best Score"}</p>
        </div>

        <div class="item">
          <div class="emoji">📚</div>
          <h2>${questions}</h2>
          <p>${lang === "ta" ? "கேள்விகள்" : "Questions Attempted"}</p>
        </div>

        <div class="item">
          <div class="emoji">✅</div>
          <h2>${correct}</h2>
          <p>${lang === "ta" ? "சரியான விடைகள்" : "Correct Answers"}</p>
        </div>
      </div>

      <div style="background:#e5edf8;padding:16px;border-radius:12px;margin-top:15px">
        <h3>${lang === "ta" ? "துல்லிய விகிதம்" : "Accuracy"}</h3>
        <h1>${accuracy}%</h1>
        <div style="background:white;height:12px;border-radius:10px">
          <div style="width:${accuracy}%;height:12px;background:#269b61;border-radius:10px"></div>
        </div>
      </div>

    
<div class="card" style="border:1px solid #e3ad35;margin-top:15px">
  <h3>👑 ${lang === "ta"
    ? "மேம்பட்ட செயல்திறன் பகுப்பாய்வு"
    : "Advanced Performance Analysis"}</h3>

  <p>
    ${lang === "ta"
      ? "பாட வாரியான மதிப்பீடு, பலவீனமான தலைப்புகள் மற்றும் விரிவான தேர்வு வரலாறு."
      : "Subject-wise analysis, weak topics and detailed test history."}
  </p>

  <button class="primary"
    onclick="tnpscMembership.showPremiumMessage('detailed_analytics')">
    ${lang === "ta" ? "பிரீமியம் விவரங்கள்" : "Explore Premium"}
  </button>
</div>
<button
  style="width:100%;margin-top:10px"
  onclick="openTNPSCTestHistory()">
  📚 View Test History
</button>
<button
  style="width:100%;margin-top:10px"
  onclick="openTNPSCWeakTopicRevision()">
  🎯 Weak Topic Revision
</button>
  
<p style="margin-top:20px">
        ${tests >= 10 ? "🏅 " + (lang === "ta" ? "தேர்வு சாதனையாளர்!" : "Exam Champion!") : tests >= 1 ? "⭐ " + (lang === "ta" ? "நல்ல தொடக்கம்!" : "Good Start!") : (lang === "ta" ? "உங்கள் முதல் தேர்வைத் தொடங்குங்கள்!" : "Start your first test!")}
      </p>
    </div>
  `;

  area.scrollIntoView({behavior:"smooth"});
}

function openTNPSCTestHistory() {
  const area = document.getElementById("content");
  const lang = localStorage.getItem("tnpscLanguage") || "ta";
  const tamil = lang === "ta";

  if (!tnpscMembership.hasAccess("test_history")) {
    tnpscMembership.showPremiumMessage("test_history");
    return;
  }

  let history = [];

  try {
    history = JSON.parse(
      localStorage.getItem("tnpscTestHistory") || "[]"
    );
  } catch (error) {}

  area.innerHTML = `
    <div class="card">
      <h2>📚 ${tamil ? "தேர்வு வரலாறு" : "Test History"}</h2>
      ${history.length
        ? history.slice().reverse().map((test, index) => `
          <div class="card">
            <strong>${tamil ? "தேர்வு" : "Test"} ${history.length - index}</strong>
            <p>${new Date(test.date).toLocaleString(tamil ? "ta-IN" : "en-IN")}</p>
            <p>${tamil ? "வகை" : "Type"}: ${test.type}</p>
            <p>${tamil ? "மதிப்பெண்" : "Score"}: ${test.correct}/${test.total}</p>
            <h3>${test.percentage}%</h3>
          </div>
        `).join("")
        : `<p>${tamil ? "இன்னும் தேர்வுகள் முடிக்கப்படவில்லை." : "No completed tests yet."}</p>`
      }
      <button onclick="document.getElementById('content').innerHTML=''">
        ${tamil ? "முகப்புக்குத் திரும்பு" : "Back to Home"}
      </button>
    </div>
  `;

  area.scrollIntoView({ behavior: "smooth" });
}

function openTNPSCWeakTopicRevision() {
  const area = document.getElementById("content");
  const lang = localStorage.getItem("tnpscLanguage") || "ta";
  const tamil = lang === "ta";

  // Premium access check
  if (!tnpscMembership.hasAccess("weak_topic_revision")) {
    tnpscMembership.showPremiumMessage("weak_topic_revision");
    return;
  }

  let weakData = {};

  try {
    weakData = JSON.parse(
      localStorage.getItem("tnpscWeakTopics") || "{}"
    );
  } catch (error) {
    weakData = {};
  }

  const subjects = Object.entries(weakData)
    .filter(([subject, data]) => data.attempts > 0)
    .sort((a, b) => {
      const rateA = a[1].wrong / a[1].attempts;
      const rateB = b[1].wrong / b[1].attempts;

      return rateB - rateA || b[1].wrong - a[1].wrong;
    });

  area.innerHTML = `
    <div class="card">
      <h2>🎯 ${tamil ? "பலவீனமான பாடங்கள்" : "Weak Topic Revision"}</h2>
      <p>${tamil
        ? "உங்கள் தேர்வு முடிவுகளின் அடிப்படையில் கூடுதல் பயிற்சி தேவைப்படும் பாடங்கள்."
        : "Subjects that need more practice based on your test performance."}</p>
      ${subjects.length
        ? subjects.map(([subject, data]) => {
            const accuracy = Math.round(
              (data.correct / data.attempts) * 100
            );

            const wrongRate = 100 - accuracy;

            return `
              <div class="card">
                <h3>${subject}</h3>
                <p>${tamil ? "மொத்த கேள்விகள்" : "Total Attempts"}: ${data.attempts}</p>
                <p>${tamil ? "சரியான பதில்கள்" : "Correct"}: ${data.correct}</p>
                <p>${tamil ? "தவறான பதில்கள்" : "Incorrect"}: ${data.wrong}</p>
                <h3>${tamil ? "சரியான பதில் விகிதம்" : "Accuracy"}: ${accuracy}%</h3>
                <p>${tamil ? "கூடுதல் பயிற்சி தேவை" : "Needs more practice"}: ${wrongRate}%</p>

<h4>📌 ${tamil ? "தலைப்பு வாரியான செயல்திறன்" : "Topic-wise Performance"}</h4>

${Object.entries(data.topics || {})
  .sort((a, b) => {
    const rateA = a[1].attempts > 0
      ? a[1].wrong / a[1].attempts : 0;
    const rateB = b[1].attempts > 0
      ? b[1].wrong / b[1].attempts : 0;
    return rateB - rateA;
  })
  .map(([topic, stats]) => `
    <div style="padding:10px;margin-top:8px;background:#f3f5f9;border-radius:8px">
      <strong>${topic}</strong>
      <p style="color:${stats.attempts > 0 && stats.wrong / stats.attempts >= 0.5 ? '#d32f2f' : '#2e7d32'}">
        ${stats.attempts > 0 && stats.wrong / stats.attempts >= 0.5
          ? (tamil ? "🔴 அதிக பயிற்சி தேவை" : "🔴 Needs more revision")
          : (tamil ? "🟢 நன்றாக உள்ளது" : "🟢 Doing well")}
      </p>
      <p>${tamil ? "முயற்சிகள்" : "Attempts"}: ${stats.attempts}</p>
      <p>${tamil ? "தவறான பதில்கள்" : "Incorrect"}: ${stats.wrong}</p>
      <p>${tamil ? "சரியான பதில்கள்" : "Correct"}: ${stats.correct}</p>
    </div>
  `).join("")}

              </div>
            `;
          }).join("")
        : `<p>${tamil
            ? "தரவு இல்லை. முதலில் சில வினாடி வினாக்கள் அல்லது மாதிரி தேர்வுகளை முடிக்கவும்."
            : "No performance data yet. Complete some quizzes or mock tests first."}</p>`
      }

      <button onclick="openTNPSCProgress()">
        ${tamil ? "எனது முன்னேற்றத்திற்குத் திரும்பு" : "Back to My Progress"}
      </button>
    </div>
  `;

  area.scrollIntoView({ behavior: "smooth" });
}


