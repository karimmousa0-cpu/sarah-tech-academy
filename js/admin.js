 import { auth, db, createEmployeeAuthAccount, writeAuditLog } from "./firebase-config.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  setDoc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { applyLanguage, applyTheme, getLang, getTheme, t } from "./i18n.js";
import { CONCEPT_QUESTIONS } from "./questions-bank.js";

const DEFAULT_CRITERIA = [
  { ar: "1. الانضباط (حضور وانصراف)", en: "1. Punctuality & Attendance", order: 1 },
  { ar: "2. القدرة على التعلم والتطور", en: "2. Learning & Development", order: 2 },
  { ar: "3. القدرة على التواصل", en: "3. Communication Skills", order: 3 },
  { ar: "4. الانصياع للأوامر وتنفيذها", en: "4. Compliance & Execution", order: 4 },
  { ar: "5. تقبل النقد", en: "5. Receptiveness to Feedback", order: 5 },
  { ar: "6. القدرة على التغير", en: "6. Adaptability", order: 6 },
  { ar: "7. القدرة على التغيير والقيادة", en: "7. Change & Leadership", order: 7 }
];

const ADMIN_TR = {
  ar: {
    kpiEmp: "إجمالي المحاسبين", kpiQuiz: "متوسط الاختبارات (50%)", kpiBeh: "متوسط الأداء (50%)", kpiImprove: "نسبة التحسن الأسبوعي",
    chartHeading: "مقارنة النسب الأسبوعية والاستجابة للتحسن", recentExamsHeading: "نتائج الاختبارات المحاسبية ومراجعة أخطاء المحاسبين",
    colEmp: "المحاسب", colWeek: "الأسبوع", colLevel: "المستوى", colScore: "الدرجة", colTime: "الوقت", colAction: "تفاصيل الأخطاء",
    lblFullName: "الاسم بالكامل", colStatus: "الحالة", colManage: "التحكم", btnBulkReset: "تصفير بيانات جميع المحاسبين",
    lblCritAr: "اسم المعيار (بالعربية)", lblCritEn: "اسم المعيار (بالإنجليزية)",
    activeCritList: "قائمة المعايير الحالية", colWeightNow: "الوزن الحالي", importTitle: "استيراد أسئلة من ملف Excel / CSV",
    addManualQ: "إضافة سؤال يدوي (ثنائي اللغة)", colCat: "التخصص المحاسبي", btnSaveQ: "حفظ السؤال في البنك", customQTitle: "الأسئلة المضافة والمستوردة",
    colQText: "السؤال", reportSub: "50% متوسط الاختبارات + 50% متوسط الأداء", lblShowLb: "إظهار الترتيب للمحاسبين",
    btnPublishLb: "اعتماد نتيجة الشهر", btnExportCsv: "تصدير Excel", colQuiz50: "الاختبارات (50%)", colBeh50: "الأداء (50%)", colFinal100: "النتيجة النهائية",
    colLogTime: "الوقت", colLogRole: "الدور", colLogAction: "الحركة", colLogDetails: "التفاصيل", btnClose: "إغلاق", btnSaveChanges: "حفظ التعديلات",
    resetTitle: "تصفير / مسح بيانات التقييم", lblResetMonth: "الشهر", lblResetScope: "نطاق الأسابيع", optAllWeeks: "جميع الأسابيع (مسح كامل)",
    lblResetType: "نوع البيانات المراد مسحها", optBoth: "الاختبار المحاسبي + تقييم الأداء معاً", optExamOnly: "الاختبار المحاسبي فقط", optEvalOnly: "تقييم الأداء فقط",
    resetWarn: "تنبيه: سيتم حذف البيانات المحددة نهائياً ولا يمكن التراجع بعد التأكيد.", btnConfirmReset: "تأكيد المسح النهائي"
  },
  en: {
    kpiEmp: "Total Accountants", kpiQuiz: "Quiz Avg (50%)", kpiBeh: "Performance Avg (50%)", kpiImprove: "Weekly Improvement",
    chartHeading: "Weekly Trends & Improvement Analysis", recentExamsHeading: "Accounting Exam Results & Mistake Reviews",
    colEmp: "Accountant", colWeek: "Week", colLevel: "Level", colScore: "Score", colTime: "Duration", colAction: "Mistakes",
    lblFullName: "Full Name", colStatus: "Status", colManage: "Actions", btnBulkReset: "Reset All Accountants Data",
    lblCritAr: "Criterion (Arabic)", lblCritEn: "Criterion (English)",
    activeCritList: "Active Criteria List", colWeightNow: "Current Weight", importTitle: "Import Questions from Excel / CSV",
    addManualQ: "Add Bilingual Question Manually", colCat: "Category", btnSaveQ: "Save Question", customQTitle: "Custom & Imported Questions",
    colQText: "Question", reportSub: "50% Quizzes Avg + 50% Performance Avg", lblShowLb: "Show Ranking to Employees",
    btnPublishLb: "Publish Monthly Result", btnExportCsv: "Export CSV", colQuiz50: "Quizzes (50%)", colBeh50: "Performance (50%)", colFinal100: "Final Score",
    colLogTime: "Timestamp", colLogRole: "Role", colLogAction: "Action", colLogDetails: "Details", btnClose: "Close", btnSaveChanges: "Save Changes",
    resetTitle: "Reset / Clear Evaluation Data", lblResetMonth: "Month", lblResetScope: "Week Scope", optAllWeeks: "All Weeks (Complete Clear)",
    lblResetType: "Data Type to Clear", optBoth: "Both Accounting Quiz + Performance", optExamOnly: "Accounting Quiz Only", optEvalOnly: "Performance Evaluation Only",
    resetWarn: "Warning: Selected data will be permanently deleted and cannot be undone.", btnConfirmReset: "Confirm Permanent Delete"
  }
};

