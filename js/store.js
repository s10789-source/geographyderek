import { hkToday } from "./ui.js?v=2";

const KEY = "syss_geog_state_v1";

function defaults() {
  return {
    attempts: [],       // { id, title, mode, createdAt, qIds, answers, score, total, bonus, pts, results: {qid: bool} }
    likes: [],          // [qid]
    explainRead: [],    // [cardId]
    explainDailyDate: "",
    points: 0,
    activityDays: [],   // ["YYYY-MM-DD"]
    selectedModules: ["C1","C2","C3","C4","C5","C6","C7","E1","E2","E3","E4"],
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaults();
    return { ...defaults(), ...JSON.parse(raw) };
  } catch (e) {
    return defaults();
  }
}

export function saveState(s) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
}

function recordDay(s) {
  const today = hkToday();
  if (!s.activityDays.includes(today)) s.activityDays.push(today);
}

export function addAttempt({ title, mode, questions, answers }) {
  const s = loadState();
  let score = 0;
  const results = {};
  for (const q of questions) {
    const ok = answers[q.id] === q.answer;
    results[q.id] = ok;
    if (ok) score++;
  }
  const total = questions.length;
  const pct = total ? (score / total) * 100 : 0;
  let bonus = 0;
  if (total >= 5 && pct >= 90) bonus = 500;
  else if (total >= 5 && pct >= 75) bonus = 200;
  const pts = score * 100 + bonus;
  const attempt = {
    id: `att_${Date.now()}`,
    title,
    mode,
    createdAt: new Date().toISOString(),
    qIds: questions.map((q) => q.id),
    answers: { ...answers },
    results,
    score,
    total,
    bonus,
    pts,
  };
  s.attempts.unshift(attempt);
  s.points += pts;
  recordDay(s);
  saveState(s);
  return attempt;
}

export function getMistakeIds() {
  const s = loadState();
  const latest = {};
  // attempts are newest-first, so first seen per qId is the latest outcome
  for (const a of s.attempts) {
    for (const qid of a.qIds) {
      if (!(qid in latest)) latest[qid] = !!a.results[qid];
    }
  }
  return Object.entries(latest).filter(([, ok]) => !ok).map(([id]) => id);
}

export function toggleLike(qid) {
  const s = loadState();
  const idx = s.likes.indexOf(qid);
  if (idx >= 0) s.likes.splice(idx, 1);
  else s.likes.push(qid);
  saveState(s);
  return idx < 0;
}

export function markExplainRead(cardId, isDaily = false) {
  const s = loadState();
  let earned = 0;
  if (!s.explainRead.includes(cardId)) s.explainRead.push(cardId);
  const today = hkToday();
  if (isDaily && s.explainDailyDate !== today) {
    s.explainDailyDate = today;
    s.points += 300;
    earned = 300;
  }
  recordDay(s);
  saveState(s);
  return earned;
}

export function setSelectedModules(ids) {
  const s = loadState();
  s.selectedModules = ids;
  saveState(s);
}

export function getStatsByIssue(questions) {
  const s = loadState();
  const qMap = Object.fromEntries(questions.map((q) => [q.id, q]));
  const map = {};
  for (const a of s.attempts) {
    for (const qid of a.qIds) {
      const q = qMap[qid];
      if (!q) continue;
      if (!map[q.issue]) map[q.issue] = { issue: q.issue, right: 0, total: 0 };
      map[q.issue].total++;
      if (a.results[qid]) map[q.issue].right++;
    }
  }
  return Object.values(map).sort((x, y) => (x.right / x.total) - (y.right / y.total));
}

export function resetAllData() {
  try { localStorage.removeItem(KEY); } catch (e) {}
}
