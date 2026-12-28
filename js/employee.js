import { auth, db, writeAuditLog } from "./firebase-config.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  setDoc,
  updateDoc,
  where
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { applyLanguage, applyTheme, getLang, getTheme, t } from "./i18n.js";
import { buildWeeklyExamQuestions } from "./questions-bank.js";

const EXAM_DURATION_SEC = 45 * 60; // 45 دقيقة
const WEEK_COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000; // 7 أيام بالمللي ثانية

let currentUser = null;
let userProfile = null;
let allMyExams = [];
let allMyEvals = [];
let activeExam = null;
let examTimerInterval = null;
let cooldownInterval = null;
let progressChart = null;
let questionLocked = false;

const LETTERS = {
  ar: ["أ", "ب", "ج", "د"],
  en: ["A", "B", "C", "D"]
};

const CATEGORIES = {
  income_statement: { ar: "قائمة الدخل", en: "Income Statement" },
  balance_sheet: { ar: "الميزانية العمومية", en: "Balance Sheet" },
  journal_entries: { ar: "القيود وميزان المراجعة", en: "Journal & Trial Balance" },
  cash_flow: { ar: "التدفقات النقدية", en: "Cash Flows" },
  cost_inventory: { ar: "المخزون والتكاليف والإهلاك", en: "Inventory, Cost & Depr." },
  tax_audit: { ar: "الضرائب والمخصصات والمراجعة", en: "Tax, Provisions & Audit" },
  general: { ar: "محاسبة عامة", en: "General Accounting" }
};

function getCurrentMonthKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function formatDuration(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function translateUIExtras() {
  const lang = getLang();
  const isAr = lang === "ar";
  if (userProfile) {
    document.getElementById("empNameDisplay").textContent = userProfile.name || userProfile.username;
    const lvlTxt = t(userProfile.level || "beginner");
    document.getElementById("empLevelDisplay").textContent = isAr ? `المستوى: ${lvlTxt}` : `Level: ${lvlTxt}`;
    document.getElementById("lobbyLevelBadge").textContent = lvlTxt;
  }
  document.getElementById("lobbyTitle").textContent = isAr ? "التقييم المحاسبي الأسبوعي" : "Weekly Accounting Assessment";
  document.getElementById("lobbyMonthLabel").textContent = isAr
    ? `دورة شهر: ${getCurrentMonthKey()} • أربعة تقييمات أسبوعية`
    : `Month Cycle: ${getCurrentMonthKey()} • 4 Weekly Assessments`;
  document.getElementById("autoSaveHint").textContent = isAr ? "يتم حفظ إجاباتك تلقائياً" : "Answers auto-saved";
  document.getElementById("backToLobbyBtn").textContent = isAr ? "العودة إلى لوحة التقييم" : "Back to Assessment Lobby";

  document.getElementById("lblKpiQuiz").textContent = isAr ? "متوسط الاختبارات (50%)" : "Quizzes Avg (50%)";
  document.getElementById("lblKpiBeh").textContent = isAr ? "متوسط السلوك (50%)" : "Behavior Avg (50%)";
  document.getElementById("lblKpiTotal").textContent = isAr ? "النتيجة الشهرية الإجمالية" : "Overall Monthly Score";
  document.getElementById("lblKpiTrend").textContent = isAr ? "معدل التحسن الأسبوعي" : "Weekly Improvement";
  document.getElementById("chartTitle").textContent = isAr ? "مقارنة الأداء الأسبوعي (الاختبار مقابل السلوك)" : "Weekly Performance Comparison (Quiz vs Behavior)";
  document.getElementById("weeklyCardsTitle").textContent = isAr ? "تفاصيل الأسابيع وملاحظات المدير" : "Weekly Breakdown & Manager Feedback";
  document.getElementById("leaderboardTitle").textContent = isAr ? "الترتيب العام للشهر" : "Monthly Leaderboard";
  document.getElementById("thName").textContent = isAr ? "المحاسب" : "Accountant";
  document.getElementById("thScore").textContent = isAr ? "النتيجة النهائية" : "Final Score";
}

// التهيئة الأولية للغة والثيم
applyLanguage(getLang());

document.getElementById("themeToggleBtn").addEventListener("click", () => {
  applyTheme(getTheme() === "light" ? "dark" : "light");
  if (!document.getElementById("tab-progress").classList.contains("hidden")) {
    renderProgressTab();
  }
});

document.getElementById("langToggleBtn").addEventListener("click", () => {
  applyLanguage(getLang() === "ar" ? "en" : "ar");
  translateUIExtras();
  renderLobby();
  if (activeExam && !document.getElementById("examStage").classList.contains("hidden")) {
    renderCurrentQuestion();
  }
  if (!document.getElementById("examResultBox").classList.contains("hidden") && activeExam) {
    showResultScreen(activeExam);
  }
  if (!document.getElementById("tab-progress").classList.contains("hidden")) {
    renderProgressTab();
  }
});

// التنقل بين التبويبات
document.querySelectorAll(".nav-btn[data-tab]").forEach(btn => {
  btn.addEventListener("click", () => {
    if (activeExam && activeExam.status === "in_progress") return; // منع المغادرة أثناء الامتحان
    const tab = btn.getAttribute("data-tab");
    document.querySelectorAll(".nav-btn[data-tab]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("tab-assessment").classList.toggle("hidden", tab !== "assessment");
    document.getElementById("tab-progress").classList.toggle("hidden", tab !== "progress");
    document.getElementById("pageHeaderTitle").textContent = t(tab === "assessment" ? "navAssessment" : "navMyProgress");
    if (tab === "progress") renderProgressTab();
  });
});

document.getElementById("logoutBtn").addEventListener("click", async () => {
  if (currentUser && userProfile) {
    await writeAuditLog({
      uid: currentUser.uid,
      username: userProfile.username,
      role: userProfile.role,
      action: "LOGOUT",
      details: "User signed out"
    });
  }
  await signOut(auth);
  window.location.href = "index.html";
});

// التحقق من الجلسة
onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "index.html";
    return;
  }
  currentUser = user;
  const snap = await getDoc(doc(db, "users", user.uid));
  if (!snap.exists() || snap.data().active === false) {
    await signOut(auth);
    window.location.href = "index.html";
    return;
  }
  userProfile = snap.data();
  if (userProfile.role === "admin") {
    window.location.href = "admin.html";
    return;
  }

  translateUIExtras();
  await loadEmployeeData();
});