let adminProfile = null;
let employees = [];
let criteriaList = [];
let allExams = [];
let allEvals = [];
let customPackQuestions = [];
let allLogs = [];
let matrixRatings = {};
let teamChart = null;

function getCurrentMonthKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function formatMonthLabel(monthKey) {
  const [y, m] = monthKey.split("-").map(Number);
  const dt = new Date(y, m - 1, 1);
  return new Intl.DateTimeFormat(getLang() === "ar" ? "ar-EG" : "en-US", {
    month: "long",
    year: "numeric"
  }).format(dt);
}

function getAvailableMonths() {
  const set = new Set();
  const now = new Date();
  // إضافة الأشهر من قبل شهرين إلى 12 شهراً قادماً
  for (let offset = -2; offset <= 12; offset++) {
    const d = new Date(now.getFullYear(), now.getMonth() + offset, 1);
    set.add(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`);
  }
  allExams.forEach(e => e.monthKey && set.add(e.monthKey));
  allEvals.forEach(e => e.monthKey && set.add(e.monthKey));
  return Array.from(set).sort();
}

function populateMonthSelects() {
  const months = getAvailableMonths();
  const curr = getCurrentMonthKey();
  const isAr = getLang() === "ar";

  const evalMonthSel = document.getElementById("evalMonthSelect");
  const prevEvalM = evalMonthSel.value || curr;
  evalMonthSel.innerHTML = months.map(m => `<option value="${m}">${formatMonthLabel(m)}</option>`).join("");
  evalMonthSel.value = months.includes(prevEvalM) ? prevEvalM : curr;

  const repMonthSel = document.getElementById("reportMonthSelect");
  const prevRepM = repMonthSel.value || curr;
  repMonthSel.innerHTML = months.map(m => `<option value="${m}">${formatMonthLabel(m)}</option>`).join("");
  repMonthSel.value = months.includes(prevRepM) ? prevRepM : curr;

  const rstMonthSel = document.getElementById("resetMonthSelect");
  const prevRstM = rstMonthSel.value || curr;
  rstMonthSel.innerHTML = `<option value="ALL_MONTHS">${isAr ? "جميع الشهور" : "All Months"}</option>` +
    months.map(m => `<option value="${m}">${formatMonthLabel(m)}</option>`).join("");
  rstMonthSel.value = prevRstM === "ALL_MONTHS" || months.includes(prevRstM) ? prevRstM : curr;
}

function applyAdminTranslations() {
  const lang = getLang();
  document.querySelectorAll("[data-tr]").forEach(el => {
    const k = el.getAttribute("data-tr");
    if (ADMIN_TR[lang][k]) el.textContent = ADMIN_TR[lang][k];
  });
}

applyLanguage(getLang());
applyAdminTranslations();

document.getElementById("themeToggleBtn").addEventListener("click", () => {
  applyTheme(getTheme() === "light" ? "dark" : "light");
  renderDashboard();
});

document.getElementById("langToggleBtn").addEventListener("click", () => {
  applyLanguage(getLang() === "ar" ? "en" : "ar");
  applyAdminTranslations();
  renderAllViews();
});

document.querySelectorAll(".nav-btn[data-tab]").forEach(btn => {
  btn.addEventListener("click", () => {
    const tab = btn.getAttribute("data-tab");
    document.querySelectorAll(".nav-btn[data-tab]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    ["dashboard", "behavior", "employees", "criteria", "questions", "report", "logs"].forEach(id => {
      document.getElementById("tab-" + id).classList.toggle("hidden", id !== tab);
    });
    const mapKey = {
      dashboard: "navDashboard", behavior: "navBehaviorEval", employees: "navEmployees",
      criteria: "navCriteria", questions: "navQuestions", report: "navMonthlyReport", logs: "navLogs"
    };
    document.getElementById("pageHeaderTitle").textContent = t(mapKey[tab]);
    if (tab === "logs") loadLogs();
  });
});

document.getElementById("logoutBtn").addEventListener("click", async () => {
  if (auth.currentUser && adminProfile) {
    await writeAuditLog({
      uid: auth.currentUser.uid, username: adminProfile.username,
      role: "admin", action: "LOGOUT", details: "Admin signed out"
    });
  }
  await signOut(auth);
  window.location.href = "index.html";
});

onAuthStateChanged(auth, async (user) => {
  if (!user) return (window.location.href = "index.html");
  const snap = await getDoc(doc(db, "users", user.uid));
  if (!snap.exists() || snap.data().role !== "admin") {
    window.location.href = snap.exists() ? "employee.html" : "index.html";
    return;
  }
  adminProfile = snap.data();
  document.getElementById("adminNameDisplay").textContent = adminProfile.name || "Admin";
  await loadAllAdminData();
});

async function loadAllAdminData() {
  const uSnap = await getDocs(collection(db, "users"));
  employees = uSnap.docs.map(d => ({ uid: d.id, ...d.data() })).filter(u => u.role !== "admin");

  const cSnap = await getDocs(collection(db, "criteria"));
  if (cSnap.empty) {
    for (const c of DEFAULT_CRITERIA) {
      await addDoc(collection(db, "criteria"), c);
    }
    const cSnap2 = await getDocs(collection(db, "criteria"));
    criteriaList = cSnap2.docs.map(d => ({ id: d.id, ...d.data() }));
  } else {
    criteriaList = cSnap.docs.map(d => ({ id: d.id, ...d.data() }));
  }
  criteriaList.sort((a, b) => (a.order || 99) - (b.order || 99));

  const exSnap = await getDocs(collection(db, "exams"));
  allExams = exSnap.docs.map(d => ({ id: d.id, ...d.data() }));

  const evSnap = await getDocs(collection(db, "evaluations"));
  allEvals = evSnap.docs.map(d => ({ id: d.id, ...d.data() }));

  const packSnap = await getDoc(doc(db, "question_packs", "custom_pack_1"));
  customPackQuestions = packSnap.exists() && Array.isArray(packSnap.data().items) ? packSnap.data().items : [];

  const setSnap = await getDoc(doc(db, "settings", "general"));
  document.getElementById("showLeaderboardToggle").checked = setSnap.exists() && setSnap.data().showLeaderboard === true;

  renderAllViews();
}

function renderAllViews() {
  populateEmployeeSelects();
  populateMonthSelects();
  renderDashboard();
  loadSelectedBehaviorEval();
  renderEmployeesTable();
  renderCriteriaTable();
  renderQuestionsTab();
  renderMonthlyReport();
}

function populateEmployeeSelects() {
  const isAr = getLang() === "ar";
  const filterSel = document.getElementById("dashEmpFilter");
  const prevFilter = filterSel.value;
  filterSel.innerHTML = `<option value="ALL">${isAr ? "كل المحاسبين (متوسط الفريق)" : "All Accountants (Team Avg)"}</option>`;
  employees.forEach(e => {
    filterSel.innerHTML += `<option value="${e.uid}">${e.name} (${t(e.level || "beginner")})</option>`;
  });
  if (prevFilter) filterSel.value = prevFilter;

  const evalSel = document.getElementById("evalEmpSelect");
  const prevEval = evalSel.value;
  evalSel.innerHTML = "";
  employees.forEach(e => {
    evalSel.innerHTML += `<option value="${e.uid}">${e.name}</option>`;
  });
  if (prevEval && employees.some(e => e.uid === prevEval)) evalSel.value = prevEval;
}

document.getElementById("dashEmpFilter").addEventListener("change", renderDashboard);

function renderDashboard() {
  const lang = getLang();
  const isAr = lang === "ar";
  const monthKey = getCurrentMonthKey();
  const filterUid = document.getElementById("dashEmpFilter").value || "ALL";

  const mExams = allExams.filter(e => e.monthKey === monthKey && e.status === "completed" && (filterUid === "ALL" || e.uid === filterUid));
  const mEvals = allEvals.filter(e => e.monthKey === monthKey && (filterUid === "ALL" || e.uid === filterUid));

  document.getElementById("kpiEmpCount").textContent = employees.length;

  const avgQ = mExams.length ? mExams.reduce((s, e) => s + Number(e.score), 0) / mExams.length : null;
  const avgB = mEvals.length ? mEvals.reduce((s, e) => s + Number(e.totalScore), 0) / mEvals.length : null;

  document.getElementById("kpiTeamQuiz").textContent = avgQ !== null ? `${avgQ.toFixed(1)}%` : "--";
  document.getElementById("kpiTeamBeh").textContent = avgB !== null ? `${avgB.toFixed(1)}%` : "--";

  const quizWeekly = [1, 2, 3, 4].map(w => {
    const arr = mExams.filter(e => e.week === w);
    return arr.length ? Number((arr.reduce((s, x) => s + Number(x.score), 0) / arr.length).toFixed(1)) : null;
  });
  const behWeekly = [1, 2, 3, 4].map(w => {
    const arr = mEvals.filter(e => e.week === w);
    return arr.length ? Number((arr.reduce((s, x) => s + Number(x.totalScore), 0) / arr.length).toFixed(1)) : null;
  });

  const combinedWeekly = [0, 1, 2, 3].map(i => {
    if (quizWeekly[i] !== null && behWeekly[i] !== null) return (quizWeekly[i] + behWeekly[i]) / 2;
    return quizWeekly[i] ?? behWeekly[i] ?? null;
  }).filter(v => v !== null);

  if (combinedWeekly.length >= 2) {
    const diff = combinedWeekly[combinedWeekly.length - 1] - combinedWeekly[combinedWeekly.length - 2];
    document.getElementById("kpiTeamImprove").textContent = `${diff >= 0 ? "+" : ""}${diff.toFixed(1)}% ${diff >= 0 ? "↑" : "↓"}`;
  } else {
    document.getElementById("kpiTeamImprove").textContent = "--";
  }

  const ctx = document.getElementById("teamWeeklyChart").getContext("2d");
  if (teamChart) teamChart.destroy();
  const textColor = getComputedStyle(document.documentElement).getPropertyValue("--text-main").trim();
  teamChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: [t("week1"), t("week2"), t("week3"), t("week4")],
      datasets: [
        { label: isAr ? "متوسط الاختبارات" : "Quizzes Avg", data: quizWeekly, backgroundColor: "#2457cf", borderRadius: 6 },
        { label: isAr ? "متوسط الأداء" : "Performance Avg", data: behWeekly, backgroundColor: "#5ce1ca", borderRadius: 6 }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      scales: { y: { min: 0, max: 100, ticks: { color: textColor } }, x: { ticks: { color: textColor } } },
      plugins: { legend: { labels: { color: textColor } } }
    }
  });

  const body = document.getElementById("examResultsBody");
  body.innerHTML = "";
  const sortedExams = [...mExams].sort((a, b) => (b.completedAtMs || 0) - (a.completedAtMs || 0));
  sortedExams.forEach(ex => {
    const mins = Math.floor((ex.timeSpentSec || 0) / 60);
    const secs = (ex.timeSpentSec || 0) % 60;
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${ex.name || ex.username}</strong></td>
      <td>${t("week" + ex.week)}</td>
      <td><span class="badge">${t(ex.level || "beginner")}</span></td>
      <td><strong>${ex.score} / 100</strong></td>
      <td>${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}</td>
      <td><button class="btn btn-sm">${isAr ? "عرض الأخطاء" : "View Mistakes"}</button></td>
    `;
    tr.querySelector("button").addEventListener("click", () => openMistakesModal(ex));
    body.appendChild(tr);
  });
}

