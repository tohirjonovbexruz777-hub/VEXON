import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { hasJuniorCelebration } from "@/lib/junior-arena";
import { QuizRunner } from "@/components/QuizRunner";
import type { Question } from "@/data/content";

afterEach(cleanup);
const question: Question = { id: "junior-test", topic: "kasr", type: "mc", q: "2 + 2?", options: ["4", "5"], answer: 0, why: "2 + 2 = 4", level: 1 };

describe("Junior arena eligibility", () => {
  it.each([1, 2, 3, 4, 5])("celebrates for grade %i students", (grade) => {
    expect(hasJuniorCelebration({ role: "student", grade: `${grade}-sinf` })).toBe(true);
  });
  it.each(["6-sinf", "7-sinf", "8-sinf", "9-sinf", "10-sinf", "11-sinf", "", "Talaba", "1.5-sinf"])("does not celebrate for %s", (grade) => {
    expect(hasJuniorCelebration({ role: "student", grade })).toBe(false);
  });
  it("does not enable junior celebrations for adults or missing users", () => {
    expect(hasJuniorCelebration({ role: "teacher", grade: "1-sinf" })).toBe(false);
    expect(hasJuniorCelebration({ role: "parent", grade: "5-sinf" })).toBe(false);
    expect(hasJuniorCelebration(null)).toBe(false);
  });
});

describe("Committed arena answers", () => {
  it("evaluates a correct answer only on Next, once per question", () => {
    const onAnswer = vi.fn();
    render(<QuizRunner questions={[question, { ...question, id: "second" }]} mode="exam" source="test" onAnswerEvaluated={onAnswer} />);
    fireEvent.click(screen.getByRole("radio", { name: "A. 4" }));
    expect(onAnswer).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Keyingi" }));
    expect(onAnswer).toHaveBeenCalledWith(true);
    fireEvent.click(screen.getByRole("button", { name: "Orqaga" }));
    fireEvent.click(screen.getByRole("button", { name: "Keyingi" }));
    expect(onAnswer).toHaveBeenCalledTimes(1);
  });
  it("reports a wrong answer as false, not a celebration", () => {
    const onAnswer = vi.fn();
    render(<QuizRunner questions={[question, { ...question, id: "second" }]} mode="exam" source="test" onAnswerEvaluated={onAnswer} />);
    fireEvent.click(screen.getByRole("radio", { name: "B. 5" }));
    fireEvent.click(screen.getByRole("button", { name: "Keyingi" }));
    expect(onAnswer).toHaveBeenCalledExactlyOnceWith(false);
  });
});