async function loadEmployeeData() {
  const qExams = query(collection(db, "exams"), where("uid", "==", currentUser.uid));
  const examSnap = await getDocs(qExams);
  allMyExams = examSnap.docs.map(d => ({ docId: d.id, ...d.data() }));

  // لو في امتحان مفتوح وانتهى وقته أثناء إغلاق المتصفح يتم إغلاقه تلقائياً
  for (const ex of allMyExams) {
    if (ex.status === "in_progress") {
      const elapsed = Math.floor((Date.now() - ex.startedAtMs) / 1000);
      if (elapsed >= EXAM_DURATION_SEC) {
        ex.status = "completed";
        ex.completedAtMs = ex.startedAtMs + EXAM_DURATION_SEC * 1000;
        ex.timeSpentSec = EXAM_DURATION_SEC;
        ex.timedOut = true;
        await updateDoc(doc(db, "exams", ex.docId), {
          status: "completed",
          completedAtMs: ex.completedAtMs,
          timeSpentSec: EXAM_DURATION_SEC,
          timedOut: true
        });
      }
    }
  }

  const qEvals = query(collection(db, "evaluations"), where("uid", "==", currentUser.uid));
  const evalSnap = await getDocs(qEvals);
  allMyEvals = evalSnap.docs.map(d => ({ docId: d.id, ...d.data() }));

  renderLobby();
}