function openMistakesModal(ex) {
  const lang = getLang();
  const isAr = lang === "ar";
  document.getElementById("mistakesModalTitle").textContent = `${ex.name || ex.username} — ${t("week" + ex.week)} (${ex.score}/100)`;
  const box = document.getElementById("mistakesModalBody");
  box.innerHTML = "";

  const wrongs = [];
  (ex.questions || []).forEach((q, idx) => {
    const ans = (ex.answers || []).find(a => a.qIndex === idx);
    if (!ans || !ans.isCorrect) wrongs.push({ q, idx, ans });
  });

  if (wrongs.length === 0) {
    box.innerHTML = `<div class="alert-msg alert-success">${t("noMistakes")}</div>`;
  } else {
    wrongs.forEach(({ q, idx, ans }) => {
      const loc = q[lang] || q.ar;
      const picked = ans ? loc.options[ans.selectedIndex] : t("unanswered");
      const right = loc.options[q.correctIndex];
      box.innerHTML += `
        <div class="card" style="background:var(--bg-elevated); box-shadow:none; margin-bottom:10px; padding:14px;">
          <div style="font-weight:800; margin-bottom:6px;">#${idx + 1}: ${loc.q}</div>
          <div style="color:var(--danger); font-size:0.86rem;">✖ ${isAr ? "إجابة الموظف" : "Picked"}: ${picked}</div>
          <div style="color:var(--success); font-size:0.86rem; font-weight:700;">✔ ${t("correctAns")}: ${right}</div>
        </div>
      `;
    });
  }
  document.getElementById("mistakesModal").classList.remove("hidden");
}
document.getElementById("closeMistakesModal").addEventListener("click", () => {
  document.getElementById("mistakesModal").classList.add("hidden");
});

