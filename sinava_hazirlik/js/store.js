import { todayKey } from './utils.js';

const STORAGE_KEY = 'sh7-turkce-state-v1';

const DEFAULT_STATE = () => ({
  studentName: '',
  studentClass: '',
  topicsRead: {},          // { o1: true }
  practices: {},           // { 'o1-1': { done: true, correct: true, attempts: 1 } }
  exams: {},               // { 'meb-1': { answers: { qId: [part0, part1] }, rubric: { qId: { r1: true } }, completedAt: iso, elapsedSec: 0, score: 0 } }
  flashcards: {},          // { 'fc-1': 'known' | 'review' }
  quizHistory: [],         // [{ date, mode, correct, total, bestStreak }]
  writingDrafts: {},       // { 'kutuphane:email': { reason, body, savedAt } }
  xp: 0,
  streakDays: 0,
  lastStudyDay: ''
});

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE();
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_STATE(), ...parsed };
  } catch {
    return DEFAULT_STATE();
  }
}

let state = load();
const listeners = new Set();

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // depolama dolu veya kapalıysa sessizce devam
  }
  listeners.forEach((fn) => fn(state));
}

function touchStreakAndXp(points = 0) {
  const today = todayKey();
  if (state.lastStudyDay !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yKey = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
    state.streakDays = state.lastStudyDay === yKey ? state.streakDays + 1 : 1;
    state.lastStudyDay = today;
  }
  if (points > 0) state.xp += points;
}

export function getState() {
  return state;
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function setProfile(name, cls) {
  state.studentName = String(name ?? '').slice(0, 60);
  state.studentClass = String(cls ?? '').slice(0, 20);
  persist();
}

export function markTopicRead(outcomeId) {
  const isNew = !state.topicsRead[outcomeId];
  state.topicsRead[outcomeId] = true;
  touchStreakAndXp(isNew ? 15 : 0);
  persist();
}

export function recordPractice(practiceId, isCorrect) {
  const prev = state.practices[practiceId];
  const wasCorrect = Boolean(prev?.correct);
  state.practices[practiceId] = {
    done: true,
    correct: wasCorrect || Boolean(isCorrect),
    lastCorrect: Boolean(isCorrect),
    attempts: (prev?.attempts || 0) + 1
  };
  touchStreakAndXp(isCorrect && !wasCorrect ? 20 : 5);
  persist();
}

export function getExamState(examId) {
  if (!state.exams[examId]) {
    state.exams[examId] = {
      answers: {},
      rubric: {},
      completedAt: null,
      elapsedSec: 0,
      score: 0
    };
  }
  return state.exams[examId];
}

export function saveExamAnswer(examId, questionId, partIndex, value) {
  const ex = getExamState(examId);
  if (!ex.answers[questionId]) ex.answers[questionId] = [];
  ex.answers[questionId][partIndex] = value;
  touchStreakAndXp(0);
  persist();
}

export function toggleExamRubric(examId, questionId, rubricId, checked, examDef) {
  const ex = getExamState(examId);
  if (!ex.rubric[questionId]) ex.rubric[questionId] = {};
  ex.rubric[questionId][rubricId] = checked;
  ex.score = calcExamScore(examDef, ex);
  touchStreakAndXp(0);
  persist();
  return ex.score;
}

export function finishExam(examId, elapsedSec, examDef) {
  const ex = getExamState(examId);
  const firstTime = !ex.completedAt;
  ex.completedAt = new Date().toISOString();
  ex.elapsedSec = elapsedSec;
  ex.score = calcExamScore(examDef, ex);
  touchStreakAndXp(firstTime ? 60 : 10);
  persist();
  return ex.score;
}

export function calcExamScore(examDef, examState) {
  if (!examDef || !examState) return 0;
  let total = 0;
  for (const q of examDef.questions) {
    const qRub = examState.rubric?.[q.id] || {};
    for (const r of q.rubric) {
      if (qRub[r.id]) total += r.pts;
    }
  }
  return total;
}

export function setFlashcardStatus(cardId, status) {
  const prev = state.flashcards[cardId];
  state.flashcards[cardId] = status;
  touchStreakAndXp(prev !== status && status === 'known' ? 8 : 0);
  persist();
}

export function recordQuizResult(result) {
  state.quizHistory.unshift({
    date: new Date().toISOString(),
    ...result
  });
  state.quizHistory = state.quizHistory.slice(0, 20);
  touchStreakAndXp(result.correct * 5);
  persist();
}

export function saveWritingDraft(key, draft) {
  state.writingDrafts[key] = { ...draft, savedAt: new Date().toISOString() };
  touchStreakAndXp(0);
  persist();
}

export function resetAllData() {
  state = DEFAULT_STATE();
  try { localStorage.removeItem(STORAGE_KEY); } catch {}
  listeners.forEach((fn) => fn(state));
}

export function computeBadges(allPractices, allExams, allCards) {
  const s = state;
  const topicsDone = Object.keys(s.topicsRead).length;
  const practCorrect = Object.values(s.practices).filter((p) => p.correct).length;
  const examsDone = allExams.filter((ex) => s.exams[ex.id]?.completedAt).length;
  const cardsKnown = allCards.filter((c) => s.flashcards[c.id] === 'known').length;
  const writingSaved = Object.values(s.writingDrafts).some((d) => (d?.body || '').trim().length >= 40);
  const topExam = allExams.reduce((mx, ex) => Math.max(mx, s.exams[ex.id]?.score || 0), 0);

  return [
    { id: 'b-reader', icon: '📖', title: 'Konu Kâşifi', desc: '7 kazanım kartının tamamını oku', earned: topicsDone >= 7 },
    { id: 'b-pract10', icon: '🧩', title: 'Pratik Yolcusu', desc: 'En az 10 alıştırmayı doğru çöz', earned: practCorrect >= 10 },
    { id: 'b-pract25', icon: '🔥', title: 'Tuzak Avcısı', desc: 'En az 25 alıştırmayı doğru çöz', earned: practCorrect >= 25 },
    { id: 'b-practAll', icon: '🏆', title: 'Etkinlik Ustası', desc: `${allPractices.length} alıştırmanın tamamını bitir`, earned: practCorrect >= allPractices.length },
    { id: 'b-writer', icon: '✍️', title: 'Saygılı Kalem', desc: 'Yazma Atölyesinde tam bir taslak oluştur', earned: writingSaved },
    { id: 'b-exam1', icon: '📝', title: 'İlk Prova', desc: 'Bir yazılı provasını tamamla', earned: examsDone >= 1 },
    { id: 'b-examAll', icon: '🎯', title: 'Dörtte Dört', desc: '4 yazılı provasının tamamını bitir', earned: examsDone >= allExams.length },
    { id: 'b-90', icon: '⭐', title: 'Yıldız Puan', desc: 'Bir denemede 90+ puan değerlendirmeye ulaş', earned: topExam >= 90 },
    { id: 'b-cards', icon: '🃏', title: 'Hafıza Şampiyonu', desc: '25+ flashcard’ı “Biliyorum” olarak işaretle', earned: cardsKnown >= 25 },
    { id: 'b-quiz', icon: '⚡', title: 'Hızlı Düşünen', desc: 'En az 1 süreli mini quiz tamamla', earned: s.quizHistory.length >= 1 }
  ];
}