function renderLobby() {
  if (cooldownInterval) clearInterval(cooldownInterval);
  const lang = getLang();
  const isAr = lang === "ar";
  const monthKey = getCurrentMonthKey();

  const monthExams = allMyExams.filter(e => e.monthKey === monthKey);
  const inProgress = monthExams.find(e => e.status === "in_progress");

  // رسم بطاقات الأسابيع الأربعة
  const weeksGrid = document.getElementById("weeksGrid");
  weeksGrid.innerHTML = "";
  let nextWeek = null;

  for (let w = 1; w <= 4; w++) {
    const ex = monthExams.find(e => e.week === w);
    let statusBadge = `<span class="badge">${isAr ? "قادم" : "Upcoming"}</span>`;
    let scoreHtml = "--";

    if (ex && ex.status === "completed") {
      statusBadge = `<span class="badge badge-ok">${t("examDoneBadge")}</span>`;
      scoreHtml = `${ex.score} / 100`;
    } else if (ex && ex.status === "in_progress") {
      statusBadge = `<span class="badge badge-warn">${isAr ? "قيد التنفيذ" : "In Progress"}</span>`;
      scoreHtml = `${ex.score || 0} / 100`;
      if (!nextWeek) nextWeek = w;
    } else if (!nextWeek) {
      nextWeek = w;
    }

    weeksGrid.innerHTML += `
      <div class="kpi-card" style="box-shadow:none; background:var(--bg-elevated);">
        <div class="flex justify-between items-center">
          <span class="kpi-label">${t("week" + w)}</span>
          ${statusBadge}
        </div>
        <div class="kpi-val" style="font-size:1.35rem; margin-top:10px;">${scoreHtml}</div>
      </div>
    `;
  }

  const startBtn = document.getElementById("startExamBtn");
  const cooldownBox = document.getElementById("cooldownBox");
  cooldownBox.classList.add("hidden");

  if (inProgress) {
    startBtn.disabled = false;
    startBtn.textContent = t("resumeExam");
    startBtn.onclick = () => resumeExam(inProgress);
    return;
  }

  if (!nextWeek) {
    startBtn.disabled = true;
    startBtn.textContent = isAr ? "أتممت جميع التقييمات الأربعة لهذا الشهر ✔" : "All 4 Monthly Assessments Completed ✔";
    return;
  }

  // التحقق من شرط المرة الواحدة أسبوعياً (7 أيام من آخر تقييم مكتمل)
  const completedAll = allMyExams
    .filter(e => e.status === "completed" && e.completedAtMs)
    .sort((a, b) => b.completedAtMs - a.completedAtMs);

  const lastExam = completedAll[0];
  const bypassed = lastExam && userProfile.cooldownBypassUntil && userProfile.cooldownBypassUntil > lastExam.completedAtMs;

  if (lastExam && !bypassed) {
    const unlockAt = lastExam.completedAtMs + WEEK_COOLDOWN_MS;
    if (Date.now() < unlockAt) {
      startBtn.disabled = true;
      startBtn.textContent = isAr ? `التقييم (${t("week" + nextWeek)}) مغلق حتى انتهاء الأسبوع` : `${t("week" + nextWeek)} Locked Until Cooldown Ends`;
      cooldownBox.classList.remove("hidden");
      document.getElementById("cooldownTitle").textContent = isAr
        ? "يُسمح بأداء التقييم مرة واحدة كل أسبوع — الوقت المتبقي لفتح التقييم القادم:"
        : "Only one assessment is allowed per week — Next assessment unlocks in:";

      const updateCountdown = () => {
        const diff = unlockAt - Date.now();
        if (diff <= 0) {
          clearInterval(cooldownInterval);
          renderLobby();
          return;
        }
        const days = Math.floor(diff / (24 * 3600 * 1000));
        const hrs = Math.floor((diff % (24 * 3600 * 1000)) / (3600 * 1000));
        const mins = Math.floor((diff % (3600 * 1000)) / 60000);
        const secs = Math.floor((diff % 60000) / 1000);
        document.getElementById("cooldownTimer").textContent = isAr
          ? `${days} يوم : ${String(hrs).padStart(2, "0")} ساعة : ${String(mins).padStart(2, "0")} دقيقة : ${String(secs).padStart(2, "0")} ثانية`
          : `${days}d : ${String(hrs).padStart(2, "0")}h : ${String(mins).padStart(2, "0")}m : ${String(secs).padStart(2, "0")}s`;
      };
      updateCountdown();
      cooldownInterval = setInterval(updateCountdown, 1000);
      return;
    }
  }

  startBtn.disabled = false;
  startBtn.textContent = `${t("startExam")} — ${t("week" + nextWeek)}`;
  startBtn.onclick = () => startNewExam(monthKey, nextWeek);
}

