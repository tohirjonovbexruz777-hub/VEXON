import type { TQuiz } from "@/lib/store";

export function quizError(title: string, questions: TQuiz["questions"]): string | null {
  if (!title.trim()) return "Test nomini kiriting.";
  if (!questions.length) return "Kamida bitta savol qo‘shing.";
  for (const q of questions) {
    if (!q.q.trim() || q.options.some((o) => !o.trim())) return "Savol va barcha javob variantlarini to‘ldiring.";
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) return "To‘g‘ri javobni tanlang.";
  }
  return null;
}