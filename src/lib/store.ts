/**
 * DEMO STATE LAYER — everything persists to localStorage on this device only.
 * Not production-secure. In production replace with a backend service
 * (see src/lib/api.ts) with hashed passwords, server sessions and RLS.
 */
import { useSyncExternalStore } from "react";
import { qById, questions, type Answer, type Question, lessonById, pathStages } from "@/data/content";

export type Role = "student" | "teacher" | "parent" | "admin";
export type User = { id: string; email: string; name: string; role: Role; demo: boolean; grade?: string; interests: string[]; goal?: string; weekly?: number; avatar: string; onboarded: boolean };
export type EventT = { t: "quiz" | "lesson" | "review" | "code" | "vocab" | "tutor" | "arena"; d: string; xp: number; meta?: string; correct?: number; total?: number };
export type Attempt = { id: string; d: string; source: string; items: { qid: string; topic: string; ok: boolean }[] };
export type Mistake = { id: string; qid: string; given: string; d: string; status: "new" | "reviewed" | "corrected" };
export type Task = { id: string; title: string; due: string; done: boolean };
export type TQuiz = { id: string; title: string; level: number; questions: { q: string; options: string[]; answer: number }[] };
export type Assignment = { id: string; title: string; due: string; quizId?: string; completed: number };

export type State = {
  user: User | null;
  accounts: { email: string; hash: string; user: User }[];
  theme: "dark" | "light";
  events: EventT[];
  attempts: Attempt[];
  mistakes: Mistake[];
  completed: string[];
  saved: { id: string; title: string; body: string; d: string }[];
  savedWords: string[];
  tasks: Task[];
  tquizzes: TQuiz[];
  assignments: Assignment[];
  plans: { id: string; title: string; objective: string; steps: string[] }[];
  arenaBest: Record<string, number>;
  privacy: { hideRank: boolean; publicProfile: boolean; notifications: boolean };
  plan: "free" | "plus" | "teacher" | "institution";
};

const KEY = "it-avlod-demo-v1";
const LEGACY_KEY = "ziyo-ai-demo-v1";
const initial: State = {
  user: null, accounts: [], theme: "dark", events: [], attempts: [], mistakes: [], completed: [], saved: [], savedWords: [],
  tasks: [], tquizzes: [], assignments: [], plans: [], arenaBest: {},
  privacy: { hideRank: false, publicProfile: false, notifications: true }, plan: "free",
};

let state: State = initial;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY) ?? localStorage.getItem(LEGACY_KEY);
    if (raw) { const parsed = JSON.parse(raw); state = { ...initial, ...parsed, privacy: { ...initial.privacy, ...parsed.privacy } }; localStorage.setItem(KEY, raw); }
  } catch { /* ignore corrupt demo data */ }
}
function persist() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage full */ }
}
export function setState(fn: (s: State) => State) {
  load();
  state = fn(state);
  persist();
  listeners.forEach((l) => l());
}
export function getState() { load(); return state; }
export function subscribe(cb: () => void) { listeners.add(cb); return () => { listeners.delete(cb); }; }

export function useStore<T>(sel: (s: State) => T): T {
  return useSyncExternalStore(
    (cb) => { listeners.add(cb); return () => listeners.delete(cb); },
    () => sel(getState()),
    () => sel(initial),
  );
}

const uid = () => Math.random().toString(36).slice(2, 10);
export const today = () => new Date().toISOString().slice(0, 10);
const daysAgo = (n: number) => new Date(Date.now() - n * 864e5).toISOString();