async function startNewExam(monthKey, week) {
  const startBtn = document.getElementById("startExamBtn");
  startBtn.disabled = true;

  try {
    // جلب الأسئلة المضافة من المدير (Excel / Manual)
    const packsSnap = await getDocs(collection(db, "question_packs"));
    let customQuestions = [];
    packsSnap.forEach(d => {
      const data = d.data();
      if (Array.isArray(data.items)) customQuestions = customQuestions.concat(data.items);
    });

    // جمع معرفات الأسئلة السابقة لمنع التكرار
    const seenIds = [];
    allMyExams.forEach(ex => {
      if (Array.isArray(ex.questions)) {
        ex.questions.forEach(q => {
          if (!q.isDynamic) seenIds.push(q.id);
        });
      }
    });

    const questions = buildWeeklyExamQuestions({
      level: userProfile.level || "beginner",
      seenIds,
      customQuestions
    });

    const examId = `${currentUser.uid}_${monthKey}_w${week}`;
    const examObj = {
      docId: examId,
      uid: currentUser.uid,
      username: userProfile.username,
      name: userProfile.name || userProfile.username,
      level: userProfile.level || "beginner",
      monthKey,
      week,
      status: "in_progress",
      startedAtMs: Date.now(),
      questions,
      answers: [],
      score: 0
    };

    await setDoc(doc(db, "exams", examId), examObj);
    allMyExams.push(examObj);

    await writeAuditLog({
      uid: currentUser.uid,
      username: userProfile.username,
      role: "employee",
      action: "EXAM_START",
      details: `Started ${monthKey} Week ${week} (${userProfile.level})`
    });

    enterExamStage(examObj);
  } catch (err) {
    console.error(err);
    alert("Error starting exam: " + err.message);
    startBtn.disabled = false;
  }
}

function resumeExam(examObj) {
  enterExamStage(examObj);
}

function enterExamStage(examObj) {
  activeExam = examObj;
  questionLocked = false;
  document.getElementById("examLobby").classList.add("hidden");
  document.getElementById("examResultBox").classList.add("hidden");
  document.getElementById("examStage").classList.remove("hidden");

  startExamTimer();
  renderCurrentQuestion();
}

function startExamTimer() {
  if (examTimerInterval) clearInterval(examTimerInterval);
  const timerPill = document.getElementById("examTimerPill");

  const tick = () => {
    if (!activeExam || activeExam.status !== "in_progress") {
      clearInterval(examTimerInterval);
      return;
    }
    const elapsed = Math.floor((Date.now() - activeExam.startedAtMs) / 1000);
    const remaining = Math.max(0, EXAM_DURATION_SEC - elapsed);
    timerPill.textContent = `⏱ ${formatDuration(remaining)}`;
    timerPill.classList.toggle("urgent", remaining <= 300);

    if (remaining === 0) {
      clearInterval(examTimerInterval);
      finishExam(true);
    }
  };
  tick();
  examTimerInterval = setInterval(tick, 1000);
}

// تسجيل خروج الموظف من تبويب الامتحان في ملف LOG
document.addEventListener("visibilitychange", () => {
  if (document.hidden && activeExam && activeExam.status === "in_progress") {
    const qNum = (activeExam.answers?.length || 0) + 1;
    writeAuditLog({
      uid: currentUser.uid,
      username: userProfile.username,
      role: "employee",
      action: "TAB_SWITCH_DURING_EXAM",
      details: `Switched tab/window during Week ${activeExam.week} at Q#${qNum}`
    });
  }
});

function renderCurrentQuestion() {
  const lang = getLang();
  const qIndex = activeExam.answers.length;
  if (qIndex >= activeExam.questions.length) {
    finishExam(false);
    return;
  }

  const q = activeExam.questions[qIndex];
  const localized = q[lang] || q.ar;
  const catLabel = (CATEGORIES[q.category] && CATEGORIES[q.category][lang]) || q.category;

  document.getElementById("qMetaPill").textContent = `${t(activeExam.level || "beginner")} | ${catLabel}`;
  document.getElementById("qCounterPill").textContent = t("questionOf").replace("{n}", qIndex + 1);
  document.getElementById("scoreNowText").textContent = t("scoreNow").replace("{s}", activeExam.score || 0);
  document.getElementById("questionTextBox").textContent = localized.q;
  document.getElementById("instantFeedback").textContent = "";

  const grid = document.getElementById("optionsGrid");
  grid.innerHTML = "";
  const letters = LETTERS[lang];

  localized.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.className = "opt-btn";
    btn.innerHTML = `<span class="opt-letter">${letters[idx]}:</span> <span>${optText}</span>`;
    btn.addEventListener("click", () => handleSelectOption(idx, btn));
    grid.appendChild(btn);
  });

  renderLadder(qIndex);
}

