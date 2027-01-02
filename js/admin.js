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
    kpiEmp: "المحاسبين الحاليين", kpiQuiz: "متوسط الاختبارات (50%)", kpiBeh: "متوسط الأداء (50%)", kpiImprove: "نسبة التحسن الأسبوعي",
    chartHeading: "مقارنة النسب الأسبوعية والاستجابة للتحسن", recentExamsHeading: "نتائج اختبارات المحاسبين الحاليين",
    interviewExamsHeading: "نتائج اختبارات المتقدمين للوظائف (الإنترفيو)",
    colEmp: "المحاسب", colCandidate: "المتقدم للوظيفة", colWeek: "الأسبوع", colLevel: "المستوى", colScore: "الدرجة", colTime: "الوقت",
    colDate: "التاريخ", colAction: "الأخطاء والطباعة", colPrint: "طباعة / PDF",
    lblFullName: "الاسم بالكامل", colStatus: "الحالة", colManage: "التحكم", btnBulkReset: "تصفير بيانات جميع المحاسبين",
    lblCritAr: "اسم المعيار (بالعربية)", lblCritEn: "اسم المعيار (بالإنجليزية)",
    activeCritList: "قائمة المعايير الحالية", colWeightNow: "الوزن الحالي", importTitle: "استيراد أسئلة من ملف Excel / CSV",
    addManualQ: "إضافة سؤال يدوي (ثنائي اللغة)", colCat: "التخصص المحاسبي", btnSaveQ: "حفظ السؤال في البنك", customQTitle: "الأسئلة المضافة والمستوردة",
    colQText: "السؤال", reportSub: "50% متوسط الاختبارات + 50% متوسط الأداء (للموظفين الحاليين)", lblShowLb: "إظهار الترتيب للمحاسبين",
    btnPublishLb: "اعتماد نتيجة الشهر", btnExportCsv: "تصدير Excel", colQuiz50: "الاختبارات (50%)", colBeh50: "الأداء (50%)", colFinal100: "النتيجة النهائية",
    colLogTime: "الوقت", colLogRole: "الدور", colLogAction: "الحركة", colLogDetails: "التفاصيل", btnClose: "إغلاق", btnSaveChanges: "حفظ التعديلات",
    resetTitle: "تصفير / مسح بيانات التقييم", lblResetMonth: "الشهر / النوع", lblResetScope: "نطاق الأسابيع", optAllWeeks: "جميع الأسابيع (مسح كامل)",
    lblResetType: "نوع البيانات المراد مسحها", optBoth: "الاختبار المحاسبي + تقييم الأداء معاً", optExamOnly: "الاختبار المحاسبي فقط", optEvalOnly: "تقييم الأداء فقط",
    resetWarn: "تنبيه: سيتم حذف البيانات المحددة نهائياً ولا يمكن التراجع بعد التأكيد.", btnConfirmReset: "تأكيد المسح النهائي",
    lecAddHeading: "إضافة محاضرة جديدة للأكاديمية", lblLecTitleAr: "عنوان المحاضرة (بالعربية)", lblLecTitleEn: "عنوان المحاضرة (بالإنجليزية - اختياري)",
    lblLecDescAr: "وصف مختصر (بالعربية)", lblLecDescEn: "وصف مختصر (بالإنجليزية - اختياري)", lblLecMode: "طريقة إضافة المحاضرة",
    optLecHtml: "رفع ملف محاضرة جاهز (HTML) من جهازك", optLecLink: "رابط خارجي (Google Drive / PDF / فيديو)",
    lblLecFile: "اختر ملف المحاضرة (مثل lecture-coa.html)", lblLecUrl: "رابط المحاضرة (https://...)", btnPublishLec: "نشر المحاضرة للمحاسبين",
    lecListHeading: "المحاضرات المنشورة حالياً", colLecTitle: "عنوان المحاضرة", colLecType: "النوع", colLecDate: "تاريخ النشر"
  },
  en: {
    kpiEmp: "Current Accountants", kpiQuiz: "Quiz Avg (50%)", kpiBeh: "Performance Avg (50%)", kpiImprove: "Weekly Improvement",
    chartHeading: "Weekly Trends & Improvement Analysis", recentExamsHeading: "Current Accountants Exam Results",
    interviewExamsHeading: "Job Applicants (Interview) Exam Results",
    colEmp: "Accountant", colCandidate: "Applicant", colWeek: "Week", colLevel: "Level", colScore: "Score", colTime: "Duration",
    colDate: "Date", colAction: "Mistakes & Print", colPrint: "Print / PDF",
    lblFullName: "Full Name", colStatus: "Status", colManage: "Actions", btnBulkReset: "Reset All Data",
    lblCritAr: "Criterion (Arabic)", lblCritEn: "Criterion (English)",
    activeCritList: "Active Criteria List", colWeightNow: "Current Weight", importTitle: "Import Questions from Excel / CSV",
    addManualQ: "Add Bilingual Question Manually", colCat: "Category", btnSaveQ: "Save Question", customQTitle: "Custom & Imported Questions",
    colQText: "Question", reportSub: "50% Quizzes Avg + 50% Performance Avg (Regular Staff)", lblShowLb: "Show Ranking to Employees",
    btnPublishLb: "Publish Monthly Result", btnExportCsv: "Export CSV", colQuiz50: "Quizzes (50%)", colBeh50: "Performance (50%)", colFinal100: "Final Score",
    colLogTime: "Timestamp", colLogRole: "Role", colLogAction: "Action", colLogDetails: "Details", btnClose: "Close", btnSaveChanges: "Save Changes",
    resetTitle: "Reset / Clear Evaluation Data", lblResetMonth: "Month / Type", lblResetScope: "Week Scope", optAllWeeks: "All Weeks (Complete Clear)",
    lblResetType: "Data Type to Clear", optBoth: "Both Accounting Quiz + Performance", optExamOnly: "Accounting Quiz Only", optEvalOnly: "Performance Evaluation Only",
    resetWarn: "Warning: Selected data will be permanently deleted and cannot be undone.", btnConfirmReset: "Confirm Permanent Delete",
    lecAddHeading: "Add New Academy Lecture", lblLecTitleAr: "Lecture Title (Arabic)", lblLecTitleEn: "Lecture Title (English - Optional)",
    lblLecDescAr: "Short Description (Arabic)", lblLecDescEn: "Short Description (English - Optional)", lblLecMode: "Upload Method",
    optLecHtml: "Upload Lecture File (HTML) from PC", optLecLink: "External Link (Google Drive / PDF / Video)",
    lblLecFile: "Select Lecture File (e.g. lecture-coa.html)", lblLecUrl: "Lecture URL (https://...)", btnPublishLec: "Publish Lecture",
    lecListHeading: "Published Lectures", colLecTitle: "Lecture Title", colLecType: "Type", colLecDate: "Published Date"
  }
};

