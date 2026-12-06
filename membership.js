
/* TNPSC Learning App - Membership System
   Freemium Version 1.0
   Free + Premium subscription structure
*/

(function () {
  "use strict";

  const MEMBERSHIP_CONFIG = {
    monthlyPrice: 99,
    yearlyPrice: 799,
    currency: "INR"
  };

  const FREE_FEATURES = [
    "lessons",
    "daily_quiz",
    "weekly_mock",
    "basic_progress",
    "basic_current_affairs",
    "offline_lessons"
  ];

  const PREMIUM_FEATURES = [
    "daily_challenge",
    "unlimited_mock",
    "full_question_bank",
    "advanced_tests",
    "detailed_analytics",
    "test_history",
    "weak_topic_revision",
    "full_current_affairs_practice"
  ];

  // New users start with Free membership.
  // Premium access will be supplied by secure
  // server-side subscription verification later.

  let membership = {
    plan: "free",
    status: "active",
    verified: false
  };

  function getMembership() {
    return { ...membership };
  }

  function isPremium() {
    return membership.plan === "premium" &&
           membership.status === "active" &&
           membership.verified === true;
  }

  function hasAccess(feature) {
    if (FREE_FEATURES.includes(feature)) {
      return true;
    }

    if (PREMIUM_FEATURES.includes(feature)) {
      return isPremium();
    }

    return false;
  }

  function showPremiumMessage(feature) {
    const area = document.getElementById("content");

    if (!area) return;

    const lang =
      localStorage.getItem("tnpscLanguage") || "ta";

    area.innerHTML = `
      <div class="card" style="text-align:center">
        <div style="font-size:48px">👑</div>

        <h2>
          ${lang === "ta"
            ? "பிரீமியம் அம்சம்"
            : "Premium Feature"}
        </h2>

        <p>
          ${lang === "ta"
            ? "இந்த அம்சத்தைப் பயன்படுத்த பிரீமியம் சந்தா தேவை."
            : "A Premium subscription is required to use this feature."}
        </p>

        <h3>₹${MEMBERSHIP_CONFIG.monthlyPrice} / month</h3>
        <h3>₹${MEMBERSHIP_CONFIG.yearlyPrice} / year</h3>

        <p style="color:#66768a">
          ${lang === "ta"
            ? "பிரீமியம் சந்தா விரைவில் அறிமுகப்படுத்தப்படும்."
            : "Premium subscriptions will be available soon."}
        </p>

        <button onclick="document.getElementById('content').innerHTML=''">
          ${lang === "ta" ? "முகப்புக்குத் திரும்பு" : "Back to Home"}
        </button>
      </div>
    `;

    area.scrollIntoView({ behavior: "smooth" });
  }

  window.tnpscMembership = {
    config: MEMBERSHIP_CONFIG,
    freeFeatures: FREE_FEATURES,
    premiumFeatures: PREMIUM_FEATURES,
    getMembership,
    isPremium,
    hasAccess,
    showPremiumMessage
  };

})();

window.openTNPSCMembership = function () {
  const language =
    localStorage.getItem("tnpscLanguage") || "ta";

  const tamil = language === "ta";

  document.getElementById("content").innerHTML = `
    <div class="card">
      <h2>👑 ${tamil ? "உறுப்பினர் திட்டங்கள்" : "Membership Plans"}</h2>
      <h3>🆓 ${tamil ? "இலவச திட்டம்" : "Free Plan"}</h3>
      <ul>
        <li>Lessons in Tamil and English</li>
        <li>Daily Quiz</li>
        <li>Basic Progress Tracking</li>
        <li>Basic Current Affairs</li>
        <li>Offline Lessons</li>
      </ul>
      <p><strong>${tamil ? "விலை: இலவசம்" : "Price: Free"}</strong></p>
    </div>

    <div class="card">
      <h3>💎 ${tamil ? "பிரீமியம் திட்டம்" : "Premium Plan"}</h3>
      <ul>
        <li>Daily Challenge</li>
        <li>Unlimited Mock Tests</li>
        <li>Full Question Bank</li>
        <li>Advanced Performance Analysis</li>
        <li>Weak Topic Revision</li>
        <li>Full Current Affairs Practice</li>
      </ul>
      <h3>₹99 / Month</h3>
      <h3>₹799 / Year</h3>
      <p style="color:#c07800">
        ${tamil
          ? "பிரீமியம் சந்தா விரைவில் அறிமுகப்படுத்தப்படும்."
          : "Premium subscriptions coming soon."}
      </p>
    </div>

    <button onclick="document.getElementById('content').innerHTML=''">
      ${tamil ? "முகப்புக்குத் திரும்பு" : "Back to Home"}
    </button>
  `;

  document.getElementById("content").scrollIntoView({
    behavior: "smooth"
  });
};

