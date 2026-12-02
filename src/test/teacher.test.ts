import { describe, expect, it } from "vitest";
import { quizError } from "@/lib/teacher";

describe("Teacher test validation", () => {
  it("rejects a missing test title", () => { expect(quizError("", [{ q: "2 + 2?", options: ["3", "4"], answer: 1 }])).not.toBeNull(); });
  it("rejects a missing question", () => { expect(quizError("Kasrlar", [])).not.toBeNull(); });
  it("rejects incomplete options", () => { expect(quizError("Kasrlar", [{ q: "2 + 2?", options: ["", "4"], answer: 1 }])).not.toBeNull(); });
  it("rejects an answer outside the options", () => { expect(quizError("Kasrlar", [{ q: "2 + 2?", options: ["3", "4"], answer: 2 }])).not.toBeNull(); });
  it("accepts a complete test", () => { expect(quizError("Kasrlar", [{ q: "2 + 2?", options: ["3", "4"], answer: 1 }])).toBeNull(); });
});