function renderLadder(currentIdx) {
  const list = document.getElementById("ladderList");
  list.innerHTML = "";
  for (let i = 20; i >= 1; i--) {
    const idx = i - 1;
    const ans = activeExam.answers.find(a => a.qIndex === idx);
    let cls = "step-item";
    if (ans) {
      cls += ans.isCorrect ? " done-ok" : " done-bad";
    } else if (idx === currentIdx) {
      cls += " current";
    }
    list.innerHTML += `<div class="${cls}"><span>#${i}</span><span>${i * 5}</span></div>`;
  }
}

async function handleSelectOption(selectedIdx, clickedBtn) {
  if (questionLocked || !activeExam || activeExam.status !== "in_progress") return;
  questionLocked = true;

  const qIndex = activeExam.answers.length;
  const q = activeExam.questions[qIndex];
  const isCorrect = selectedIdx === q.correctIndex;

  const allBtns = document.querySelectorAll("#optionsGrid .opt-btn");
  allBtns.forEach(b => (b.disabled = true));

  if (isCorrect) {
    clickedBtn.classList.add("correct");
    document.getElementById("instantFeedback").textContent = t("correctToast");
  } else {
    clickedBtn.classList.add("wrong");
    if (allBtns[q.correctIndex]) allBtns[q.correctIndex].classList.add("correct");
    document.getElementById("instantFeedback").textContent = t("wrongToast");
  }

  activeExam.answers.push({ qIndex, selectedIndex: selectedIdx, isCorrect });
  activeExam.score = activeExam.answers.filter(a => a.isCorrect).length * 5;
  document.getElementById("scoreNowText").textContent = t("scoreNow").replace("{s}", activeExam.score);
  renderLadder(qIndex);

  try {
    await updateDoc(doc(db, "exams", activeExam.docId), {
      answers: activeExam.answers,
      score: activeExam.score
    });
  } catch (err) {
    console.error("Save answer error:", err);
  }

  setTimeout(() => {
    questionLocked = false;
    if (activeExam.answers.length >= activeExam.questions.length) {
      finishExam(false);
    } else {
      renderCurrentQuestion();
    }
  }, 1350);
}

async function finishExam(timedOut) {
  if (examTimerInterval) clearInterval(examTimerInterval);
  if (!activeExam || activeExam.status === "completed") return;

  const timeSpentSec = Math.min(EXAM_DURATION_SEC, Math.floor((Date.now() - activeExam.startedAtMs) / 1000));
  activeExam.status = "completed";
  activeExam.completedAtMs = Date.now();
  activeExam.timeSpentSec = timeSpentSec;
  activeExam.timedOut = timedOut;

  try {
    await updateDoc(doc(db, "exams", activeExam.docId), {
      status: "completed",
      completedAtMs: activeExam.completedAtMs,
      timeSpentSec,
      timedOut,
      answers: activeExam.answers,
      score: activeExam.score
    });

    await writeAuditLog({
      uid: currentUser.uid,
      username: userProfile.username,
      role: "employee",
      action: timedOut ? "EXAM_TIMEOUT" : "EXAM_COMPLETE",
      details: `${activeExam.monthKey} Week ${activeExam.week} • Score: ${activeExam.score}/100`
    });
  } catch (err) {
    console.error(err);
  }

  showResultScreen(activeExam);
}

