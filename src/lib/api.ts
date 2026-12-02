/**
 * SERVICE LAYER — single seam between UI and data sources.
 * Today every call resolves locally (demo). To go to production, swap the
 * implementations for createServerFn calls backed by a database / AI model.
 */
import { translate, type Locale } from "./locale";
import { demoAnswer, type Mode } from "./tutor";

export const AI_CONFIGURED = false; // flip when a real AI backend is wired

export async function askTutor(question: string, mode: Mode, level: number, locale: Locale = "uz") {
  // Simulated latency so the typing indicator is visible.
  await new Promise((r) => setTimeout(r, 700 + Math.min(question.length * 8, 600)));
  const aliases: Record<string, string> = { equation: "tenglama", уравнен: "tenglama", fraction: "kasr", дроб: "kasr", pythagor: "pifagor", пифагор: "pifagor", speed: "tezlik", скорост: "tezlik" };
  const lower = question.toLowerCase();
  const alias = Object.entries(aliases).find(([word]) => lower.includes(word))?.[1] ?? "";
  const answer = demoAnswer(`${question} ${alias}`, mode, level);
  return { ...answer, title: translate(answer.title, locale), body: answer.body.split("\n\n").map(part => translate(part, locale)).join("\n\n"), simulated: !AI_CONFIGURED };
}