// ================= TAB 2: PERFORMANCE MATRIX (WITH MONTH) =================
document.getElementById("evalEmpSelect").addEventListener("change", loadSelectedBehaviorEval);
document.getElementById("evalMonthSelect").addEventListener("change", loadSelectedBehaviorEval);
document.getElementById("evalWeekSelect").addEventListener("change", loadSelectedBehaviorEval);

function loadSelectedBehaviorEval() {
  const uid = document.getElementById("evalEmpSelect").value;
  const monthKey = document.getElementById("evalMonthSelect").value || getCurrentMonthKey();
  const week = Number(document.getElementById("evalWeekSelect").value);
  const existing = allEvals.find(e => e.uid === uid && e.monthKey === monthKey && e.week === week);

  matrixRatings = {};
  criteriaList.forEach(c => {
    matrixRatings[c.id] = existing && existing.ratings && existing.ratings[c.id] !== undefined ? existing.ratings[c.id] : 5;
  });
  document.getElementById("evalFeedbackInput").value = existing ? (existing.feedback || "") : "";
  document.getElementById("evalSaveMsg").classList.add("hidden");
  renderMatrix();
}

function renderMatrix() {
  const lang = getLang();
  const activeCount = criteriaList.filter(c => matrixRatings[c.id] !== "NA").length;
  const weight = activeCount > 0 ? 100 / activeCount : 0;
  let total = 0;

  const container = document.getElementById("matrixContainer");
  container.innerHTML = "";
  criteriaList.forEach(c => {
    const val = matrixRatings[c.id];
    if (val !== "NA") total += (Number(val) / 5) * weight;
    const row = document.createElement("div");
    row.className = "crit-row";

    const label = lang === "ar" ? c.ar : c.en;
    const wTxt = val === "NA" ? "0.00" : weight.toFixed(2);
    row.innerHTML = `
      <div>
        <div style="font-weight:700; font-size:0.93rem;">${label}</div>
        <div style="font-size:0.78rem; color:var(--mint-text); font-weight:700;">${t("activeWeight")} ${wTxt}</div>
      </div>
      <div class="cells"></div>
    `;
    const cellsDiv = row.querySelector(".cells");
    [1, 2, 3, 4, 5].forEach(num => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `cell-btn ${val === num ? "active" : ""}`;
      b.textContent = num;
      b.onclick = () => { matrixRatings[c.id] = num; renderMatrix(); };
      cellsDiv.appendChild(b);
    });
    const naBtn = document.createElement("button");
    naBtn.type = "button";
    naBtn.className = `cell-btn na ${val === "NA" ? "active" : ""}`;
    naBtn.textContent = t("naOption");
    naBtn.onclick = () => { matrixRatings[c.id] = "NA"; renderMatrix(); };
    cellsDiv.appendChild(naBtn);

    container.appendChild(row);
  });

  document.getElementById("liveBehScore").textContent = total.toFixed(2);
  return { total, activeCount };
}

