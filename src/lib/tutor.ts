/**
 * DEMO TUTOR ENGINE — deterministic, keyword-matched responses.
 * This is a SIMULATION, not a live AI. Replace `askTutor` in src/lib/api.ts
 * with a server function calling a real model when one is configured.
 */
export type Mode = "simple" | "example" | "steps" | "socratic" | "check";
export const modes: { id: Mode; label: string }[] = [
  { id: "simple", label: "Oddiy tushuntir" },
  { id: "example", label: "Misol bilan tushuntir" },
  { id: "steps", label: "Bosqichma-bosqich" },
  { id: "socratic", label: "Menga savol ber" },
  { id: "check", label: "Bilimimni tekshir" },
];

type Entry = { keys: string[]; title: string; r: Record<Mode, string> };
const kb: Entry[] = [
  { keys: ["2x", "tenglama", "x =", "x="], title: "Chiziqli tenglama",
    r: { simple: "Tenglama — tarozi. Ikkala pallaga bir xil amal qilsangiz, muvozanat saqlanadi. Maqsad — x ni yolg‘iz qoldirish.",
      example: "Masalan, 3 ta bir xil qutichada va yana 2 ta olmada jami 11 ta olma bor: 3x + 2 = 11. 2 tasini olib qo‘ysak 3x = 9, demak har qutida x = 3 ta olma.",
      steps: "**2x + 6 = 14** ni yechamiz:\n1. Ikkala tomondan 6 ni ayiramiz → 2x = 8\n2. Ikkala tomonni 2 ga bo‘lamiz → x = 4\n3. Tekshiramiz: 2·4 + 6 = 14 ✓",
      socratic: "Keling, birga yechamiz. x ni yolg‘iz qoldirish uchun avval qaysi sonni chap tomondan «olib tashlash» kerak deb o‘ylaysan? 🤔",
      check: "Tekshiruv: 1) 4x − 3 = 13, x = ? 2) x/2 + 1 = 5, x = ? 3) 5 − x = 2, x = ?\n(Javoblar: 4; 8; 3)" } },
  { keys: ["kasr", "1/2", "maxraj", "surat"], title: "Kasrlar",
    r: { simple: "Kasr — butunning bo‘lagi. 1/4 — pitsani 4 ga bo‘lib, bitta bo‘lagini olish.",
      example: "1/2 + 1/4: yarim pitsa (2/4) va chorak pitsa (1/4) — jami 3/4 pitsa.",
      steps: "1. Umumiy maxrajni toping (2 va 4 → 4)\n2. Kasrlarni o‘zgartiring: 1/2 = 2/4\n3. Suratlarni qo‘shing: 2/4 + 1/4 = 3/4\n4. Iloji bo‘lsa qisqartiring",
      socratic: "1/2 va 1/4 ni qo‘shishdan oldin ularda nima bir xil bo‘lishi kerak deb o‘ylaysan?",
      check: "1) 1/3 + 1/6 = ? 2) 3/4 − 1/2 = ? 3) Qaysi katta: 2/3 yoki 3/5?\n(Javoblar: 1/2; 1/4; 2/3)" } },
  { keys: ["pifagor", "gipotenuza", "uchburchak", "katet"], title: "Pifagor teoremasi",
    r: { simple: "To‘g‘ri burchakli uchburchakda eng uzun tomon kvadrati qolgan ikki tomon kvadratlari yig‘indisiga teng: c² = a² + b².",
      example: "Narvon devordan 3 m uzoqda, devorga 4 m balandlikda tegadi. Narvon uzunligi: √(9 + 16) = 5 m.",
      steps: "1. Katetlarni aniqlang (a, b)\n2. Kvadratga oshiring: a², b²\n3. Qo‘shing\n4. Kvadrat ildiz oling → c",
      socratic: "Uchburchakning qaysi tomoni to‘g‘ri burchak qarshisida joylashgan? Uni nima deb ataymiz?",
      check: "1) a=6, b=8, c=? 2) c=13, a=5, b=?\n(Javoblar: 10; 12)" } },
  { keys: ["present simple", "goes", "he go", "grammar", "ingliz"], title: "Present Simple",
    r: { simple: "Present Simple — odatiy, takrorlanadigan ishlar uchun. He/she/it bilan fe’lga -s qo‘shiladi.",
      example: "I play football. → She plays football. He watches TV.",
      steps: "1. Egani aniqlang\n2. He/she/it bo‘lsa → fe’l + s/es\n3. Inkor: doesn’t + fe’l (s siz)\n4. So‘roq: Does + ega + fe’l?",
      socratic: "«She ___ (read) books» — bu yerda ega kim? Unga qanday qo‘shimcha kerak?",
      check: "1) He ___ (go) to school. 2) They ___ (like) music. 3) She doesn’t ___ (play).\n(Javoblar: goes; like; play)" } },
  { keys: ["tezlik", "km/soat", "yo‘l", "harakat"], title: "Tezlik",
    r: { simple: "Tezlik — bir birlik vaqtda qancha yo‘l bosilishi: v = s / t.",
      example: "Avtobus 3 soatda 180 km yursa, tezligi 60 km/soat.",
      steps: "1. Yo‘l (s) va vaqtni (t) yozing\n2. Birliklarni tekshiring\n3. v = s ÷ t",
      socratic: "Agar vaqt ikki baravar ko‘paysa-yu yo‘l o‘zgarmasa, tezlik nima bo‘ladi?",
      check: "1) s=100 m, t=20 s, v=? 2) v=5 m/s, t=12 s, s=?\n(Javoblar: 5 m/s; 60 m)" } },
  { keys: ["javascript", "let", "const", "console", "kod", "loop", "for"], title: "JavaScript asoslari",
    r: { simple: "O‘zgaruvchi — qiymat saqlanadigan nomlangan quti. let o‘zgaradi, const o‘zgarmaydi.",
      example: "```js\nlet ball = 10;\nball = ball + 5;\nconsole.log(ball); // 15\n```",
      steps: "1. O‘zgaruvchi e’lon qiling: let x = 3\n2. Amal bajaring: x = x * 2\n3. Natijani chiqaring: console.log(x) → 6",
      socratic: "Agar `const a = 5; a = 6;` yozsak nima bo‘ladi deb o‘ylaysan?",
      check: "1) `let x=2; x+=3;` x=? 2) `[1,2,3].length` = ?\n(Javoblar: 5; 3)" } },
];

export function demoAnswer(text: string, mode: Mode, level: number): { title: string; body: string; matched: boolean } {
  const t = text.toLowerCase();
  const e = kb.find((k) => k.keys.some((key) => t.includes(key)));
  if (!e) return { matched: false, title: "Demo cheklovi", body: "Demo rejimda men faqat tayyorlangan mavzular bo‘yicha javob beraman: tenglamalar, kasrlar, Pifagor teoremasi, Present Simple, tezlik, JavaScript. Masalan: «2x + 6 = 14 ni yech». Haqiqiy AI ulanganda istalgan savolga javob beriladi." };
  const extra = level === 3 && mode !== "check" ? "\n\n🚀 Qiyinroq daraja: endi shu qoidani o‘zingiz yangi misolda sinab ko‘ring." : level === 1 ? "\n\n🌱 Sekin-asta, qadam-baqadam o‘rganamiz." : "";
  return { matched: true, title: e.title, body: e.r[mode] + extra };
}
