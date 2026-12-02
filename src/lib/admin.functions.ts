import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

/** Admin-only: permanently delete a user account (profile and roles cascade). */
export const deleteUser = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { userId: string }) => {
    if (!data || typeof data.userId !== "string" || !data.userId) throw new Error("userId kerak");
    return data;
  })
  .handler(async ({ context, data }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (!isAdmin) throw new Error("Faqat administrator foydalanuvchini o‘chira oladi");
    if (data.userId === context.userId) throw new Error("O‘z hisobingizni o‘chira olmaysiz");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.auth.admin.deleteUser(data.userId);
    if (error) throw new Error("O‘chirib bo‘lmadi: " + error.message);
    return { ok: true };
  });