document.getElementById("saveEvalBtn").addEventListener("click", async () => {
  const uid = document.getElementById("evalEmpSelect").value;
  if (!uid) return;
  const monthKey = document.getElementById("evalMonthSelect").value || getCurrentMonthKey();
  const week = Number(document.getElementById("evalWeekSelect").value);
  const { total, activeCount } = renderMatrix();
  const msg = document.getElementById("evalSaveMsg");
  const isAr = getLang() === "ar";

  if (activeCount === 0) {
    msg.className = "alert-msg alert-error";
    msg.textContent = isAr ? "يجب تقييم معيار واحد على الأقل!" : "At least one criterion must be evaluated!";
    msg.classList.remove("hidden");
    return;
  }

  const evalId = `${uid}_${monthKey}_w${week}`;
  const emp = employees.find(e => e.uid === uid);
  const payload = {
    uid, username: emp?.username || "", name: emp?.name || "",
    monthKey, week, ratings: matrixRatings,
    totalScore: Number(total.toFixed(2)),
    feedback: document.getElementById("evalFeedbackInput").value.trim(),
    updatedAtMs: Date.now()
  };

  await setDoc(doc(db, "evaluations", evalId), payload);
  const idx = allEvals.findIndex(e => e.id === evalId || (e.uid === uid && e.monthKey === monthKey && e.week === week));
  if (idx >= 0) allEvals[idx] = { id: evalId, ...payload };
  else allEvals.push({ id: evalId, ...payload });

  await writeAuditLog({
    uid: auth.currentUser.uid, username: adminProfile.username, role: "admin",
    action: "EVAL_SAVE", details: `Saved performance eval for ${emp?.username} (${monthKey} W${week}): ${payload.totalScore}/100`
  });

  msg.className = "alert-msg alert-success";
  msg.textContent = isAr ? `تم حفظ تقييم (${formatMonthLabel(monthKey)} - ${t("week" + week)}) بنجاح ✔` : `Saved (${formatMonthLabel(monthKey)} - ${t("week" + week)}) ✔`;
  msg.classList.remove("hidden");
  renderDashboard();
  renderMonthlyReport();
});

// ================= TAB 3: EMPLOYEES & RESET DATA =================
document.getElementById("addEmpForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const msg = document.getElementById("empMsg");
  const name = document.getElementById("newEmpName").value.trim();
  const username = document.getElementById("newEmpUsername").value.trim().toLowerCase();
  const password = document.getElementById("newEmpPassword").value;
  const level = document.getElementById("newEmpLevel").value;
  const isAr = getLang() === "ar";

  try {
    const { uid } = await createEmployeeAuthAccount(username, password);
    const userDoc = { name, username, role: "employee", level, active: true, createdAtMs: Date.now() };
    await setDoc(doc(db, "users", uid), userDoc);
    employees.push({ uid, ...userDoc });

    await writeAuditLog({
      uid: auth.currentUser.uid, username: adminProfile.username, role: "admin",
      action: "USER_CREATE", details: `Created accountant ${username} (${level})`
    });

    e.target.reset();
    msg.className = "alert-msg alert-success";
    msg.textContent = isAr ? "تم إنشاء حساب المحاسب بنجاح ✔" : "Accountant account created ✔";
    msg.classList.remove("hidden");
    renderAllViews();
  } catch (err) {
    msg.className = "alert-msg alert-error";
    msg.textContent = err.message;
    msg.classList.remove("hidden");
  }
});

function openResetModal(targetUid, displayName) {
  const isAr = getLang() === "ar";
  document.getElementById("resetTargetUid").value = targetUid;
  document.getElementById("resetModalTitle").textContent = targetUid === "ALL"
    ? (isAr ? "تصفير بيانات جميع المحاسبين" : "Reset Data for All Accountants")
    : (isAr ? `تصفير بيانات: ${displayName}` : `Reset Data: ${displayName}`);
  document.getElementById("resetMonthSelect").value = getCurrentMonthKey();
  document.getElementById("resetScopeSelect").value = "ALL";
  document.getElementById("resetTypeSelect").value = "both";
  document.getElementById("resetDataModal").classList.remove("hidden");
}

document.getElementById("bulkResetBtn").addEventListener("click", () => {
  openResetModal("ALL", "");
});

document.getElementById("closeResetModal").addEventListener("click", () => {
  document.getElementById("resetDataModal").classList.add("hidden");
});

