import type { User } from "@/lib/store";

export function hasJuniorCelebration(user: Pick<User, "role" | "grade"> | null): boolean {
  return user?.role === "student" && /^[1-5]-sinf$/.test(user.grade ?? "");
}