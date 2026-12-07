
const tnpscTextbookLibrary = {
  title: {
    en: "Tamil Nadu State Board Textbook Library",
    ta: "தமிழ்நாடு மாநிலப் பாடநூல் நூலகம்"
  },

  description: {
    en: "Official textbooks for Classes 6 to 12",
    ta: "6 முதல் 12 ஆம் வகுப்பு வரையிலான அதிகாரப்பூர்வ பாடநூல்கள்"
  },

  languages: [
    { id: "en", name: "English", tamil: "ஆங்கிலம்" },
    { id: "ta", name: "Tamil", tamil: "தமிழ்" }
  ],

  classes: [
    {
      id: 6,
      name: "Class 6",
      tamilName: "6 ஆம் வகுப்பு",
      subjects: [
        "Tamil", "English", "Mathematics",
        "Science", "Social Science"
      ],
      url: "https://textbookcorp.tn.gov.in/Std6.php"
    },
    {
      id: 7,
      name: "Class 7",
      tamilName: "7 ஆம் வகுப்பு",
      subjects: [
        "Tamil", "English", "Mathematics",
        "Science", "Social Science"
      ],
      url: "https://textbookcorp.tn.gov.in/Std7.php"
    },
    {
      id: 8,
      name: "Class 8",
      tamilName: "8 ஆம் வகுப்பு",
      subjects: [
        "Tamil", "English", "Mathematics",
        "Science", "Social Science"
      ],
      url: "https://textbookcorp.tn.gov.in/Std8.php"
    },
    {
      id: 9,
      name: "Class 9",
      tamilName: "9 ஆம் வகுப்பு",
      subjects: [
        "Tamil", "English", "Mathematics",
        "Science", "Social Science"
      ],
      url: "https://textbookcorp.tn.gov.in/Std9.php"
    },
    {
      id: 10,
      name: "Class 10",
      tamilName: "10 ஆம் வகுப்பு",
      subjects: [
        "Tamil", "English", "Mathematics",
        "Science", "Social Science"
      ],
      url: "https://textbookcorp.tn.gov.in/Std10.php"
    },
    {
      id: 11,
      name: "Class 11",
      tamilName: "11 ஆம் வகுப்பு",
      subjects: [
        "Tamil", "English", "Mathematics",
        "Physics", "Chemistry", "Biology",
        "Computer Science", "Commerce",
        "Accountancy", "Economics",
        "History", "Geography",
        "Political Science",
        "Vocational Subjects"
      ],
      url: "https://textbookcorp.tn.gov.in/Std11.php"
    },
    {
      id: 12,
      name: "Class 12",
      tamilName: "12 ஆம் வகுப்பு",
      subjects: [
        "Tamil", "English", "Mathematics",
        "Physics", "Chemistry", "Biology",
        "Computer Science", "Commerce",
        "Accountancy", "Economics",
        "History", "Geography",
        "Political Science",
        "Vocational Subjects"
      ],
      url: "https://textbookcorp.tn.gov.in/Std12.php"
    }
  ],

  source: {
    name: "Tamil Nadu Text Book and Educational Services Corporation",
    url: "https://textbookcorp.tn.gov.in/textbook1.php",
    note: "Official textbook catalogue. Subject and medium availability must be checked on each class page."
  }
};

function openTNPSCTextbookLibrary() {
  const area = document.getElementById("content");
  const lang = localStorage.getItem("tnpscLanguage") || "ta";
  const tamil = lang === "ta";

  if (!area) return;

  area.innerHTML = `
    <div class="card">
      <button onclick="document.getElementById('content').innerHTML=''">
        ← ${tamil ? "முகப்புக்குத் திரும்பு" : "Back to Home"}
      </button>

      <h2>📚 ${tamil
        ? "தமிழ்நாடு மாநிலப் பாடநூல் நூலகம்"
        : "Tamil Nadu State Board Textbook Library"}</h2>

      <p>${tamil
        ? "6 முதல் 12 ஆம் வகுப்பு வரை"
        : "Classes 6 to 12"}</p>

      ${tnpscTextbookLibrary.classes.map(cls => `
        <div class="card">
          <h3>${tamil ? cls.tamilName : cls.name}</h3>
          <p>${tamil ? "பாடங்கள்" : "Subjects"}:
            ${cls.subjects.join(", ")}
          </p>
          <a href="${cls.url}" target="_blank" rel="noopener">
            <button>
              ${tamil ? "பாடநூல்களைப் பார்க்க" : "View Textbooks"}
            </button>
          </a>
        </div>
      `).join("")}
    </div>
  `;

  area.scrollIntoView({ behavior: "smooth" });
}