document.getElementById("confirmResetBtn").addEventListener("click", async () => {
  const targetUid = document.getElementById("resetTargetUid").value;
  const monthVal = document.getElementById("resetMonthSelect").value;
  const scopeVal = document.getElementById("resetScopeSelect").value;
  const typeVal = document.getElementById("resetTypeSelect").value;
  const isAr = getLang() === "ar";

  const btn = document.getElementById("confirmResetBtn");
  btn.disabled = true;

  try {
    let deletedExams = 0;
    let deletedEvals = 0;

    if (typeVal === "both" || typeVal === "exam") {
      const toDeleteExams = allExams.filter(ex =>
        (targetUid === "ALL" || ex.uid === targetUid) &&
        (monthVal === "ALL_MONTHS" || ex.monthKey === monthVal) &&
        (scopeVal === "ALL" || Number(ex.week) === Number(scopeVal))
      );
      for (const ex of toDeleteExams) {
        await deleteDoc(doc(db, "exams", ex.id));
        deletedExams++;
      }
      const deletedIds = new Set(toDeleteExams.map(x => x.id));
      allExams = allExams.filter(ex => !deletedIds.has(ex.id));
    }

    if (typeVal === "both" || typeVal === "eval") {
      const toDeleteEvals = allEvals.filter(ev =>
        (targetUid === "ALL" || ev.uid === targetUid) &&
        (monthVal === "ALL_MONTHS" || ev.monthKey === monthVal) &&
        (scopeVal === "ALL" || Number(ev.week) === Number(scopeVal))
      );
      for (const ev of toDeleteEvals) {
        await deleteDoc(doc(db, "evaluations", ev.id));
        deletedEvals++;
      }
      const deletedIds = new Set(toDeleteEvals.map(x => x.id));
      allEvals = allEvals.filter(ev => !deletedIds.has(ev.id));
    }

    const empName = targetUid === "ALL" ? "ALL" : (employees.find(e => e.uid === targetUid)?.username || targetUid);
    await writeAuditLog({
      uid: auth.currentUser.uid, username: adminProfile.username, role: "admin",
      action: "DATA_RESET",
      details: `Target=${empName} | Month=${monthVal} | Week=${scopeVal} | Type=${typeVal} | Deleted ${deletedExams} exams, ${deletedEvals} evals`
    });

    document.getElementById("resetDataModal").classList.add("hidden");
    renderAllViews();
    alert(isAr
      ? `تم المسح بنجاح ✔ (حُذف ${deletedExams} اختبار و ${deletedEvals} تقييم أداء)`
      : `Reset complete ✔ (Deleted ${deletedExams} exams & ${deletedEvals} evaluations)`);
  } catch (err) {
    alert("Error: " + err.message);
  } finally {
    btn.disabled = false;
  }
});

function renderEmployeesTable() {
  const isAr = getLang() === "ar";
  const body = document.getElementById("employeesTableBody");
  body.innerHTML = "";
  employees.forEach(emp => {
    const tr = document.createElement("tr");
    const statusBadge = emp.active !== false
      ? `<span class="badge badge-ok">${isAr ? "نشط" : "Active"}</span>`
      : `<span class="badge badge-bad">${isAr ? "موقوف" : "Disabled"}</span>`;

    tr.innerHTML = `
      <td><strong>${emp.name}</strong></td>
      <td>${emp.username}</td>
      <td><span class="badge">${t(emp.level || "beginner")}</span></td>
      <td>${statusBadge}</td>
      <td class="flex gap-2" style="flex-wrap:wrap;">
        <button class="btn btn-sm edit-btn">${isAr ? "تعديل" : "Edit"}</button>
        <button class="btn btn-sm btn-success unlock-btn">${isAr ? "فتح التقييم القادم" : "Unlock Next Week"}</button>
        <button class="btn btn-sm btn-danger reset-btn">${isAr ? "تصفير البيانات" : "Reset Data"}</button>
      </td>
    `;
    tr.querySelector(".edit-btn").onclick = () => {
      document.getElementById("editEmpUid").value = emp.uid;
      document.getElementById("editEmpName").value = emp.name;
      document.getElementById("editEmpLevel").value = emp.level || "beginner";
      document.getElementById("editEmpActive").value = emp.active !== false ? "true" : "false";
      document.getElementById("editEmpModal").classList.remove("hidden");
    };
    tr.querySelector(".unlock-btn").onclick = async () => {
      const ts = Date.now();
      await updateDoc(doc(db, "users", emp.uid), { cooldownBypassUntil: ts });
      emp.cooldownBypassUntil = ts;
      await writeAuditLog({
        uid: auth.currentUser.uid, username: adminProfile.username, role: "admin",
        action: "USER_EDIT", details: `Bypassed 7-day cooldown for ${emp.username}`
      });
      alert(isAr ? `تم فتح التقييم القادم للمحاسب (${emp.name}) فوراً!` : `Next assessment unlocked for ${emp.name}!`);
    };
    tr.querySelector(".reset-btn").onclick = () => openResetModal(emp.uid, emp.name);
    body.appendChild(tr);
  });
}

document.getElementById("closeEditEmpModal").addEventListener("click", () => {
  document.getElementById("editEmpModal").classList.add("hidden");
});

document.getElementById("saveEditEmpBtn").addEventListener("click", async () => {
  const uid = document.getElementById("editEmpUid").value;
  const name = document.getElementById("editEmpName").value.trim();
  const level = document.getElementById("editEmpLevel").value;
  const active = document.getElementById("editEmpActive").value === "true";

  await updateDoc(doc(db, "users", uid), { name, level, active });
  const emp = employees.find(e => e.uid === uid);
  if (emp) { emp.name = name; emp.level = level; emp.active = active; }

  await writeAuditLog({
    uid: auth.currentUser.uid, username: adminProfile.username, role: "admin",
    action: "USER_EDIT", details: `Updated ${emp?.username}: level=${level}, active=${active}`
  });

  document.getElementById("editEmpModal").classList.add("hidden");
  renderAllViews();
});

// ================= TAB 4: CRITERIA CRUD =================
document.getElementById("addCritForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const ar = document.getElementById("newCritAr").value.trim();
  const en = document.getElementById("newCritEn").value.trim();
  const order = criteriaList.length + 1;
  const ref = await addDoc(collection(db, "criteria"), { ar, en, order });
  criteriaList.push({ id: ref.id, ar, en, order });

  await writeAuditLog({
    uid: auth.currentUser.uid, username: adminProfile.username, role: "admin",
    action: "CRITERIA_CHANGE", details: `Added criterion: ${en}`
  });
  e.target.reset();
  renderCriteriaTable();
  loadSelectedBehaviorEval();
});

