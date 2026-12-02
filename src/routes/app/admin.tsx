import { useLocale } from "@/lib/locale";
import { pageHead } from "@/lib/page-head";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { PageTitle, Stat } from "@/components/app-ui";
import { supabase } from "@/integrations/supabase/client";
import { useIsAdmin } from "@/lib/cloud";
import { deleteUser } from "@/lib/admin.functions";
import { ShieldAlert, Trash2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/app/admin")({ head: () => pageHead("Administrator", "VEXON — Administrator paneli."), component: Page });

function Page() {
  const { locale } = useLocale();
  const isAdmin = useIsAdmin();
  const L = locale === "ru"
    ? { title: "Админ-панель", denied: "Доступ только для администратора. Войдите в аккаунт администратора.", users: "Пользователи", active: "Активны за 7 дней", answers: "Ответы", name: "Имя", email: "Email", role: "Роль", grade: "Класс", xp: "XP", acc: "Точность", lessons: "Уроки", mistakes: "Ошибки", seen: "Последний вход", joined: "Регистрация", empty: "Пока никто не зарегистрировался.", loading: "Загрузка…" }
    : locale === "en"
    ? { title: "Admin panel", denied: "Admins only. Sign in with the admin account.", users: "Users", active: "Active in 7 days", answers: "Answers", name: "Name", email: "Email", role: "Role", grade: "Grade", xp: "XP", acc: "Accuracy", lessons: "Lessons", mistakes: "Mistakes", seen: "Last seen", joined: "Joined", empty: "No one has signed up yet.", loading: "Loading…" }
    : { title: "Admin panel", denied: "Faqat administrator uchun. Admin hisobi bilan kiring.", users: "Foydalanuvchilar", active: "7 kunda faol", answers: "Javoblar", name: "Ism", email: "Email", role: "Rol", grade: "Sinf", xp: "XP", acc: "Aniqlik", lessons: "Darslar", mistakes: "Xatolar", seen: "Oxirgi kirish", joined: "Ro‘yxatdan o‘tgan", empty: "Hali hech kim ro‘yxatdan o‘tmagan.", loading: "Yuklanmoqda…", del: "O‘chirish", confirm: "Bu foydalanuvchi butunlay o‘chiriladi. Davom etasizmi?", deleted: "Foydalanuvchi o‘chirildi", failed: "O‘chirib bo‘lmadi" };
  const Lru = { del: "Удалить", confirm: "Пользователь будет удалён навсегда. Продолжить?", deleted: "Пользователь удалён", failed: "Не удалось удалить" };
  const Len = { del: "Delete", confirm: "This user will be permanently deleted. Continue?", deleted: "User deleted", failed: "Could not delete" };
  if (locale === "ru") Object.assign(L, Lru);
  if (locale === "en") Object.assign(L, Len);
  const queryClient = useQueryClient();
  const del = useMutation({
    mutationFn: (userId: string) => deleteUser({ data: { userId } }),
    onSuccess: () => { toast.success(L.deleted); void queryClient.invalidateQueries({ queryKey: ["admin-profiles"] }); },
    onError: (e) => toast.error(e instanceof Error ? e.message : L.failed),
  });
  const q = useQuery({
    queryKey: ["admin-profiles"], enabled: isAdmin === true,
    queryFn: async () => { const { data, error } = await supabase.from("profiles").select("*").order("last_seen", { ascending: false }); if (error) throw error; return data; },
  });
  if (isAdmin === null) return <p className="text-muted-foreground">{L.loading}</p>;
  if (!isAdmin) return <div className="panel flex items-center gap-3 p-6"><ShieldAlert className="h-6 w-6 text-destructive" /><p>{L.denied}</p></div>;
  const rows = q.data ?? [];
  const week = Date.now() - 7 * 864e5;
  const fmt = (d: string) => new Date(d).toLocaleString(locale === "ru" ? "ru-RU" : locale === "en" ? "en-GB" : "uz-UZ", { dateStyle: "short", timeStyle: "short" });
  return <div className="space-y-8">
    <PageTitle title={L.title} />
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
      <Stat label={L.users} value={rows.length} />
      <Stat label={L.active} value={rows.filter((r) => new Date(r.last_seen).getTime() > week).length} />
      <Stat label={L.answers} value={rows.reduce((a, r) => a + r.answers_total, 0)} />
    </div>
    {q.isLoading ? <p className="text-muted-foreground">{L.loading}</p> : rows.length === 0 ? <p className="text-muted-foreground">{L.empty}</p> :
    <div className="panel overflow-x-auto">
      <table className="w-full min-w-[900px] text-sm">
        <thead className="text-left text-muted-foreground"><tr>{[L.name, L.email, L.role, L.grade, L.xp, L.acc, L.lessons, L.mistakes, L.seen, L.joined, ""].map((h) => <th key={h} className="p-3 font-semibold">{h}</th>)}</tr></thead>
        <tbody className="divide-y">{rows.map((r) => <tr key={r.id}>
          <td className="p-3 font-semibold">{r.name || "—"}</td><td className="p-3">{r.email}</td><td className="p-3">{r.app_role}</td><td className="p-3">{r.grade ?? "—"}</td>
          <td className="p-3 font-mono">{r.xp}</td><td className="p-3 font-mono">{r.answers_total ? Math.round((r.answers_correct / r.answers_total) * 100) + "%" : "—"}</td>
          <td className="p-3 font-mono">{r.lessons_completed}</td><td className="p-3 font-mono">{r.mistakes_open}</td><td className="p-3">{fmt(r.last_seen)}</td><td className="p-3">{fmt(r.created_at)}</td>
          <td className="p-3">
            <button
              className="btn btn-ghost px-2 text-destructive"
              aria-label={`${L.del}: ${r.email ?? r.id}`}
              title={L.del}
              disabled={del.isPending}
              onClick={() => { if (window.confirm(L.confirm)) del.mutate(r.id); }}
            ><Trash2 className="h-4 w-4" /></button>
          </td>
        </tr>)}</tbody>
      </table>
    </div>}
  </div>;
}
