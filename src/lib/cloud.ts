import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { getState, setState, topicStats, xpOf, type Role, type User } from "@/lib/store";

/** Real account layer (Lovable Cloud). Learning data still lives on the device; a summary is synced to the profile. */
export async function cloudSignUp(email: string, password: string, name: string, role: Role) {
  const { error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin, data: { name, role } } });
  if (error) throw new Error(error.message);
}

export async function cloudSignIn(email: string, password: string): Promise<User> {
  const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim().toLowerCase(), password });
  if (error || !data.user) throw new Error(error?.message.includes("confirm") ? "Emailingizni tasdiqlang (pochtangizga xat yuborildi)" : "Email yoki parol noto‘g‘ri");
  const m = data.user.user_metadata as { name?: string; role?: Role };
  const existing = getState().accounts.find((a) => a.email === data.user.email)?.user;
  const user: User = existing ?? { id: data.user.id, email: data.user.email ?? email, name: m.name ?? "", role: m.role ?? "student", demo: false, interests: [], avatar: "🦉", onboarded: false };
  setState((s) => ({ ...s, user }));
  return user;
}

export async function cloudSignOut() { await supabase.auth.signOut(); }

let timer: ReturnType<typeof setTimeout> | undefined;
export async function syncProgress() {
  const { data } = await supabase.auth.getUser();
  const s = getState();
  if (!data.user || !s.user || s.user.demo) return;
  const items = s.attempts.flatMap((a) => a.items);
  void topicStats;
  await supabase.from("profiles").update({
    name: s.user.name, app_role: s.user.role, grade: s.user.grade ?? null, goal: s.user.goal ?? null,
    xp: xpOf(s.events), lessons_completed: s.completed.length, answers_total: items.length,
    answers_correct: items.filter((i) => i.ok).length, mistakes_open: s.mistakes.filter((x) => x.status !== "corrected").length,
    last_seen: new Date().toISOString(),
  }).eq("id", data.user.id);
}
export function scheduleSync() { clearTimeout(timer); timer = setTimeout(() => { void syncProgress(); }, 1500); }

export function useIsAdmin() {
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  useEffect(() => {
    let alive = true;
    const check = async () => {
      const { data } = await supabase.auth.getUser();
      if (!data.user) { if (alive) setIsAdmin(false); return; }
      const { data: ok } = await supabase.rpc("has_role", { _user_id: data.user.id, _role: "admin" });
      if (alive) setIsAdmin(!!ok);
    };
    void check();
    const { data: sub } = supabase.auth.onAuthStateChange((e) => { if (e === "SIGNED_IN" || e === "SIGNED_OUT") void check(); });
    return () => { alive = false; sub.subscription.unsubscribe(); };
  }, []);
  return isAdmin;
}