function renderCriteriaTable() {
  const isAr = getLang() === "ar";
  const body = document.getElementById("criteriaTableBody");
  body.innerHTML = "";
  const w = criteriaList.length ? (100 / criteriaList.length).toFixed(2) : "0.00";
  criteriaList.forEach((c, idx) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${idx + 1}</td>
      <td>${c.ar}</td>
      <td>${c.en}</td>
      <td><strong>${w}%</strong></td>
      <td><button class="btn btn-sm btn-danger">${isAr ? "حذف" : "Delete"}</button></td>
    `;
    tr.querySelector("button").onclick = async () => {
      if (criteriaList.length <= 1) return alert(isAr ? "يجب بقاء معيار واحد على الأقل" : "At least 1 criterion required");
      await deleteDoc(doc(db, "criteria", c.id));
      criteriaList = criteriaList.filter(x => x.id !== c.id);
      await writeAuditLog({
        uid: auth.currentUser.uid, username: adminProfile.username, role: "admin",
        action: "CRITERIA_CHANGE", details: `Deleted criterion: ${c.en}`
      });
      renderCriteriaTable();
      loadSelectedBehaviorEval();
    };
    body.appendChild(tr);
  });
}

// ================= TAB 5: QUESTIONS BANK =================
function renderQuestionsTab() {
  const isAr = getLang() === "ar";
  const totalBuiltIn = CONCEPT_QUESTIONS.length;
  const totalCustom = customPackQuestions.length;
  document.getElementById("qStatsSummary").textContent = isAr
    ? `الأسئلة المدمجة: ${totalBuiltIn} | الأسئلة المستوردة/المضافة: ${totalCustom} (+ محرك توليد آلاف التمارين الرقمية)`
    : `Built-in: ${totalBuiltIn} | Custom/Imported: ${totalCustom} (+ Dynamic Numerical Generator)`;

  const body = document.getElementById("customQuestionsBody");
  body.innerHTML = "";
  customPackQuestions.forEach((q, idx) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><span class="badge">${t(q.level)}</span></td>
      <td>${q.category}</td>
      <td>${(isAr ? q.ar?.q : q.en?.q) || q.ar?.q}</td>
      <td><button class="btn btn-sm btn-danger">✕</button></td>
    `;
    tr.querySelector("button").onclick = async () => {
      customPackQuestions.splice(idx, 1);
      await setDoc(doc(db, "question_packs", "custom_pack_1"), { items: customPackQuestions });
      renderQuestionsTab();
    };
    body.appendChild(tr);
  });
}

document.getElementById("addQForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const item = {
    id: `cust_${Date.now()}`,
    level: document.getElementById("qLevel").value,
    category: document.getElementById("qCat").value,
    ar: {
      q: document.getElementById("qArText").value.trim(),
      options: [
        document.getElementById("qAr0").value.trim(),
        document.getElementById("qAr1").value.trim(),
        document.getElementById("qAr2").value.trim(),
        document.getElementById("qAr3").value.trim()
      ],
      exp: document.getElementById("qArExp").value.trim()
    },
    en: {
      q: document.getElementById("qEnText").value.trim(),
      options: [
        document.getElementById("qEn0").value.trim(),
        document.getElementById("qEn1").value.trim(),
        document.getElementById("qEn2").value.trim(),
        document.getElementById("qEn3").value.trim()
      ],
      exp: document.getElementById("qEnExp").value.trim()
    }
  };
  customPackQuestions.unshift(item);
  await setDoc(doc(db, "question_packs", "custom_pack_1"), { items: customPackQuestions });
  e.target.reset();
  renderQuestionsTab();
});

document.getElementById("downloadTemplateBtn").addEventListener("click", () => {
  const sample = [{
    level: "beginner", category: "income_statement",
    q_ar: "ما هو مجمل الربح إذا كانت المبيعات 1000 والتكلفة 600؟",
    correct_ar: "400", close_ar: "600", wrong1_ar: "1600", wrong2_ar: "200", exp_ar: "1000 - 600 = 400",
    q_en: "What is Gross Profit if Sales = 1000 and COGS = 600?",
    correct_en: "400", close_en: "600", wrong1_en: "1600", wrong2_en: "200", exp_en: "1000 - 600 = 400"
  }];
  const ws = XLSX.utils.json_to_sheet(sample);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Questions");
  XLSX.writeFile(wb, "sarah_academy_questions_template.xlsx");
});

document.getElementById("importFileInput").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const msg = document.getElementById("importMsg");
  const isAr = getLang() === "ar";

  try {
    const buf = await file.arrayBuffer();
    const wb = XLSX.read(buf, { type: "array" });
    const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]]);
    let added = 0;

    rows.forEach((r, i) => {
      if (!r.q_ar || !r.correct_ar) return;
      customPackQuestions.push({
        id: `imp_${Date.now()}_${i}`,
        level: ["beginner", "intermediate", "pro"].includes(String(r.level).trim()) ? String(r.level).trim() : "beginner",
        category: String(r.category || "general").trim(),
        ar: {
          q: String(r.q_ar),
          options: [String(r.correct_ar), String(r.close_ar || "-"), String(r.wrong1_ar || "-"), String(r.wrong2_ar || "-")],
          exp: String(r.exp_ar || "")
        },
        en: {
          q: String(r.q_en || r.q_ar),
          options: [
            String(r.correct_en || r.correct_ar),
            String(r.close_en || r.close_ar || "-"),
            String(r.wrong1_en || r.wrong1_ar || "-"),
            String(r.wrong2_en || r.wrong2_ar || "-")
          ],
          exp: String(r.exp_en || r.exp_ar || "")
        }
      });
      added++;
    });

    await setDoc(doc(db, "question_packs", "custom_pack_1"), { items: customPackQuestions });
    await writeAuditLog({
      uid: auth.currentUser.uid, username: adminProfile.username, role: "admin",
      action: "QUESTIONS_IMPORT", details: `Imported ${added} questions from ${file.name}`
    });

    msg.className = "alert-msg alert-success";
    msg.textContent = isAr ? `تم استيراد ${added} سؤال بنجاح ✔` : `Imported ${added} questions successfully ✔`;
    msg.classList.remove("hidden");
    renderQuestionsTab();
  } catch (err) {
    msg.className = "alert-msg alert-error";
    msg.textContent = err.message;
    msg.classList.remove("hidden");
  }
});