function showResultScreen(examObj) {
  const lang = getLang();
  const isAr = lang === "ar";
  document.getElementById("examLobby").classList.add("hidden");
  document.getElementById("examStage").classList.add("hidden");
  document.getElementById("examResultBox").classList.remove("hidden");

  document.getElementById("finalScoreBig").textContent = `${examObj.score} / 100`;
  document.getElementById("finalTimeSpent").textContent = isAr
    ? `الوقت المستغرق: ${formatDuration(examObj.timeSpentSec || 0)}${examObj.timedOut ? " (انتهى الوقت وتم التسليم تلقائياً)" : ""}`
    : `Time Spent: ${formatDuration(examObj.timeSpentSec || 0)}${examObj.timedOut ? " (Auto-submitted on timeout)" : ""}`;

  const mistakesDiv = document.getElementById("mistakesList");
  mistakesDiv.innerHTML = "";

  const wrongItems = [];
  examObj.questions.forEach((q, idx) => {
    const ans = examObj.answers.find(a => a.qIndex === idx);
    if (!ans || !ans.isCorrect) {
      wrongItems.push({ q, idx, ans });
    }
  });

  if (wrongItems.length === 0) {
    mistakesDiv.innerHTML = `<div class="alert-msg alert-success">${t("noMistakes")}</div>`;
  } else {
    wrongItems.forEach(({ q, idx, ans }) => {
      const loc = q[lang] || q.ar;
      const pickedText = ans ? loc.options[ans.selectedIndex] : t("unanswered");
      const rightText = loc.options[q.correctIndex];
      mistakesDiv.innerHTML += `
        <div class="card" style="background:var(--bg-elevated); box-shadow:none; margin-bottom:12px;">
          <div style="font-weight:800; margin-bottom:8px;">#${idx + 1}: ${loc.q}</div>
          <div style="color:var(--danger); font-size:0.88rem; margin-bottom:4px;">✖ ${t("yourAns")}: ${pickedText}</div>
          <div style="color:var(--success); font-size:0.88rem; font-weight:700; margin-bottom:6px;">✔ ${t("correctAns")}: ${rightText}</div>
          ${loc.exp ? `<div class="text-muted" style="font-size:0.82rem;">💡 ${loc.exp}</div>` : ""}
        </div>
      `;
    });
  }
}

document.getElementById("backToLobbyBtn").addEventListener("click", () => {
  activeExam = null;
  document.getElementById("examResultBox").classList.add("hidden");
  document.getElementById("examLobby").classList.remove("hidden");
  renderLobby();
});