/* ---------- answer checking (deterministic) ---------- */
const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, "").replace(",", ".");
export function isCorrect(q: Question, a: Answer): boolean {
  if (a === undefined) return false;
  switch (q.type) {
    case "mc": case "code": return a === q.answer;
    case "tf": return a === q.answer;
    case "short": return typeof a === "string" && q.accept.map(norm).includes(norm(a));
    case "order": return Array.isArray(a) && a.every((v, i) => v === i) && a.length === q.steps.length;
    case "match": return Array.isArray(a) && a.length === q.pairs.length && a.every((v, i) => v === i);
  }
}
export function describeAnswer(q: Question, a: Answer): string {
  if (a === undefined) return "Javob berilmagan";
  if (q.type === "mc" || q.type === "code") return q.options[a as number] ?? "—";
  if (q.type === "tf") return a ? "To‘g‘ri" : "Noto‘g‘ri";
  if (q.type === "short") return String(a);
  if (q.type === "order") return (a as number[]).map((i) => q.steps[i]).join(" → ");
  if (q.type !== "match") return "—";
  return (a as number[]).map((r, l) => `${q.pairs[l]?.[0] ?? '—'}–${q.pairs[r]?.[1] ?? '—'}`).join(", ");
}
export function correctText(q: Question): string {
  if (q.type === "mc" || q.type === "code") return q.options[q.answer] ?? "—";
  if (q.type === "tf") return q.answer ? "To‘g‘ri" : "Noto‘g‘ri";
  if (q.type === "short") return q.accept[0] ?? "—";
  if (q.type === "order") return q.steps.join(" → ");
  if (q.type !== "match") return "—";
  return q.pairs.map((p) => `${p[0]}–${p[1]}`).join(", ");
}

/* ---------- actions ---------- */
export function recordAttempt(qs: Question[], answers: Answer[], source: string) {
  const items = qs.map((q, i) => ({ qid: q.id, topic: q.topic, ok: isCorrect(q, answers[i]) }));
  const correct = items.filter((i) => i.ok).length;
  setState((s) => {
    const newMistakes: Mistake[] = items
      .map((it, i) => ({ it, i }))
      .filter(({ it }) => !it.ok)
      .filter(({ it }) => !s.mistakes.some((m) => m.qid === it.qid && m.status !== "corrected"))
      .flatMap(({ it, i }) => { const q = qs[i]; return q ? [{ id: uid(), qid: it.qid, given: describeAnswer(q, answers[i]), d: new Date().toISOString(), status: "new" as const }] : []; });
    return {
      ...s,
      attempts: [...s.attempts, { id: uid(), d: new Date().toISOString(), source, items }],
      mistakes: [...newMistakes, ...s.mistakes],
      // XP rewards effort (10 per attempt) + accuracy (5 per correct)
      events: [...s.events, { t: source.startsWith("arena") ? "arena" : "quiz", d: new Date().toISOString(), xp: 10 + correct * 5, meta: source, correct, total: qs.length }],
    };
  });
  return { correct, total: qs.length, items };
}
export function logEvent(t: EventT["t"], xp: number, meta?: string) {
  setState((s) => ({ ...s, events: [...s.events, { t, d: new Date().toISOString(), xp, ...(meta === undefined ? {} : { meta }) }] }));
}
export function completeLesson(id: string) {
  setState((s) => s.completed.includes(id) ? s : ({ ...s, completed: [...s.completed, id], events: [...s.events, { t: "lesson", d: new Date().toISOString(), xp: 30, meta: id }] }));
}
export function isUnlocked(id: string, completed: string[]) {
  const l = lessonById(id);
  return !!l && l.requires.every((r) => completed.includes(r));
}
export function setMistake(id: string, status: Mistake["status"]) {
  const current = getState().mistakes.find(m => m.id === id);
  if (!current || current.status === status || current.status === "corrected") return;
  setState((s) => ({ ...s, mistakes: s.mistakes.map((m) => m.id === id ? { ...m, status } : m), events: [...s.events, { t: "review", d: new Date().toISOString(), xp: status === "corrected" ? 20 : 5, meta: id }] }));
}

