// DEMO CONTENT — curated sample data. Not real school data.
export type SubjectId = "matematika" | "fizika" | "kimyo" | "biologiya" | "tarix" | "geografiya" | "ona-tili" | "adabiyot" | "ingliz" | "informatika" | "dasturlash" | "mantiq";

export const subjects: { id: SubjectId; name: string; icon: string; desc: string }[] = [
  { id: "matematika", name: "Matematika", icon: "∑", desc: "Kasrlar, tenglamalar, geometriya" },
  { id: "fizika", name: "Fizika", icon: "⚛", desc: "Harakat, kuch, energiya" },
  { id: "kimyo", name: "Kimyo", icon: "⚗", desc: "Atomlar, moddalar, reaksiyalar" },
  { id: "biologiya", name: "Biologiya", icon: "🧬", desc: "Hujayra, organizm, ekotizim" },
  { id: "tarix", name: "Tarix", icon: "🏛", desc: "Buyuk ipak yo‘li, davlatlar" },
  { id: "geografiya", name: "Geografiya", icon: "🌍", desc: "Iqlim, xaritalar, resurslar" },
  { id: "ona-tili", name: "Ona tili", icon: "Ў", desc: "Grammatika, imlo, uslub" },
  { id: "adabiyot", name: "Adabiyot", icon: "📖", desc: "Navoiy, Qodiriy, she’riyat" },
  { id: "ingliz", name: "Ingliz tili", icon: "Aa", desc: "Lug‘at, grammatika, o‘qish" },
  { id: "informatika", name: "Informatika", icon: "⌘", desc: "Algoritmlar, ma’lumotlar" },
  { id: "dasturlash", name: "Dasturlash", icon: "</>", desc: "HTML, CSS, JavaScript, React" },
  { id: "mantiq", name: "Mantiq", icon: "◇", desc: "Mulohaza, ketma-ketlik" },
];
export const subjectName = (id: string) => subjects.find((s) => s.id === id)?.name ?? id;

export type Topic = { id: string; name: string; subject: SubjectId };
export const topics: Topic[] = [
  { id: "kasrlar", name: "Kasrlar", subject: "matematika" },
  { id: "tenglamalar", name: "Tenglamalar", subject: "matematika" },
  { id: "algebra", name: "Algebraik ifodalar", subject: "matematika" },
  { id: "geometriya", name: "Geometriya", subject: "matematika" },
  { id: "harakat", name: "Harakat va tezlik", subject: "fizika" },
  { id: "lugat", name: "Ingliz lug‘ati", subject: "ingliz" },
  { id: "oqish", name: "O‘qib tushunish", subject: "ingliz" },
  { id: "dasturlash-asos", name: "Dasturlash asoslari", subject: "dasturlash" },
  { id: "mantiq-asos", name: "Mantiqiy fikrlash", subject: "mantiq" },
];
export const topicName = (id: string) => topics.find((t) => t.id === id)?.name ?? id;

export type Question =
  | { id: string; topic: string; level: 1 | 2 | 3; type: "mc" | "code"; q: string; code?: string; options: string[]; answer: number; why: string; similar?: string }
  | { id: string; topic: string; level: 1 | 2 | 3; type: "tf"; q: string; answer: boolean; why: string; similar?: string }
  | { id: string; topic: string; level: 1 | 2 | 3; type: "short"; q: string; accept: string[]; why: string; similar?: string }
  | { id: string; topic: string; level: 1 | 2 | 3; type: "order"; q: string; steps: string[]; scrambled: number[]; why: string; similar?: string }
  | { id: string; topic: string; level: 1 | 2 | 3; type: "match"; q: string; pairs: [string, string][]; why: string; similar?: string };

export type Answer = number | boolean | string | number[] | undefined;