async function renderProgressTab() {
  const lang = getLang();
  const isAr = lang === "ar";
  const monthKey = getCurrentMonthKey();

  const mExams = allMyExams.filter(e => e.monthKey === monthKey && e.status === "completed");
  const mEvals = allMyEvals.filter(e => e.monthKey === monthKey);

  const quizScores = [1, 2, 3, 4].map(w => {
    const f = mExams.find(e => e.week === w);
    return f ? Number(f.score) : null;
  });
  const behScores = [1, 2, 3, 4].map(w => {
    const f = mEvals.find(e => e.week === w);
    return f ? Number(f.totalScore) : null;
  });

  const validQ = quizScores.filter(v => v !== null);
  const validB = behScores.filter(v => v !== null);
  const avgQ = validQ.length ? (validQ.reduce((a, b) => a + b, 0) / validQ.length) : null;
  const avgB = validB.length ? (validB.reduce((a, b) => a + b, 0) / validB.length) : null;

  document.getElementById("kpiQuizAvg").textContent = avgQ !== null ? `${avgQ.toFixed(1)}%` : "--";
  document.getElementById("kpiBehAvg").textContent = avgB !== null ? `${avgB.toFixed(1)}%` : "--";

  let totalMonthly = null;
  if (avgQ !== null && avgB !== null) totalMonthly = (avgQ * 0.5) + (avgB * 0.5);
  else if (avgQ !== null) totalMonthly = avgQ * 0.5;
  else if (avgB !== null) totalMonthly = avgB * 0.5;

  document.getElementById("kpiTotalAvg").textContent = totalMonthly !== null ? `${totalMonthly.toFixed(1)}%` : "--";

  // حساب التحسن بين آخر أسبوعين متاحين
  const combinedPerWeek = [0, 1, 2, 3].map(i => {
    if (quizScores[i] !== null && behScores[i] !== null) return (quizScores[i] + behScores[i]) / 2;
    return quizScores[i] ?? behScores[i] ?? null;
  }).filter(v => v !== null);

  if (combinedPerWeek.length >= 2) {
    const diff = combinedPerWeek[combinedPerWeek.length - 1] - combinedPerWeek[combinedPerWeek.length - 2];
    document.getElementById("kpiTrend").textContent = `${diff >= 0 ? "+" : ""}${diff.toFixed(1)}% ${diff >= 0 ? "↑" : "↓"}`;
  } else {
    document.getElementById("kpiTrend").textContent = "--";
  }

  // رسم بياني أسبوعي
  const ctx = document.getElementById("empProgressChart").getContext("2d");
  if (progressChart) progressChart.destroy();
  const textColor = getComputedStyle(document.documentElement).getPropertyValue("--text-main").trim();
  progressChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: [t("week1"), t("week2"), t("week3"), t("week4")],
      datasets: [
        {
          label: isAr ? "الاختبار المحاسبي" : "Accounting Quiz",
          data: quizScores,
          borderColor: "#2457cf",
          backgroundColor: "rgba(36, 87, 207, 0.15)",
          tension: 0.3,
          spanGaps: true
        },
        {
          label: isAr ? "السلوك والأداء" : "Behavior & Performance",
          data: behScores,
          borderColor: "#5ce1ca",
          backgroundColor: "rgba(92, 225, 202, 0.15)",
          tension: 0.3,
          spanGaps: true
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: { min: 0, max: 100, ticks: { color: textColor } },
        x: { ticks: { color: textColor } }
      },
      plugins: { legend: { labels: { color: textColor } } }
    }
  });

  // تفاصيل الأسابيع + ملاحظات المدير
  const detailsDiv = document.getElementById("weeklyDetailsList");
  detailsDiv.innerHTML = "";
  for (let w = 1; w <= 4; w++) {
    const ex = mExams.find(e => e.week === w);
    const ev = mEvals.find(e => e.week === w);
    const qTxt = ex ? `${ex.score} / 100` : (isAr ? "لم يتم الاختبار" : "Not taken");
    const bTxt = ev ? `${Number(ev.totalScore).toFixed(1)} / 100` : (isAr ? "بانتظار تقييم المدير" : "Pending manager eval");
    const comb = (ex && ev) ? `${((Number(ex.score) * 0.5) + (Number(ev.totalScore) * 0.5)).toFixed(1)}%` : "--";

    detailsDiv.innerHTML += `
      <div class="crit-row" style="flex-direction:column; align-items:stretch;">
        <div class="flex justify-between items-center" style="flex-wrap:wrap; gap:8px;">
          <strong>${t("week" + w)}</strong>
          <div class="flex gap-2" style="flex-wrap:wrap;">
            <span class="badge">${isAr ? "الاختبار" : "Quiz"}: ${qTxt}</span>
            <span class="badge">${isAr ? "السلوك" : "Behavior"}: ${bTxt}</span>
            <span class="badge badge-ok">${isAr ? "الإجمالي (50/50)" : "Combined"}: ${comb}</span>
          </div>
        </div>
        ${ev && ev.feedback ? `<div class="text-muted mt-2" style="background:var(--bg-card); padding:10px 12px; border-radius:8px; border:1px solid var(--border-color);">💬 ${ev.feedback}</div>` : ""}
      </div>
    `;
  }

  // التحقق من تفعيل عرض الترتيب العام من المدير
  const lbCard = document.getElementById("leaderboardCard");
  try {
    const setSnap = await getDoc(doc(db, "settings", "general"));
    const showLb = setSnap.exists() && setSnap.data().showLeaderboard === true;
    if (showLb) {
      const lbSnap = await getDoc(doc(db, "settings", "leaderboard"));
      if (lbSnap.exists() && Array.isArray(lbSnap.data().rows)) {
        const rows = lbSnap.data().rows;
        document.getElementById("leaderboardBody").innerHTML = rows.map((r, i) => `
          <tr style="${r.uid === currentUser.uid ? "font-weight:800; background:rgba(92,225,202,0.12);" : ""}">
            <td>#${i + 1}</td>
            <td>${r.name}</td>
            <td>${Number(r.finalScore).toFixed(2)}%</td>
          </tr>
        `).join("");
        lbCard.classList.remove("hidden");
      } else {
        lbCard.classList.add("hidden");
      }
    } else {
      lbCard.classList.add("hidden");
    }
  } catch {
    lbCard.classList.add("hidden");
  }
}