let adminProfile = null;
let employees = [];
let criteriaList = [];
let allExams = [];
let allEvals = [];
let customPackQuestions = [];
let lecturesList = [];
let allLogs = [];
let matrixRatings = {};
let teamChart = null;
let currentModalExam = null;

function getRegularEmployees() {
  return employees.filter(u => u.accountType !== "candidate");
}

function getCurrentMonthKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function formatMonthLabel(monthKey) {
  if (monthKey === "INTERVIEW") return getLang() === "ar" ? "اختبار الإنترفيو" : "Interview Exam";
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
  for (let offset = -2; offset <= 12; offset++) {
    const d = new Date(now.getFullYear(), now.getMonth() + offset, 1);
    set.add(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`);
  }
  allExams.forEach(e => e.monthKey && e.monthKey !== "INTERVIEW" && set.add(e.monthKey));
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
  rstMonthSel.innerHTML =
    `<option value="ALL_MONTHS">${isAr ? "جميع الشهور والإنترفيو" : "All Months & Interviews"}</option>` +
    `<option value="INTERVIEW">${isAr ? "اختبار الإنترفيو فقط" : "Interview Exam Only"}</option>` +
    months.map(m => `<option value="${m}">${formatMonthLabel(m)}</option>`).join("");
  rstMonthSel.value = (prevRstM === "ALL_MONTHS" || prevRstM === "INTERVIEW" || months.includes(prevRstM)) ? prevRstM : curr;
}

function openPrintWindow(title, bodyHtml) {
  const lang = getLang();
  const dir = lang === "ar" ? "rtl" : "ltr";
  const win = window.open("", "_blank", "width=960,height=720");
  if (!win) return alert(lang === "ar" ? "يرجى السماح بالنوافذ المنبثقة للطباعة" : "Please allow popups to print");
  win.document.write(`<!DOCTYPE html>
  <html lang="${lang}" dir="${dir}">
  <head>
    <meta charset="UTF-8" />
    <title>${title}</title>
    <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet">
    <style>
      body { font-family: 'Cairo', 'Inter', sans-serif; color: #182449; margin: 26px; direction: ${dir}; line-height:1.55; }
      .hdr { display:flex; justify-content:space-between; align-items:center; border-bottom:3px solid #2457cf; padding-bottom:12px; margin-bottom:18px; }
      .logo { display:flex; align-items:center; gap:10px; font-weight:800; font-size:1.25rem; color:#183569; }
      .meta { background:#f4f7fc; border:1px solid #dce6f7; border-radius:10px; padding:14px; margin-bottom:18px; display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:10px; font-size:0.9rem; }
      .kpi-row { display:flex; gap:12px; margin-bottom:18px; flex-wrap:wrap; }
      .kpi-box { flex:1; min-width:140px; border:1px solid #cbd5e1; border-radius:10px; padding:10px 14px; text-align:center; background:#f8fafc; }
      .kpi-box strong { display:block; font-size:1.35rem; color:#2457cf; }
      h3 { color:#183569; margin:18px 0 8px; border-bottom:1px solid #e2e8f0; padding-bottom:4px; font-size:1.05rem; }
      table { width:100%; border-collapse:collapse; margin:10px 0 18px; font-size:0.86rem; }
      th, td { border:1px solid #cbd5e1; padding:8px 10px; text-align:start; }
      th { background:#1e467a; color:#fff; }
      .qbox { border:1px solid #cbd5e1; border-radius:8px; padding:10px 14px; margin-bottom:9px; page-break-inside:avoid; font-size:0.88rem; }
      .bad { color:#dc2626; }
      .ok { color:#059669; font-weight:700; }
      .sign { margin-top:34px; display:flex; justify-content:space-between; font-weight:700; font-size:0.9rem; }
      .foot { margin-top:24px; font-size:0.78rem; color:#64748b; text-align:center; border-top:1px solid #e2e8f0; padding-top:8px; }
      @media print { body { margin: 12px; } }
    </style>
  </head>
  <body>
    <div class="hdr">
      <div class="logo">
        <svg width="28" height="28" viewBox="0 0 40 40" fill="none"><path d="M12 10L28 6L22 18L8 22L12 10Z" fill="#2457cf"/><path d="M18 20L32 16L26 30L10 34L18 20Z" fill="#5ce1ca"/></svg>
        <span>${t("brandName")}</span>
      </div>
      <div style="font-size:0.84rem; color:#64748b;">${new Date().toLocaleString()}</div>
    </div>
    <h2 style="margin-bottom:14px; color:#183569; font-size:1.3rem;">${title}</h2>
    ${bodyHtml}
    <div class="foot">${t("brandName")} • Sarah Tech Academy</div>
    <script>setTimeout(() => { window.print(); }, 450);<\/script>
  </body>
  </html>`);
  win.document.close();
}

function buildMistakesHtml(ex) {
  const lang = getLang();
  const wrongs = [];
  (ex.questions || []).forEach((q, idx) => {
    const ans = (ex.answers || []).find(a => a.qIndex === idx);
    if (!ans || !ans.isCorrect) wrongs.push({ q, idx, ans });
  });
  if (wrongs.length === 0) return `<p class="ok">${t("noMistakes")}</p>`;
  return wrongs.map(({ q, idx, ans }) => {
    const loc = q[lang] || q.ar;
    const picked = ans ? loc.options[ans.selectedIndex] : t("unanswered");
    const right = loc.options[q.correctIndex];
    return `
      <div class="qbox">
        <div><strong>#${idx + 1}:</strong> ${loc.q}</div>
        <div class="bad">✖ ${lang === "ar" ? "إجابة الممتحن" : "Picked"}: ${picked}</div>
        <div class="ok">✔ ${t("correctAns")}: ${right}</div>
        ${loc.exp ? `<div style="color:#475569; font-size:0.82rem; margin-top:4px;">💡 ${loc.exp}</div>` : ""}
      </div>`;
  }).join("");
}

function printSingleExam(ex) {
  const isAr = getLang() === "ar";
  const isCand = ex.monthKey === "INTERVIEW" || ex.accountType === "candidate";
  const mins = Math.floor((ex.timeSpentSec || 0) / 60);
  const secs = (ex.timeSpentSec || 0) % 60;
  const dt = ex.completedAtMs ? new Date(ex.completedAtMs).toLocaleDateString() : "--";

  const html = `
    <div class="meta">
      <div><strong>${isAr ? "الاسم" : "Name"}:</strong> ${ex.name || ex.username}</div>
      <div><strong>${t("accountType")}:</strong> ${isCand ? t("empTypeCandidate") : t("empTypeRegular")}</div>
      <div><strong>${isAr ? "المستوى" : "Level"}:</strong> ${t(ex.level || "beginner")}</div>
      <div><strong>${isAr ? "الفترة" : "Period"}:</strong> ${isCand ? (isAr ? "مقابلة توظيف" : "Interview") : `${formatMonthLabel(ex.monthKey)} - ${t("week" + ex.week)}`}</div>
      <div><strong>${isAr ? "الدرجة النهائية" : "Score"}:</strong> <span style="color:#2457cf; font-weight:800;">${ex.score} / 100</span></div>
      <div><strong>${isAr ? "المدة / التاريخ" : "Duration / Date"}:</strong> ${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")} • ${dt}</div>
    </div>
    <h3>${t("mistakesReview")}</h3>
    ${buildMistakesHtml(ex)}
    <div class="sign">
      <div>${isAr ? "توقيع مدير الحسابات: ........................" : "Accounting Manager: ........................"}</div>
      <div>${isAr ? "التاريخ: ........................" : "Date: ........................"}</div>
    </div>
  `;
  openPrintWindow(isCand ? (isAr ? "تقرير اختبار مقابلة التوظيف" : "Interview Exam Report") : (isAr ? "تقرير نتيجة الاختبار والأخطاء" : "Exam Result & Mistakes Report"), html);
}

function printAccountantFullReport(emp, monthKey) {
  const isAr = getLang() === "ar";
  if (emp.accountType === "candidate") {
    const candExam = allExams.find(e => e.uid === emp.uid && (e.monthKey === "INTERVIEW" || e.accountType === "candidate") && e.status === "completed");
    if (!candExam) return alert(isAr ? "لم يقم المتقدم بأداء الاختبار بعد." : "Candidate has not completed the interview exam yet.");
    return printSingleExam(candExam);
  }

  const mExams = allExams.filter(e => e.uid === emp.uid && e.monthKey === monthKey && e.status === "completed");
  const mEvals = allEvals.filter(e => e.uid === emp.uid && e.monthKey === monthKey);
  const avgQ = mExams.length ? mExams.reduce((s, x) => s + Number(x.score), 0) / mExams.length : 0;
  const avgB = mEvals.length ? mEvals.reduce((s, x) => s + Number(x.totalScore), 0) / mEvals.length : 0;
  const finalScore = (avgQ * 0.5) + (avgB * 0.5);

  let weeklyRows = "";
  let criteriaDetailHtml = "";
  let examsMistakesHtml = "";

  for (let w = 1; w <= 4; w++) {
    const ex = mExams.find(e => e.week === w);
    const ev = mEvals.find(e => e.week === w);
    const comb = (ex && ev) ? `${((Number(ex.score) * 0.5) + (Number(ev.totalScore) * 0.5)).toFixed(1)}%` : "--";
    weeklyRows += `<tr>
      <td><strong>${t("week" + w)}</strong></td>
      <td>${ex ? ex.score + " / 100" : "--"}</td>
      <td>${ev ? Number(ev.totalScore).toFixed(1) + " / 100" : "--"}</td>
      <td><strong>${comb}</strong></td>
      <td>${ev?.feedback || "-"}</td>
    </tr>`;

    if (ev && ev.ratings) {
      const critRows = criteriaList.map(c => {
        const val = ev.ratings[c.id];
        const valTxt = val === "NA" ? t("naOption") : `${val || "-"} / 5`;
        return `<tr><td>${isAr ? c.ar : c.en}</td><td>${valTxt}</td></tr>`;
      }).join("");
      criteriaDetailHtml += `<h4 style="margin:10px 0 4px;">${t("week" + w)} (${Number(ev.totalScore).toFixed(1)}/100)</h4><table><tbody>${critRows}</tbody></table>`;
    }

    if (ex) {
      examsMistakesHtml += `<h4 style="margin:12px 0 6px;">${t("week" + w)} — ${ex.score}/100</h4>${buildMistakesHtml(ex)}`;
    }
  }

  const html = `
    <div class="meta">
      <div><strong>${isAr ? "اسم المحاسب" : "Accountant"}:</strong> ${emp.name}</div>
      <div><strong>${t("username")}:</strong> ${emp.username}</div>
      <div><strong>${isAr ? "المستوى" : "Level"}:</strong> ${t(emp.level || "beginner")}</div>
      <div><strong>${isAr ? "الشهر" : "Month"}:</strong> ${formatMonthLabel(monthKey)}</div>
    </div>
    <div class="kpi-row">
      <div class="kpi-box"><span>${isAr ? "متوسط الاختبارات (50%)" : "Quizzes (50%)"}</span><strong>${avgQ.toFixed(1)}% (${(avgQ * 0.5).toFixed(1)}/50)</strong></div>
      <div class="kpi-box"><span>${isAr ? "متوسط الأداء (50%)" : "Performance (50%)"}</span><strong>${avgB.toFixed(1)}% (${(avgB * 0.5).toFixed(1)}/50)</strong></div>
      <div class="kpi-box"><span>${isAr ? "التقييم النهائي للشهر" : "Final Monthly Score"}</span><strong>${finalScore.toFixed(2)}%</strong></div>
    </div>
    <h3>${isAr ? "ملخص الأسابيع الأربعة والملاحظات" : "4-Week Summary & Feedback"}</h3>
    <table>
      <thead><tr><th>${isAr ? "الأسبوع" : "Week"}</th><th>${isAr ? "الاختبار" : "Quiz"}</th><th>${isAr ? "الأداء" : "Performance"}</th><th>${isAr ? "الإجمالي" : "Combined"}</th><th>${isAr ? "ملاحظات المدير" : "Feedback"}</th></tr></thead>
      <tbody>${weeklyRows}</tbody>
    </table>
    ${criteriaDetailHtml ? `<h3>${isAr ? "تفاصيل معايير الأداء الأسبوعية" : "Performance Criteria Details"}</h3>${criteriaDetailHtml}` : ""}
    ${examsMistakesHtml ? `<h3>${isAr ? "مراجعة أخطاء الاختبارات المحاسبية" : "Accounting Exams Mistakes"}</h3>${examsMistakesHtml}` : ""}
    <div class="sign">
      <div>${isAr ? "توقيع المحاسب: ........................" : "Accountant Signature: ........................"}</div>
      <div>${isAr ? "اعتماد مدير الحسابات: ........................" : "Accounting Manager: ........................"}</div>
    </div>
  `;
  openPrintWindow(isAr ? `التقرير الشامل للمحاسب: ${emp.name}` : `Full Accountant Report: ${emp.name}`, html);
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
    ["dashboard", "behavior", "employees", "criteria", "questions", "lectures", "report", "logs"].forEach(id => {
      document.getElementById("tab-" + id).classList.toggle("hidden", id !== tab);
    });
    const mapKey = {
      dashboard: "navDashboard", behavior: "navBehaviorEval", employees: "navEmployees",
      criteria: "navCriteria", questions: "navQuestions", lectures: "navLectures",
      report: "navMonthlyReport", logs: "navLogs"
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

  const lecSnap = await getDoc(doc(db, "settings", "lectures"));
  lecturesList = lecSnap.exists() && Array.isArray(lecSnap.data().items) ? lecSnap.data().items : [];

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
  renderLecturesAdmin();
  renderMonthlyReport();
}

function populateEmployeeSelects() {
  const isAr = getLang() === "ar";
  const regs = getRegularEmployees();

  const filterSel = document.getElementById("dashEmpFilter");
  const prevFilter = filterSel.value;
  filterSel.innerHTML = `<option value="ALL">${isAr ? "كل المحاسبين الحاليين (متوسط الفريق)" : "All Regular Accountants (Team Avg)"}</option>`;
  regs.forEach(e => {
    filterSel.innerHTML += `<option value="${e.uid}">${e.name} (${t(e.level || "beginner")})</option>`;
  });
  if (prevFilter) filterSel.value = prevFilter;

  const evalSel = document.getElementById("evalEmpSelect");
  const prevEval = evalSel.value;
  evalSel.innerHTML = "";
  regs.forEach(e => {
    evalSel.innerHTML += `<option value="${e.uid}">${e.name}</option>`;
  });
  if (prevEval && regs.some(e => e.uid === prevEval)) evalSel.value = prevEval;
}

document.getElementById("dashEmpFilter").addEventListener("change", renderDashboard);

function renderDashboard() {
  const lang = getLang();
  const isAr = lang === "ar";
  const monthKey = getCurrentMonthKey();
  const filterUid = document.getElementById("dashEmpFilter").value || "ALL";
  const regs = getRegularEmployees();
  const regIds = new Set(regs.map(r => r.uid));

  const mExams = allExams.filter(e =>
    e.monthKey === monthKey && e.status === "completed" &&
    e.accountType !== "candidate" && regIds.has(e.uid) &&
    (filterUid === "ALL" || e.uid === filterUid)
  );
  const mEvals = allEvals.filter(e =>
    e.monthKey === monthKey && regIds.has(e.uid) &&
    (filterUid === "ALL" || e.uid === filterUid)
  );

  document.getElementById("kpiEmpCount").textContent = regs.length;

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
      <td class="flex gap-2" style="flex-wrap:wrap;">
        <button class="btn btn-sm view-err">${isAr ? "عرض الأخطاء" : "Mistakes"}</button>
        <button class="btn btn-sm btn-primary print-ex">PDF</button>
      </td>
    `;
    tr.querySelector(".view-err").addEventListener("click", () => openMistakesModal(ex));
    tr.querySelector(".print-ex").addEventListener("click", () => printSingleExam(ex));
    body.appendChild(tr);
  });

  const intBody = document.getElementById("interviewResultsBody");
  intBody.innerHTML = "";
  const candIds = new Set(employees.filter(u => u.accountType === "candidate").map(u => u.uid));
  const intExams = allExams
    .filter(e => e.status === "completed" && (e.monthKey === "INTERVIEW" || e.accountType === "candidate" || candIds.has(e.uid)))
    .sort((a, b) => (b.completedAtMs || 0) - (a.completedAtMs || 0));

  intExams.forEach(ex => {
    const mins = Math.floor((ex.timeSpentSec || 0) / 60);
    const secs = (ex.timeSpentSec || 0) % 60;
    const dt = ex.completedAtMs ? new Date(ex.completedAtMs).toLocaleDateString() : "--";
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${ex.name || ex.username}</strong></td>
      <td><span class="badge">${t(ex.level || "beginner")}</span></td>
      <td><strong>${ex.score} / 100</strong></td>
      <td>${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}</td>
      <td style="font-size:0.82rem;">${dt}</td>
      <td class="flex gap-2" style="flex-wrap:wrap;">
        <button class="btn btn-sm view-err">${isAr ? "عرض الأخطاء" : "Mistakes"}</button>
        <button class="btn btn-sm btn-primary print-ex">PDF</button>
      </td>
    `;
    tr.querySelector(".view-err").addEventListener("click", () => openMistakesModal(ex));
    tr.querySelector(".print-ex").addEventListener("click", () => printSingleExam(ex));
    intBody.appendChild(tr);
  });
}

function openMistakesModal(ex) {
  currentModalExam = ex;
  const isCand = ex.monthKey === "INTERVIEW" || ex.accountType === "candidate";
  const periodLabel = isCand ? t("empTypeCandidate") : t("week" + ex.week);
  document.getElementById("mistakesModalTitle").textContent = `${ex.name || ex.username} — ${periodLabel} (${ex.score}/100)`;
  document.getElementById("mistakesModalBody").innerHTML = buildMistakesHtml(ex);
  document.getElementById("mistakesModal").classList.remove("hidden");
}

document.getElementById("printModalExamBtn").addEventListener("click", () => {
  if (currentModalExam) printSingleExam(currentModalExam);
});

document.getElementById("closeMistakesModal").addEventListener("click", () => {
  document.getElementById("mistakesModal").classList.add("hidden");
});

// ================= TAB 2: PERFORMANCE MATRIX =================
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

// ================= TAB 3: EMPLOYEES, CANDIDATES & RESET =================
document.getElementById("addEmpForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const msg = document.getElementById("empMsg");
  const name = document.getElementById("newEmpName").value.trim();
  const username = document.getElementById("newEmpUsername").value.trim().toLowerCase();
  const password = document.getElementById("newEmpPassword").value;
  const level = document.getElementById("newEmpLevel").value;
  const accountType = document.getElementById("newEmpAccountType").value;
  const isAr = getLang() === "ar";

  try {
    const { uid } = await createEmployeeAuthAccount(username, password);
    const userDoc = { name, username, role: "employee", accountType, level, active: true, createdAtMs: Date.now() };
    await setDoc(doc(db, "users", uid), userDoc);
    employees.push({ uid, ...userDoc });

    await writeAuditLog({
      uid: auth.currentUser.uid, username: adminProfile.username, role: "admin",
      action: "USER_CREATE", details: `Created ${accountType} ${username} (${level})`
    });

    e.target.reset();
    msg.className = "alert-msg alert-success";
    msg.textContent = isAr ? "تم إنشاء الحساب بنجاح ✔" : "Account created ✔";
    msg.classList.remove("hidden");
    renderAllViews();
  } catch (err) {
    msg.className = "alert-msg alert-error";
    msg.textContent = err.message;
    msg.classList.remove("hidden");
  }
});

function openResetModal(targetUid, displayName, isCandidate = false) {
  const isAr = getLang() === "ar";
  document.getElementById("resetTargetUid").value = targetUid;
  document.getElementById("resetModalTitle").textContent = targetUid === "ALL"
    ? (isAr ? "تصفير بيانات جميع المحاسبين" : "Reset Data for All Accountants")
    : (isAr ? `تصفير بيانات: ${displayName}` : `Reset Data: ${displayName}`);
  document.getElementById("resetMonthSelect").value = isCandidate ? "INTERVIEW" : getCurrentMonthKey();
  document.getElementById("resetScopeSelect").value = "ALL";
  document.getElementById("resetTypeSelect").value = isCandidate ? "exam" : "both";
  document.getElementById("resetDataModal").classList.remove("hidden");
}

document.getElementById("bulkResetBtn").addEventListener("click", () => {
  openResetModal("ALL", "", false);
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
    const isCand = emp.accountType === "candidate";
    const typeBadge = isCand
      ? `<span class="badge badge-candidate">${isAr ? "إنترفيو" : "Interview"}</span>`
      : `<span class="badge">${isAr ? "موظف حالي" : "Employee"}</span>`;
    const statusBadge = emp.active !== false
      ? `<span class="badge badge-ok">${isAr ? "نشط" : "Active"}</span>`
      : `<span class="badge badge-bad">${isAr ? "موقوف" : "Disabled"}</span>`;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${emp.name}</strong></td>
      <td>${emp.username}</td>
      <td>${typeBadge}</td>
      <td><span class="badge">${t(emp.level || "beginner")}</span></td>
      <td>${statusBadge}</td>
      <td class="flex gap-2" style="flex-wrap:wrap;">
        <button class="btn btn-sm edit-btn">${isAr ? "تعديل" : "Edit"}</button>
        ${!isCand ? `<button class="btn btn-sm btn-success unlock-btn">${isAr ? "فتح التقييم القادم" : "Unlock Next"}</button>` : ""}
        <button class="btn btn-sm btn-primary print-btn">PDF</button>
        <button class="btn btn-sm btn-danger reset-btn">${isAr ? "تصفير" : "Reset"}</button>
      </td>
    `;
    tr.querySelector(".edit-btn").onclick = () => {
      document.getElementById("editEmpUid").value = emp.uid;
      document.getElementById("editEmpName").value = emp.name;
      document.getElementById("editEmpAccountType").value = emp.accountType || "employee";
      document.getElementById("editEmpLevel").value = emp.level || "beginner";
      document.getElementById("editEmpActive").value = emp.active !== false ? "true" : "false";
      document.getElementById("editEmpModal").classList.remove("hidden");
    };
    const unlockBtn = tr.querySelector(".unlock-btn");
    if (unlockBtn) {
      unlockBtn.onclick = async () => {
        const ts = Date.now();
        await updateDoc(doc(db, "users", emp.uid), { cooldownBypassUntil: ts });
        emp.cooldownBypassUntil = ts;
        await writeAuditLog({
          uid: auth.currentUser.uid, username: adminProfile.username, role: "admin",
          action: "USER_EDIT", details: `Bypassed 7-day cooldown for ${emp.username}`
        });
        alert(isAr ? `تم فتح التقييم القادم للمحاسب (${emp.name}) فوراً!` : `Next assessment unlocked for ${emp.name}!`);
      };
    }
    tr.querySelector(".print-btn").onclick = () => {
      const mKey = document.getElementById("reportMonthSelect").value || getCurrentMonthKey();
      printAccountantFullReport(emp, mKey);
    };
    tr.querySelector(".reset-btn").onclick = () => openResetModal(emp.uid, emp.name, isCand);
    body.appendChild(tr);
  });
}

document.getElementById("closeEditEmpModal").addEventListener("click", () => {
  document.getElementById("editEmpModal").classList.add("hidden");
});

document.getElementById("saveEditEmpBtn").addEventListener("click", async () => {
  const uid = document.getElementById("editEmpUid").value;
  const name = document.getElementById("editEmpName").value.trim();
  const accountType = document.getElementById("editEmpAccountType").value;
  const level = document.getElementById("editEmpLevel").value;
  const active = document.getElementById("editEmpActive").value === "true";

  await updateDoc(doc(db, "users", uid), { name, accountType, level, active });
  const emp = employees.find(e => e.uid === uid);
  if (emp) { emp.name = name; emp.accountType = accountType; emp.level = level; emp.active = active; }

  await writeAuditLog({
    uid: auth.currentUser.uid, username: adminProfile.username, role: "admin",
    action: "USER_EDIT", details: `Updated ${emp?.username}: type=${accountType}, level=${level}, active=${active}`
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
    ? `الأسئلة النظرية المدمجة: ${totalBuiltIn} | المستوردة: ${totalCustom} (+ محرك سؤالين رقميين متغيرين)`
    : `Built-in Concepts: ${totalBuiltIn} | Custom/Imported: ${totalCustom} (+ 2 Dynamic Numerical Qs)`;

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

// ================= TAB 6: LECTURES MANAGER =================
document.getElementById("lecMode").addEventListener("change", (e) => {
  const isHtml = e.target.value === "html";
  document.getElementById("lecFileGroup").classList.toggle("hidden", !isHtml);
  document.getElementById("lecUrlGroup").classList.toggle("hidden", isHtml);
});

document.getElementById("addLectureForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const isAr = getLang() === "ar";
  const msg = document.getElementById("lecMsg");
  const btn = document.getElementById("saveLecBtn");
  const mode = document.getElementById("lecMode").value;
  const titleAr = document.getElementById("lecTitleAr").value.trim();
  const titleEn = document.getElementById("lecTitleEn").value.trim() || titleAr;
  const descAr = document.getElementById("lecDescAr").value.trim();
  const descEn = document.getElementById("lecDescEn").value.trim() || descAr;

  msg.classList.add("hidden");
  btn.disabled = true;

  try {
    const id = `l_${Date.now()}`;
    let url = "";

    if (mode === "html") {
      const file = document.getElementById("lecFileInput").files[0];
      if (!file) throw new Error(isAr ? "يرجى اختيار ملف المحاضرة (HTML) أولاً" : "Please select an HTML file first");
      const htmlText = await file.text();
      if (htmlText.length > 900000) throw new Error(isAr ? "حجم الملف كبير جداً" : "File size too large");
      await setDoc(doc(db, "settings", `lec_${id}`), { html: htmlText });
    } else {
      url = document.getElementById("lecUrlInput").value.trim();
      if (!url) throw new Error(isAr ? "يرجى إدخال رابط المحاضرة" : "Please enter the lecture URL");
    }

    lecturesList.push({ id, titleAr, titleEn, descAr, descEn, mode, url, createdAtMs: Date.now() });
    await setDoc(doc(db, "settings", "lectures"), { items: lecturesList });

    await writeAuditLog({
      uid: auth.currentUser.uid, username: adminProfile.username, role: "admin",
      action: "LECTURE_CHANGE", details: `Published lecture: ${titleAr} (${mode})`
    });

    e.target.reset();
    document.getElementById("lecFileGroup").classList.remove("hidden");
    document.getElementById("lecUrlGroup").classList.add("hidden");
    msg.className = "alert-msg alert-success";
    msg.textContent = isAr ? "تم نشر المحاضرة بنجاح وستظهر لجميع المحاسبين فوراً ✔" : "Lecture published ✔";
    msg.classList.remove("hidden");
    renderLecturesAdmin();
  } catch (err) {
    msg.className = "alert-msg alert-error";
    msg.textContent = err.message;
    msg.classList.remove("hidden");
  } finally {
    btn.disabled = false;
  }
});

function renderLecturesAdmin() {
  const isAr = getLang() === "ar";
  const body = document.getElementById("adminLecturesBody");
  body.innerHTML = "";

  lecturesList.forEach((lec, idx) => {
    const title = (isAr ? lec.titleAr : lec.titleEn) || lec.titleAr;
    const typeTxt = lec.mode === "html" ? (isAr ? "ملف تفاعلي / PDF" : "Interactive HTML") : (isAr ? "رابط خارجي" : "External Link");
    const dt = lec.createdAtMs ? new Date(lec.createdAtMs).toLocaleDateString() : "--";

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${idx + 1}</td>
      <td><strong>${title}</strong></td>
      <td><span class="badge">${typeTxt}</span></td>
      <td style="font-size:0.82rem;">${dt}</td>
      <td class="flex gap-2" style="flex-wrap:wrap;">
        <button class="btn btn-sm btn-primary prev-btn">${isAr ? "معاينة" : "Preview"}</button>
        <button class="btn btn-sm btn-danger del-btn">${isAr ? "حذف" : "Delete"}</button>
      </td>
    `;
    tr.querySelector(".prev-btn").onclick = async () => {
      if (lec.mode === "link" && lec.url) {
        window.open(lec.url, "_blank", "noopener");
      } else {
        const cSnap = await getDoc(doc(db, "settings", `lec_${lec.id}`));
        if (!cSnap.exists()) return alert("Not found");
        const win = window.open("", "_blank");
        if (win) {
          win.document.write(cSnap.data().html);
          win.document.close();
        }
      }
    };
    tr.querySelector(".del-btn").onclick = async () => {
      lecturesList.splice(idx, 1);
      await setDoc(doc(db, "settings", "lectures"), { items: lecturesList });
      if (lec.mode === "html") {
        try { await deleteDoc(doc(db, "settings", `lec_${lec.id}`)); } catch {}
      }
      await writeAuditLog({
        uid: auth.currentUser.uid, username: adminProfile.username, role: "admin",
        action: "LECTURE_CHANGE", details: `Deleted lecture: ${lec.titleAr}`
      });
      renderLecturesAdmin();
    };
    body.appendChild(tr);
  });
}

// ================= TAB 7: MONTHLY REPORT =================
document.getElementById("reportMonthSelect").addEventListener("change", renderMonthlyReport);

function computeMonthlyRows() {
  const monthKey = document.getElementById("reportMonthSelect").value || getCurrentMonthKey();
  return getRegularEmployees().map(emp => {
    const ex = allExams.filter(e => e.uid === emp.uid && e.monthKey === monthKey && e.status === "completed");
    const ev = allEvals.filter(e => e.uid === emp.uid && e.monthKey === monthKey);
    const quizAvg = ex.length ? ex.reduce((s, x) => s + Number(x.score), 0) / ex.length : 0;
    const behAvg = ev.length ? ev.reduce((s, x) => s + Number(x.totalScore), 0) / ev.length : 0;
    const finalScore = (quizAvg * 0.5) + (behAvg * 0.5);
    return {
      uid: emp.uid, empObj: emp, name: emp.name, level: emp.level || "beginner",
      quizAvg, behAvg, finalScore
    };
  }).sort((a, b) => b.finalScore - a.finalScore);
}

function renderMonthlyReport() {
  const rows = computeMonthlyRows();
  const monthKey = document.getElementById("reportMonthSelect").value || getCurrentMonthKey();
  const body = document.getElementById("reportTableBody");
  body.innerHTML = "";
  rows.forEach((r, i) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>#${i + 1}</strong></td>
      <td><strong>${r.name}</strong></td>
      <td><span class="badge">${t(r.level)}</span></td>
      <td>${r.quizAvg.toFixed(1)}% <span class="text-muted">(${(r.quizAvg * 0.5).toFixed(1)}/50)</span></td>
      <td>${r.behAvg.toFixed(1)}% <span class="text-muted">(${(r.behAvg * 0.5).toFixed(1)}/50)</span></td>
      <td><strong style="color:var(--brand-blue);">${r.finalScore.toFixed(2)}%</strong></td>
      <td><button class="btn btn-sm btn-primary">PDF</button></td>
    `;
    tr.querySelector("button").onclick = () => printAccountantFullReport(r.empObj, monthKey);
    body.appendChild(tr);
  });
}

document.getElementById("publishReportBtn").addEventListener("click", async () => {
  const showLeaderboard = document.getElementById("showLeaderboardToggle").checked;
  const monthKey = document.getElementById("reportMonthSelect").value || getCurrentMonthKey();
  const rows = computeMonthlyRows().map(({ uid, name, level, quizAvg, behAvg, finalScore }) => ({ uid, name, level, quizAvg, behAvg, finalScore }));
  await setDoc(doc(db, "settings", "general"), { showLeaderboard });
  await setDoc(doc(db, "settings", "leaderboard"), { monthKey, rows });

  const msg = document.getElementById("reportMsg");
  msg.className = "alert-msg alert-success";
  msg.textContent = getLang() === "ar" ? "تم اعتماد التقرير الشهري وتحديث إعدادات العرض ✔" : "Monthly report published ✔";
  msg.classList.remove("hidden");
});

document.getElementById("exportReportCsvBtn").addEventListener("click", () => {
  const monthKey = document.getElementById("reportMonthSelect").value || getCurrentMonthKey();
  const rows = computeMonthlyRows().map(({ name, level, quizAvg, behAvg, finalScore }) => ({
    Name: name, Level: level, QuizAvg: quizAvg.toFixed(2), PerformanceAvg: behAvg.toFixed(2), FinalScore: finalScore.toFixed(2)
  }));
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Monthly_Report");
  XLSX.writeFile(wb, `sarah_academy_report_${monthKey}.xlsx`);
});

// ================= TAB 8: AUDIT LOGS =================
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