export const questions: Question[] = [
  { id: "k1", topic: "kasrlar", level: 1, type: "mc", q: "1/2 + 1/4 nechaga teng?", options: ["2/6", "3/4", "1/6", "2/4"], answer: 1, why: "Avval umumiy maxrajga keltiramiz: 1/2 = 2/4. So‘ng 2/4 + 1/4 = 3/4. Suratlarni ham, maxrajlarni ham qo‘shish xato.", similar: "k2" },
  { id: "k2", topic: "kasrlar", level: 1, type: "short", q: "2/3 + 1/6 = ? (kasr shaklida yozing, masalan 5/6)", accept: ["5/6"], why: "2/3 = 4/6. 4/6 + 1/6 = 5/6.", similar: "k1" },
  { id: "k3", topic: "kasrlar", level: 2, type: "tf", q: "3/5 kasr 0,6 ga teng.", answer: true, why: "3 ÷ 5 = 0,6. Demak to‘g‘ri.", similar: "k4" },
  { id: "k4", topic: "kasrlar", level: 2, type: "mc", q: "Qaysi kasr eng katta?", options: ["2/3", "3/5", "5/8", "4/7"], answer: 0, why: "O‘nli kasrga o‘tkazamiz: 0,667; 0,6; 0,625; 0,571. Eng kattasi 2/3.", similar: "k3" },
  { id: "t1", topic: "tenglamalar", level: 1, type: "mc", q: "2x + 6 = 14 bo‘lsa, x = ?", options: ["4", "10", "3", "8"], answer: 0, why: "Ikkala tomondan 6 ni ayiramiz: 2x = 8. Ikkala tomonni 2 ga bo‘lamiz: x = 4.", similar: "t2" },
  { id: "t2", topic: "tenglamalar", level: 1, type: "short", q: "3x − 5 = 10 bo‘lsa, x = ?", accept: ["5"], why: "3x = 15, x = 5.", similar: "t1" },
  { id: "t3", topic: "tenglamalar", level: 2, type: "order", q: "5x + 3 = 18 tenglamani yechish bosqichlarini tartiblang", steps: ["5x + 3 = 18", "5x = 18 − 3", "5x = 15", "x = 3"], scrambled: [2, 0, 3, 1], why: "Avval ozod hadni o‘tkazamiz, keyin hisoblaymiz, oxirida koeffitsientga bo‘lamiz.", similar: "t1" },
  { id: "t4", topic: "tenglamalar", level: 3, type: "mc", q: "x/4 + 2 = 5 bo‘lsa, x = ?", options: ["12", "28", "3", "7"], answer: 0, why: "x/4 = 3, demak x = 12.", similar: "t2" },
  { id: "a1", topic: "algebra", level: 2, type: "mc", q: "3(a + 2) ifodani soddalashtiring", options: ["3a + 2", "3a + 6", "a + 6", "3a + 5"], answer: 1, why: "Qavsni ochishda 3 ni har bir hadga ko‘paytiramiz: 3·a + 3·2 = 3a + 6.", similar: "a2" },
  { id: "a2", topic: "algebra", level: 2, type: "tf", q: "2a + 3a = 5a² ", answer: false, why: "O‘xshash hadlarni qo‘shganda daraja o‘zgarmaydi: 2a + 3a = 5a.", similar: "a1" },
  { id: "g1", topic: "geometriya", level: 1, type: "mc", q: "Katetlari 3 va 4 bo‘lgan to‘g‘ri burchakli uchburchakning gipotenuzasi?", options: ["5", "7", "6", "12"], answer: 0, why: "Pifagor teoremasi: c² = 3² + 4² = 25, c = 5.", similar: "g2" },
  { id: "g2", topic: "geometriya", level: 2, type: "short", q: "Tomoni 6 sm bo‘lgan kvadratning yuzi necha sm²?", accept: ["36"], why: "Kvadrat yuzi S = a² = 6² = 36.", similar: "g1" },
  { id: "h1", topic: "harakat", level: 1, type: "mc", q: "Avtomobil 2 soatda 120 km yurdi. Tezligi?", options: ["60 km/soat", "240 km/soat", "122 km/soat", "30 km/soat"], answer: 0, why: "v = s / t = 120 / 2 = 60 km/soat.", similar: "h2" },
  { id: "h2", topic: "harakat", level: 2, type: "short", q: "Tezlik 15 m/s, vaqt 4 s. Yo‘l necha metr?", accept: ["60"], why: "s = v · t = 15 · 4 = 60 m.", similar: "h1" },
  { id: "l1", topic: "lugat", level: 1, type: "match", q: "So‘zlarni tarjimasi bilan juftlang", pairs: [["book", "kitob"], ["knowledge", "bilim"], ["teacher", "o‘qituvchi"], ["future", "kelajak"]], why: "book — kitob, knowledge — bilim, teacher — o‘qituvchi, future — kelajak.", similar: "l2" },
  { id: "l2", topic: "lugat", level: 1, type: "mc", q: "“Diligent” so‘zining ma’nosi?", options: ["Tirishqoq", "Dangasa", "Quvnoq", "Charchagan"], answer: 0, why: "Diligent — tirishqoq, mehnatsevar. Masalan: She is a diligent student.", similar: "l1" },
  { id: "l3", topic: "oqish", level: 2, type: "mc", q: "“He ___ to school every day.” bo‘sh joyni to‘ldiring", options: ["go", "goes", "going", "gone"], answer: 1, why: "Present Simple’da he/she/it bilan fe’lga -s/-es qo‘shiladi: goes.", similar: "l2" },
  { id: "d1", topic: "dasturlash-asos", level: 1, type: "code", q: "Bu kod konsolga nima chiqaradi?", code: "let x = 3;\nx = x * 2 + 1;\nconsole.log(x);", options: ["7", "8", "6", "9"], answer: 0, why: "x = 3·2 + 1 = 7. Ko‘paytirish qo‘shishdan oldin bajariladi.", similar: "d2" },
  { id: "d2", topic: "dasturlash-asos", level: 2, type: "code", q: "Natija nima?", code: "const a = [1, 2, 3];\nconsole.log(a.length + a[0]);", options: ["4", "3", "6", "5"], answer: 0, why: "a.length = 3, a[0] = 1 → 3 + 1 = 4. Indekslar 0 dan boshlanadi.", similar: "d1" },
  { id: "d3", topic: "dasturlash-asos", level: 1, type: "tf", q: "HTML — dasturlash tili emas, belgilash (markup) tili.", answer: true, why: "HTML sahifa tuzilishini belgilaydi, mantiqiy hisob-kitob qilmaydi.", similar: "d1" },
  { id: "m1", topic: "mantiq-asos", level: 1, type: "mc", q: "Ketma-ketlikni davom ettiring: 2, 4, 8, 16, ...", options: ["32", "24", "20", "18"], answer: 0, why: "Har bir son oldingisidan 2 marta katta: 16·2 = 32.", similar: "m2" },
  { id: "m2", topic: "mantiq-asos", level: 2, type: "mc", q: "Barcha mushuklar hayvon. Ba’zi hayvonlar oq. Demak:", options: ["Ba’zi mushuklar albatta oq", "Bundan aniq xulosa chiqmaydi", "Barcha mushuklar oq", "Hech bir mushuk oq emas"], answer: 1, why: "Oq hayvonlar orasida mushuk bo‘lishi shart emas — aniq xulosa yo‘q.", similar: "m1" },
];
export const qById = (id: string) => questions.find((q) => q.id === id);