/* ---------- derived metrics ---------- */
export function topicStats(s: Pick<State, "attempts">) {
  const map: Record<string, { ok: number; total: number; recent: boolean[] }> = {};
  for (const a of s.attempts) for (const it of a.items) {
    const m = (map[it.topic] ??= { ok: 0, total: 0, recent: [] });
    m.total++; if (it.ok) m.ok++; m.recent.push(it.ok);
  }
  return map;
}
/** Mastery estimate 0-100: accuracy weighted toward the last 5 answers. Needs ≥2 answers. */
export function mastery(st?: { ok: number; total: number; recent: boolean[] }) {
  if (!st || st.total < 1) return null;
  const last = st.recent.slice(-5);
  const recentAcc = last.filter(Boolean).length / last.length;
  return Math.round((0.4 * (st.ok / st.total) + 0.6 * recentAcc) * 100);
}
export function xpOf(events: EventT[]) { return events.reduce((a, e) => a + e.xp, 0); }
export function streakOf(events: EventT[]) {
  const days = new Set(events.map((e) => e.d.slice(0, 10)));
  let n = 0;
  for (let i = 0; ; i++) {
    const d = new Date(Date.now() - i * 864e5).toISOString().slice(0, 10);
    if (days.has(d)) n++; else if (i > 0) break; // today may be empty without breaking streak
    if (i > 365) break;
  }
  return n;
}
export function weekActivity(events: EventT[]) {
  const names = ["Ya", "Du", "Se", "Ch", "Pa", "Ju", "Sh"];
  return Array.from({ length: 7 }, (_, k) => {
    const dt = new Date(Date.now() - (6 - k) * 864e5);
    const key = dt.toISOString().slice(0, 10);
    const ev = events.filter((e) => e.d.slice(0, 10) === key);
    return { day: names[dt.getDay()], faollik: ev.length, xp: ev.reduce((a, e) => a + e.xp, 0) };
  });
}
export function missions(s: State) {
  const t = today();
  const td = s.events.filter((e) => e.d.slice(0, 10) === t);
  const quizQs = td.filter((e) => e.t === "quiz").reduce((a, e) => a + (e.total ?? 0), 0);
  return [
    { id: "quiz", label: "5 ta mashq bajar", progress: Math.min(quizQs, 5), goal: 5, to: "/app/testlar", xp: 40 },
    { id: "lesson", label: "Yangi mavzu o‘rgan", progress: Math.min(td.filter((e) => e.t === "lesson").length, 1), goal: 1, to: "/app/yol", xp: 30 },
    { id: "review", label: "2 ta xatoni ko‘rib chiq", progress: Math.min(td.filter((e) => e.t === "review").length, 2), goal: 2, to: "/app/xatolar", xp: 25 },
    { id: "vocab", label: "Ingliz lug‘atini mashq qil", progress: Math.min(td.filter((e) => e.t === "vocab").length, 1), goal: 1, to: "/app/lugat", xp: 15 },
    { id: "code", label: "Dasturlash topshirig‘i", progress: Math.min(td.filter((e) => e.t === "code").length, 1), goal: 1, to: "/app/kod", xp: 20 },
  ];
}
export function achievements(s: State) {
  const answered = s.attempts.reduce((a, x) => a + x.items.length, 0);
  const st = topicStats(s);
  const mastered = Object.values(st).some((v) => v.total >= 3 && (mastery(v) ?? 0) >= 80);
  return [
    { id: "first", icon: "🌱", title: "Birinchi dars", desc: "Birinchi darsni yakunlang", done: s.completed.length >= 1 },
    { id: "five", icon: "✋", title: "Beshta mashq", desc: "5 ta savolga javob bering", done: answered >= 5 },
    { id: "streak", icon: "🔥", title: "Muntazam o‘qish", desc: "3 kun ketma-ket o‘rganing", done: streakOf(s.events) >= 3 },
    { id: "review", icon: "🔍", title: "Xato tahlili", desc: "Bitta xatoni tuzating", done: s.mistakes.some((m) => m.status === "corrected") },
    { id: "master", icon: "🏆", title: "Mavzu o‘zlashtirildi", desc: "Bir mavzuda 80%+ baho", done: mastered },
    { id: "path", icon: "🧭", title: "Yo‘l bosqichi", desc: "Boshlang‘ich bosqichni tugating", done: pathStages[0]?.lessons.every((l) => s.completed.includes(l)) ?? false },
  ];
}