// ================= TAB 6: MONTHLY REPORT (WITH MONTH SELECT) =================
document.getElementById("reportMonthSelect").addEventListener("change", renderMonthlyReport);

function computeMonthlyRows() {
  const monthKey = document.getElementById("reportMonthSelect").value || getCurrentMonthKey();
  return employees.map(emp => {
    const ex = allExams.filter(e => e.uid === emp.uid && e.monthKey === monthKey && e.status === "completed");
    const ev = allEvals.filter(e => e.uid === emp.uid && e.monthKey === monthKey);
    const quizAvg = ex.length ? ex.reduce((s, x) => s + Number(x.score), 0) / ex.length : 0;
    const behAvg = ev.length ? ev.reduce((s, x) => s + Number(x.totalScore), 0) / ev.length : 0;
    const finalScore = (quizAvg * 0.5) + (behAvg * 0.5);
    return {
      uid: emp.uid, name: emp.name, level: emp.level || "beginner",
      quizAvg, behAvg, finalScore
    };
  }).sort((a, b) => b.finalScore - a.finalScore);
}

function renderMonthlyReport() {
  const rows = computeMonthlyRows();
  const body = document.getElementById("reportTableBody");
  body.innerHTML = rows.map((r, i) => `
    <tr>
      <td><strong>#${i + 1}</strong></td>
      <td><strong>${r.name}</strong></td>
      <td><span class="badge">${t(r.level)}</span></td>
      <td>${r.quizAvg.toFixed(1)}% <span class="text-muted">(${(r.quizAvg * 0.5).toFixed(1)}/50)</span></td>
      <td>${r.behAvg.toFixed(1)}% <span class="text-muted">(${(r.behAvg * 0.5).toFixed(1)}/50)</span></td>
      <td><strong style="color:var(--brand-blue);">${r.finalScore.toFixed(2)}%</strong></td>
    </tr>
  `).join("");
}

document.getElementById("publishReportBtn").addEventListener("click", async () => {
  const showLeaderboard = document.getElementById("showLeaderboardToggle").checked;
  const monthKey = document.getElementById("reportMonthSelect").value || getCurrentMonthKey();
  const rows = computeMonthlyRows();
  await setDoc(doc(db, "settings", "general"), { showLeaderboard });
  await setDoc(doc(db, "settings", "leaderboard"), { monthKey, rows });

  const msg = document.getElementById("reportMsg");
  msg.className = "alert-msg alert-success";
  msg.textContent = getLang() === "ar" ? "تم اعتماد التقرير الشهري وتحديث إعدادات العرض ✔" : "Monthly report published ✔";
  msg.classList.remove("hidden");
});

document.getElementById("exportReportCsvBtn").addEventListener("click", () => {
  const monthKey = document.getElementById("reportMonthSelect").value || getCurrentMonthKey();
  const rows = computeMonthlyRows();
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Monthly_Report");
  XLSX.writeFile(wb, `sarah_academy_report_${monthKey}.xlsx`);
});

// ================= TAB 7: AUDIT LOGS =================
async function loadLogs() {
  const qLogs = query(collection(db, "audit_logs"), orderBy("createdAt", "desc"), limit(300));
  const snap = await getDocs(qLogs);
  allLogs = snap.docs.map(d => d.data());
  renderLogs();
}

function renderLogs() {
  const search = document.getElementById("logSearchInput").value.trim().toLowerCase();
  const act = document.getElementById("logActionFilter").value;
  const filtered = allLogs.filter(l => {
    const matchUser = !search || (l.username || "").toLowerCase().includes(search) || (l.details || "").toLowerCase().includes(search);
    const matchAct = !act || l.action === act;
    return matchUser && matchAct;
  });

  document.getElementById("logsTableBody").innerHTML = filtered.map(l => {
    const dt = l.clientTime ? new Date(l.clientTime).toLocaleString() : "--";
    return `
      <tr>
        <td style="font-size:0.8rem;">${dt}</td>
        <td><strong>${l.username || "--"}</strong></td>
        <td><span class="badge">${l.role || "--"}</span></td>
        <td><span class="badge badge-warn">${l.action}</span></td>
        <td style="font-size:0.82rem;">${l.details || ""}</td>
      </tr>
    `;
  }).join("");
}

document.getElementById("logSearchInput").addEventListener("input", renderLogs);
document.getElementById("logActionFilter").addEventListener("change", renderLogs);
document.getElementById("refreshLogsBtn").addEventListener("click", loadLogs);

document.getElementById("exportLogsCsvBtn").addEventListener("click", () => {
  const csvRows = [["Timestamp", "Username", "Role", "Action", "Details"]];
  allLogs.forEach(l => {
    csvRows.push([l.clientTime || "", l.username || "", l.role || "", l.action || "", (l.details || "").replace(/,/g, ";")]);
  });
  const csvContent = "\uFEFF" + csvRows.map(r => r.join(",")).join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `sarah_academy_log_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
});