export type Lesson = {
  id: string; title: string; subject: SubjectId; topic: string; level: 1 | 2 | 3;
  minutes: number; kind: "Qisqa dars" | "Ishlangan misol" | "Mashqlar to‘plami" | "Takrorlash qo‘llanmasi" | "Interaktiv";
  objective: string; explanation: string[]; example: string[]; mistakes: string[]; practice: string[]; requires: string[];
};

export const lessons: Lesson[] = [
  { id: "kasrlar-1", title: "Kasrlarni qo‘shish", subject: "matematika", topic: "kasrlar", level: 1, minutes: 8, kind: "Qisqa dars", requires: [],
    objective: "Turli maxrajli kasrlarni qo‘shishni o‘rganish.",
    explanation: ["Kasr — butunning qismi. Surat qism sonini, maxraj esa butun necha teng bo‘lakka bo‘linganini bildiradi.", "Kasrlarni qo‘shish uchun ularning maxrajlari bir xil bo‘lishi kerak.", "Maxrajlar har xil bo‘lsa, umumiy maxrajni topamiz va suratlarni mos ravishda o‘zgartiramiz."],
    example: ["1/3 + 1/6 = ?", "Umumiy maxraj: 6", "1/3 = 2/6", "2/6 + 1/6 = 3/6 = 1/2"],
    mistakes: ["Suratlarni ham, maxrajlarni ham qo‘shish: 1/2 + 1/3 ≠ 2/5", "Natijani qisqartirishni unutish"], practice: ["k1", "k2"] },
  { id: "kasrlar-2", title: "Kasrlarni taqqoslash", subject: "matematika", topic: "kasrlar", level: 2, minutes: 10, kind: "Ishlangan misol", requires: ["kasrlar-1"],
    objective: "Kasrlarni o‘nli ko‘rinishga o‘tkazib taqqoslash.",
    explanation: ["Kasrni o‘nli songa aylantirish uchun suratni maxrajga bo‘lamiz.", "Yoki umumiy maxrajga keltirib, suratlarni taqqoslaymiz."],
    example: ["3/4 va 5/8 ni taqqoslang", "3/4 = 6/8", "6/8 > 5/8, demak 3/4 katta"], mistakes: ["Maxraji katta kasrni avtomatik katta deb hisoblash"], practice: ["k3", "k4"] },
  { id: "tenglama-1", title: "Chiziqli tenglamalar", subject: "matematika", topic: "tenglamalar", level: 1, minutes: 12, kind: "Qisqa dars", requires: ["kasrlar-1"],
    objective: "ax + b = c ko‘rinishidagi tenglamalarni yechish.",
    explanation: ["Tenglama — tarozi kabi: bir tomonda nima qilsangiz, ikkinchi tomonda ham shuni qiling.", "Maqsad — x ni yolg‘iz qoldirish."],
    example: ["2x + 6 = 14", "2x = 14 − 6 = 8", "x = 8 ÷ 2 = 4", "Tekshiruv: 2·4 + 6 = 14 ✓"], mistakes: ["Hadni o‘tkazganda ishorani o‘zgartirmaslik", "Faqat bir tomonni bo‘lish"], practice: ["t1", "t2", "t3"] },
  { id: "algebra-1", title: "Algebraik ifodalarni soddalashtirish", subject: "matematika", topic: "algebra", level: 2, minutes: 12, kind: "Interaktiv", requires: ["tenglama-1"],
    objective: "Qavslarni ochish va o‘xshash hadlarni ixchamlash.",
    explanation: ["O‘xshash hadlar — bir xil o‘zgaruvchi va darajaga ega hadlar.", "Qavs oldidagi son qavs ichidagi har bir hadga ko‘paytiriladi."],
    example: ["2(x + 3) + 4x", "= 2x + 6 + 4x", "= 6x + 6"], mistakes: ["Koeffitsientni faqat birinchi hadga ko‘paytirish", "O‘xshash bo‘lmagan hadlarni qo‘shish"], practice: ["a1", "a2"] },
  { id: "geometriya-1", title: "Pifagor teoremasi", subject: "matematika", topic: "geometriya", level: 2, minutes: 10, kind: "Ishlangan misol", requires: [],
    objective: "To‘g‘ri burchakli uchburchak tomonlarini hisoblash.",
    explanation: ["To‘g‘ri burchakli uchburchakda gipotenuza kvadrati katetlar kvadratlari yig‘indisiga teng: c² = a² + b²."],
    example: ["a = 6, b = 8", "c² = 36 + 64 = 100", "c = 10"], mistakes: ["Kvadrat ildiz olishni unutish"], practice: ["g1", "g2"] },
  { id: "fizika-1", title: "Tezlik, yo‘l va vaqt", subject: "fizika", topic: "harakat", level: 1, minutes: 9, kind: "Qisqa dars", requires: [],
    objective: "v = s / t formulasini qo‘llash.",
    explanation: ["Tezlik — vaqt birligida bosib o‘tilgan yo‘l.", "Birliklarni bir xil tizimga keltirish muhim: km/soat yoki m/s."],
    example: ["s = 300 m, t = 20 s", "v = 300 / 20 = 15 m/s"], mistakes: ["Birliklarni aralashtirish (km va m)"], practice: ["h1", "h2"] },
  { id: "ingliz-1", title: "Present Simple", subject: "ingliz", topic: "oqish", level: 1, minutes: 10, kind: "Qisqa dars", requires: [],
    objective: "Odatiy harakatlarni Present Simple’da ifodalash.",
    explanation: ["Present Simple doimiy yoki takrorlanuvchi ish-harakatni bildiradi.", "He/she/it bilan fe’lga -s yoki -es qo‘shiladi."],
    example: ["I read books.", "She reads books.", "He watches TV."], mistakes: ["He go → He goes", "Inkorda: She doesn’t likes → She doesn’t like"], practice: ["l3", "l2"] },
  { id: "js-1", title: "JavaScript: o‘zgaruvchilar", subject: "dasturlash", topic: "dasturlash-asos", level: 1, minutes: 10, kind: "Interaktiv", requires: [],
    objective: "let va const bilan ishlash, oddiy hisoblar.",
    explanation: ["O‘zgaruvchi — qiymatni saqlovchi nomlangan quti.", "let — o‘zgaruvchan, const — o‘zgarmas bog‘lanish."],
    example: ["let ball = 5;", "ball = ball + 2;", "console.log(ball); // 7"], mistakes: ["const qiymatini qayta tayinlashga urinish"], practice: ["d1", "d2"] },
  { id: "mantiq-1", title: "Sonli ketma-ketliklar", subject: "mantiq", topic: "mantiq-asos", level: 1, minutes: 7, kind: "Mashqlar to‘plami", requires: [],
    objective: "Ketma-ketlik qoidasini topish.",
    explanation: ["Qo‘shni sonlar orasidagi farq yoki nisbatga qarang."],
    example: ["3, 6, 9, 12 → +3", "1, 3, 9, 27 → ×3"], mistakes: ["Faqat birinchi ikki songa qarab xulosa qilish"], practice: ["m1", "m2"] },
];
export const lessonById = (id: string) => lessons.find((l) => l.id === id);

