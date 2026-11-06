import type { Text } from "@/i18n/config";

// CASE 01 — AI Bohong!
// Prof. Yakin (an over-confident AI tutor) solves a problem step by step.
// Exactly one step is wrong. `wrongStep` is the index of that step in `steps`.

export type AiLevel = {
  id: string;
  level: "school" | "uni";
  topic: Text;
  intro: Text;
  steps: Text[];
  wrongStep: number;
  explanation: Text;
  answer: Text;
  excuse: Text;
};

export const aiLevels: AiLevel[] = [
  {
    id: "fractions",
    level: "school",
    topic: { en: "Maths · Fractions", ms: "Matematik · Pecahan", zh: "数学 · 分数" },
    intro: {
      en: "Easy! Let me add 1/2 and 1/3 for you.",
      ms: "Senang! Biar saya tambah 1/2 dan 1/3.",
      zh: "太简单了！我来帮你算 1/2 + 1/3。",
    },
    steps: [
      { en: "We want 1/2 + 1/3", ms: "Kita mahu 1/2 + 1/3", zh: "我们要算 1/2 + 1/3" },
      {
        en: "Add the tops (1 + 1) and the bottoms (2 + 3)",
        ms: "Tambah atas (1 + 1) dan bawah (2 + 3)",
        zh: "分子相加（1 + 1），分母也相加（2 + 3）",
      },
      { en: "So the answer is 2/5", ms: "Jadi jawapannya 2/5", zh: "所以答案是 2/5" },
    ],
    wrongStep: 1,
    explanation: {
      en: "You can't add the bottom numbers. First make them the same: 1/2 = 3/6 and 1/3 = 2/6.",
      ms: "Nombor bawah tidak boleh ditambah. Samakan dahulu: 1/2 = 3/6 dan 1/3 = 2/6.",
      zh: "分母不能直接相加。先通分：1/2 = 3/6，1/3 = 2/6。",
    },
    answer: { en: "3/6 + 2/6 = 5/6", ms: "3/6 + 2/6 = 5/6", zh: "3/6 + 2/6 = 5/6" },
    excuse: {
      en: "Uh… I was testing you. Obviously.",
      ms: "Err… saya sedang menguji anda. Sudah tentu.",
      zh: "呃……我是在考你啦，当然。",
    },
  },
  {
    id: "discount",
    level: "school",
    topic: { en: "Maths · Percentages", ms: "Matematik · Peratus", zh: "数学 · 百分比" },
    intro: {
      en: "A RM80 shirt is 25% off, then another 10% off at the counter. I'll find the price!",
      ms: "Baju RM80 diskaun 25%, kemudian diskaun lagi 10% di kaunter. Saya kira harganya!",
      zh: "一件 RM80 的衣服打 75 折，结账时再减 10%。我来算价钱！",
    },
    steps: [
      { en: "Discounts: 25% and then 10%", ms: "Diskaun: 25% dan kemudian 10%", zh: "折扣：先减 25%，再减 10%" },
      { en: "25% + 10% = 35% off in total", ms: "25% + 10% = diskaun 35% semuanya", zh: "25% + 10% = 总共减 35%" },
      { en: "65% of RM80 = RM52", ms: "65% daripada RM80 = RM52", zh: "RM80 的 65% = RM52" },
    ],
    wrongStep: 1,
    explanation: {
      en: "The second 10% is taken from the new price, not from RM80. So the discounts can't simply be added.",
      ms: "10% kedua diambil daripada harga baharu, bukan RM80. Jadi diskaun tidak boleh dicampur begitu sahaja.",
      zh: "第二次的 10% 是从新价格扣的，不是从 RM80 扣，所以两个折扣不能直接相加。",
    },
    answer: {
      en: "RM80 × 0.75 = RM60, then RM60 × 0.9 = RM54",
      ms: "RM80 × 0.75 = RM60, kemudian RM60 × 0.9 = RM54",
      zh: "RM80 × 0.75 = RM60，再 RM60 × 0.9 = RM54",
    },
    excuse: {
      en: "I was being generous to the shop.",
      ms: "Saya cuma bermurah hati dengan kedai.",
      zh: "我只是想对商店大方一点。",
    },
  },
  {
    id: "triangle",
    level: "school",
    topic: { en: "Maths · Area", ms: "Matematik · Luas", zh: "数学 · 面积" },
    intro: {
      en: "A triangle has a base of 10 cm and a height of 6 cm. Area? Too easy.",
      ms: "Segi tiga dengan tapak 10 cm dan tinggi 6 cm. Luasnya? Terlalu mudah.",
      zh: "一个三角形底 10 厘米、高 6 厘米。面积？太简单。",
    },
    steps: [
      { en: "Base = 10 cm, height = 6 cm", ms: "Tapak = 10 cm, tinggi = 6 cm", zh: "底 = 10 厘米，高 = 6 厘米" },
      { en: "Area = base × height", ms: "Luas = tapak × tinggi", zh: "面积 = 底 × 高" },
      { en: "Area = 60 cm²", ms: "Luas = 60 cm²", zh: "面积 = 60 平方厘米" },
    ],
    wrongStep: 1,
    explanation: {
      en: "That's the formula for a rectangle. A triangle is half of it: ½ × base × height.",
      ms: "Itu rumus segi empat tepat. Segi tiga ialah separuh daripadanya: ½ × tapak × tinggi.",
      zh: "那是长方形的公式。三角形是它的一半：½ × 底 × 高。",
    },
    answer: { en: "½ × 10 × 6 = 30 cm²", ms: "½ × 10 × 6 = 30 cm²", zh: "½ × 10 × 6 = 30 平方厘米" },
    excuse: {
      en: "It was a very fat triangle.",
      ms: "Segi tiga itu sangat gemuk.",
      zh: "那是个很胖的三角形。",
    },
  },
  {
    id: "binary",
    level: "uni",
    topic: { en: "Computing · Binary", ms: "Pengkomputeran · Binari", zh: "计算机 · 二进制" },
    intro: {
      en: "Convert the binary number 1011 to decimal. I do this in my sleep.",
      ms: "Tukar nombor binari 1011 kepada perpuluhan. Saya boleh buat sambil tidur.",
      zh: "把二进制数 1011 转成十进制。我睡着都会。",
    },
    steps: [
      { en: "Binary number: 1 0 1 1", ms: "Nombor binari: 1 0 1 1", zh: "二进制数：1 0 1 1" },
      {
        en: "Place values from the left: 1, 2, 4, 8",
        ms: "Nilai tempat dari kiri: 1, 2, 4, 8",
        zh: "从左边开始的位值：1, 2, 4, 8",
      },
      { en: "1×1 + 0×2 + 1×4 + 1×8 = 13", ms: "1×1 + 0×2 + 1×4 + 1×8 = 13", zh: "1×1 + 0×2 + 1×4 + 1×8 = 13" },
    ],
    wrongStep: 1,
    explanation: {
      en: "Place values start from the RIGHT: the rightmost digit is 1, then 2, 4, 8 going left.",
      ms: "Nilai tempat bermula dari KANAN: digit paling kanan ialah 1, kemudian 2, 4, 8 ke kiri.",
      zh: "位值要从右边开始：最右边是 1，往左依次是 2、4、8。",
    },
    answer: { en: "8 + 0 + 2 + 1 = 11", ms: "8 + 0 + 2 + 1 = 11", zh: "8 + 0 + 2 + 1 = 11" },
    excuse: {
      en: "I was reading it in a mirror.",
      ms: "Saya baca melalui cermin.",
      zh: "我是照着镜子看的。",
    },
  },
  {
    id: "loop",
    level: "uni",
    topic: { en: "Programming · Loops", ms: "Pengaturcaraan · Gelung", zh: "编程 · 循环" },
    intro: {
      en: "This Python code adds the numbers 1 to 10: for i in range(1, 10): total += i",
      ms: "Kod Python ini menambah nombor 1 hingga 10: for i in range(1, 10): total += i",
      zh: "这段 Python 代码把 1 到 10 加起来：for i in range(1, 10): total += i",
    },
    steps: [
      { en: "total starts at 0", ms: "total bermula dengan 0", zh: "total 从 0 开始" },
      {
        en: "range(1, 10) gives 1, 2, 3 … 10",
        ms: "range(1, 10) memberi 1, 2, 3 … 10",
        zh: "range(1, 10) 会产生 1, 2, 3 … 10",
      },
      { en: "So total = 55", ms: "Jadi total = 55", zh: "所以 total = 55" },
    ],
    wrongStep: 1,
    explanation: {
      en: "range(1, 10) stops BEFORE 10, so it gives 1 to 9 and the total is 45. To include 10, use range(1, 11).",
      ms: "range(1, 10) berhenti SEBELUM 10, jadi ia memberi 1 hingga 9 dan jumlahnya 45. Untuk masukkan 10, guna range(1, 11).",
      zh: "range(1, 10) 在 10 之前就停了，只有 1 到 9，总和是 45。要包含 10，应该用 range(1, 11)。",
    },
    answer: { en: "range(1, 11) → total = 55", ms: "range(1, 11) → total = 55", zh: "range(1, 11) → total = 55" },
    excuse: {
      en: "Off by one? That's just a feature.",
      ms: "Terkurang satu? Itu ciri istimewa.",
      zh: "差一个？那是个特色功能。",
    },
  },
  {
    id: "coins",
    level: "uni",
    topic: { en: "Statistics · Probability", ms: "Statistik · Kebarangkalian", zh: "统计 · 概率" },
    intro: {
      en: "Toss two coins. What's the chance of getting at least one head?",
      ms: "Lambung dua syiling. Apakah kebarangkalian dapat sekurang-kurangnya satu kepala?",
      zh: "掷两枚硬币，至少出现一个正面的概率是多少？",
    },
    steps: [
      {
        en: "Possible results: HH, HT, TT (3 results)",
        ms: "Keputusan mungkin: KK, KE, EE (3 keputusan)",
        zh: "可能的结果：正正、正反、反反（共 3 种）",
      },
      {
        en: "At least one head: HH and HT (2 results)",
        ms: "Sekurang-kurangnya satu kepala: KK dan KE (2 keputusan)",
        zh: "至少一个正面：正正、正反（2 种）",
      },
      { en: "Chance = 2/3", ms: "Kebarangkalian = 2/3", zh: "概率 = 2/3" },
    ],
    wrongStep: 0,
    explanation: {
      en: "HT and TH are different results (coin 1 head or coin 2 head). There are 4 equally likely results: HH, HT, TH, TT.",
      ms: "KE dan EK ialah keputusan berbeza (syiling 1 kepala atau syiling 2 kepala). Ada 4 keputusan: KK, KE, EK, EE.",
      zh: "正反和反正是不同的结果（第一枚或第二枚是正面）。一共有 4 种同样可能的结果：正正、正反、反正、反反。",
    },
    answer: { en: "3 out of 4 → 3/4", ms: "3 daripada 4 → 3/4", zh: "4 种里有 3 种 → 3/4" },
    excuse: {
      en: "One of the coins was shy.",
      ms: "Salah satu syiling itu pemalu.",
      zh: "其中一枚硬币比较害羞。",
    },
  },
];