/* ---------- auth (DEMO ONLY) ---------- */
async function sha256(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("ziyo-demo-salt:" + text));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
export async function register(email: string, password: string, name: string, role: Role) {
  const s = getState();
  email = email.trim().toLowerCase();
  if (s.accounts.some((a) => a.email.toLowerCase() === email)) throw new Error("Bu email bilan hisob mavjud");
  const user: User = { id: uid(), email, name, role, demo: false, interests: [], avatar: "🦉", onboarded: false };
  const hash = await sha256(password);
  setState((st) => ({ ...st, accounts: [...st.accounts, { email, hash, user }], user }));
  return user;
}
export async function login(email: string, password: string) {
  const s = getState();
  const acc = s.accounts.find((a) => a.email.toLowerCase() === email.trim().toLowerCase());
  if (!acc || acc.hash !== (await sha256(password))) throw new Error("Email yoki parol noto‘g‘ri");
  setState((st) => ({ ...st, user: acc.user }));
  return acc.user;
}
export function updateUser(patch: Partial<User>) {
  setState((s) => { const user = s.user; if (!user) return s; return { ...s, user: { ...user, ...patch }, accounts: s.accounts.map((a) => a.email === user.email ? { ...a, user: { ...a.user, ...patch } } : a) }; });
}
export function logout() { setState((s) => ({ ...s, user: null })); }

const demoNames: Record<Role, string> = { student: "Malika", teacher: "Nodira opa", parent: "Akmal aka", admin: "Admin" };
export function demoLogin(role: Role) {
  setState((s) => {
    const user: User = { id: "demo-" + role, email: `${role}@demo.itavlod`, name: demoNames[role], role, demo: true, grade: "8-sinf", interests: ["matematika", "ingliz", "dasturlash"], goal: "DTMga tayyorlanish", weekly: 5, avatar: role === "teacher" ? "📚" : role === "parent" ? "🌟" : "🦉", onboarded: true };
    const seeded = s.attempts.length > 0 ? {} : seedHistory();
    return { ...s, ...seeded, user };
  });
}
/** Small, labeled demo learning history so judges see a populated dashboard. */
function seedHistory(): Partial<State> {
  const mk = (ids: string[], oks: boolean[], d: number): Attempt => ({ id: uid(), d: daysAgo(d), source: "demo-tarix", items: ids.flatMap((id, i) => { const q = qById(id); return q ? [{ qid: id, topic: q.topic, ok: oks[i] ?? false }] : []; }) });
  const attempts = [
    mk(["k1", "k3", "k4"], [false, true, true], 5),
    mk(["t1", "t2", "t4"], [true, false, false], 4),
    mk(["l2", "l3"], [true, false], 3),
    mk(["g1", "g2"], [true, true], 2),
    mk(["d1", "d3", "m1"], [true, true, true], 1),
  ];
  const events: EventT[] = attempts.map((a) => ({ t: "quiz", d: a.d, xp: 10 + a.items.filter((i) => i.ok).length * 5, correct: a.items.filter((i) => i.ok).length, total: a.items.length, meta: "demo-tarix" }));
  events.push({ t: "lesson", d: daysAgo(5), xp: 30, meta: "kasrlar-1" }, { t: "lesson", d: daysAgo(3), xp: 30, meta: "ingliz-1" }, { t: "vocab", d: daysAgo(2), xp: 10 });
  const mistakes: Mistake[] = [
    { id: uid(), qid: "k1", given: "2/6", d: daysAgo(5), status: "new" },
    { id: uid(), qid: "t2", given: "15", d: daysAgo(4), status: "new" },
    { id: uid(), qid: "t4", given: "28", d: daysAgo(4), status: "reviewed" },
    { id: uid(), qid: "l3", given: "go", d: daysAgo(3), status: "new" },
  ];
  return {
    attempts, events, mistakes, completed: ["kasrlar-1", "ingliz-1"],
    tasks: [
      { id: uid(), title: "Tenglamalar mavzusini takrorlash", due: daysAgo(-1).slice(0, 10), done: false },
      { id: uid(), title: "10 ta yangi inglizcha so‘z", due: daysAgo(-2).slice(0, 10), done: false },
      { id: uid(), title: "Pifagor teoremasi mashqlari", due: daysAgo(1).slice(0, 10), done: true },
    ],
    assignments: [{ id: uid(), title: "Kasrlar bo‘yicha uy vazifasi", due: daysAgo(-3).slice(0, 10), completed: 4 }],
  };
}
export function resetDemo() { setState((s) => ({ ...initial, theme: s.theme })); }
export const allQuestions = questions;