export const pathStages = [
  { name: "Boshlang‘ich", lessons: ["kasrlar-1", "fizika-1", "ingliz-1", "js-1"] },
  { name: "O‘rta", lessons: ["kasrlar-2", "tenglama-1", "geometriya-1", "mantiq-1"] },
  { name: "Ilg‘or", lessons: ["algebra-1"] },
];

export const vocab = [
  { en: "knowledge", uz: "bilim", ex: "Knowledge is power." },
  { en: "diligent", uz: "tirishqoq", ex: "She is a diligent student." },
  { en: "achieve", uz: "erishmoq", ex: "You can achieve your goals." },
  { en: "curious", uz: "qiziquvchan", ex: "Curious minds ask questions." },
  { en: "improve", uz: "yaxshilamoq", ex: "Practice helps you improve." },
  { en: "explain", uz: "tushuntirmoq", ex: "Can you explain this rule?" },
  { en: "mistake", uz: "xato", ex: "Every mistake is a lesson." },
  { en: "future", uz: "kelajak", ex: "Build your future with knowledge." },
];

export const competitions = [
  { id: "math-sprint", title: "Matematika sprinti", cat: "Matematika", qs: ["k1", "t1", "g1", "k4", "t4"], minutes: 3, startsInH: -1, endsInH: 48, rules: "5 savol, 3 daqiqa. Har bir to‘g‘ri javob 20 ball. Tezlik bonus bermaydi — aniqlik muhim." },
  { id: "logic-cup", title: "Mantiq kubogi", cat: "Mantiq", qs: ["m1", "m2", "a2"], minutes: 2, startsInH: 20, endsInH: 70, rules: "3 savol, 2 daqiqa." },
  { id: "code-quest", title: "Kod kvesti", cat: "Dasturlash", qs: ["d1", "d2", "d3"], minutes: 3, startsInH: -2, endsInH: 30, rules: "Kod natijasini aniqlang. 3 savol." },
  { id: "english-bee", title: "English Bee", cat: "Ingliz tili", qs: ["l1", "l2", "l3"], minutes: 3, startsInH: 44, endsInH: 96, rules: "Lug‘at va grammatika, 3 savol." },
];

// Simulated leaderboard — fictional nicknames, NOT real people.
export const demoLeaderboard = [
  { name: "Kometa_07", score: 100 }, { name: "Algebra_Ustasi", score: 80 }, { name: "Yulduzcha", score: 80 }, { name: "Pifagor_fan", score: 60 }, { name: "Bilimdon22", score: 40 },
];

// Demo classroom (fictional students)
export const demoClass = {
  name: "8-B sinf (demo)",
  students: [
    { id: "s1", name: "Aziza R.", group: "A", results: { kasrlar: 90, tenglamalar: 70, geometriya: 80, algebra: 60 }, done: 5 },
    { id: "s2", name: "Bobur T.", group: "A", results: { kasrlar: 60, tenglamalar: 40, geometriya: 70, algebra: 30 }, done: 3 },
    { id: "s3", name: "Dilnoza K.", group: "B", results: { kasrlar: 100, tenglamalar: 90, geometriya: 60, algebra: 80 }, done: 6 },
    { id: "s4", name: "Jasur M.", group: "B", results: { kasrlar: 50, tenglamalar: 50, geometriya: 40, algebra: 40 }, done: 2 },
    { id: "s5", name: "Madina S.", group: "A", results: { kasrlar: 80, tenglamalar: 60, geometriya: 90, algebra: 70 }, done: 5 },
    { id: "s6", name: "Sardor N.", group: "B", results: { kasrlar: 70, tenglamalar: 30, geometriya: 50, algebra: 50 }, done: 4 },
  ],
  missed: [{ q: "3x − 5 = 10, x = ?", wrong: 4 }, { q: "2a + 3a = 5a² (to‘g‘rimi?)", wrong: 3 }, { q: "Qaysi kasr eng katta?", wrong: 3 }, { q: "Kvadrat yuzi (a = 6)", wrong: 1 }],
};

export const avatars = ["🦉", "🚀", "🌟", "🧠", "🦊", "🐼", "🎯", "📚"];
