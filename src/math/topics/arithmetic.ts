import { T, S, int, pick, round2, numberQ, choiceQ, addText, ROUND2 } from "../core";
import type { Topic } from "../types";

// 01 Number System + 02 Basic Arithmetic

const sign = (n: number) => (n < 0 ? `(${n})` : String(n));

export const arithmeticTopics: Topic[] = [
  // ─── 01 NUMBER SYSTEM ───
  {
    id: "number-line",
    category: "number",
    title: T("Number Line & Comparing", "Garis Nombor & Perbandingan", "数轴与比较大小"),
    levels: [0, 1, 2],
    explain: T(
      "Numbers get bigger as you move right on the number line. Negative numbers sit to the left of 0, so −8 is smaller than −2.",
      "Nombor semakin besar apabila bergerak ke kanan pada garis nombor. Nombor negatif berada di kiri 0, jadi −8 lebih kecil daripada −2.",
      "数轴上越往右数越大。负数在 0 的左边，所以 −8 比 −2 小。",
    ),
    formulas: ["… −3  −2  −1  0  1  2  3 …", "a < b  ⇔  a is left of b"],
    examples: [
      { q: "Which is bigger: 0.7 or 0.65?", steps: ["0.70 vs 0.65", "70 > 65 hundredths", "0.7 is bigger"] },
      { q: "Smallest: −8, −2, 3", steps: ["Furthest left is smallest", "−8"] },
    ],
    generate(level, r) {
      if (level === 0) {
        const a = int(r, 1, 99);
        let b = int(r, 1, 99);
        if (b === a) b = a + 1;
        return choiceQ(r, T(`Which is bigger: ${a} or ${b}?`, `Mana lebih besar: ${a} atau ${b}?`, `哪个比较大：${a} 还是 ${b}？`), String(Math.max(a, b)), [String(Math.min(a, b))], [`${Math.max(a, b)} > ${Math.min(a, b)}`]);
      }
      if (level === 1) {
        const base = int(r, 1, 9);
        const values = [`${base}.${int(r, 1, 9)}`, `${base}.${int(r, 10, 99)}`, `${base}.0${int(r, 1, 9)}`, `${base - 1 < 0 ? base : base - 1}.${int(r, 50, 99)}`];
        const unique = Array.from(new Set(values));
        const biggest = unique.reduce((m, v) => (Number(v) > Number(m) ? v : m));
        return choiceQ(r, T(`Which number is the largest?`, `Nombor manakah paling besar?`, `哪个数最大？`), biggest, unique.filter((v) => v !== biggest), [`${unique.map(Number).sort((a, b) => b - a).join(" > ")}`]);
      }
      const nums = Array.from(new Set([int(r, -20, -1), int(r, -20, -1), int(r, -5, 5), int(r, 1, 20)]));
      const smallest = Math.min(...nums);
      return choiceQ(r, T(`Which number is the smallest?`, `Nombor manakah paling kecil?`, `哪个数最小？`), String(smallest), nums.filter((n) => n !== smallest).map(String), [`${[...nums].sort((a, b) => a - b).join(" < ")}`]);
    },
  },
  {
    id: "integers",
    category: "number",
    title: T("Integers (Negative Numbers)", "Integer (Nombor Negatif)", "整数（负数）"),
    levels: [1, 2, 3],
    explain: T(
      "Adding a negative is like subtracting. Two negatives multiplied make a positive; a positive times a negative is negative.",
      "Menambah nombor negatif sama seperti menolak. Negatif darab negatif menjadi positif; positif darab negatif menjadi negatif.",
      "加一个负数就等于减法。负负得正；正数乘负数得负数。",
    ),
    formulas: ["a + (−b) = a − b", "a − (−b) = a + b", "(−) × (−) = (+)", "(+) × (−) = (−)"],
    examples: [
      { q: "−7 + 12 = ?", steps: ["12 − 7 = 5", "= 5"] },
      { q: "(−4) × (−6) = ?", steps: ["4 × 6 = 24", "(−)(−) = +", "= 24"] },
    ],
    generate(level, r) {
      const a = int(r, -15, 15);
      const b = int(r, -15, 15) || -3;
      if (level === 1) return numberQ(S(`${sign(a)} + ${sign(b)} = ?`), a + b, [`${sign(a)} + ${sign(b)} = ${a + b}`]);
      if (level === 2) {
        const op = pick(r, ["-", "×"]);
        return op === "-"
          ? numberQ(S(`${sign(a)} − ${sign(b)} = ?`), a - b, [`${sign(a)} − ${sign(b)} = ${sign(a)} + ${sign(-b)}`, `= ${a - b}`])
          : numberQ(S(`${sign(a)} × ${sign(b)} = ?`), a * b, [`${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(a * b)}`, `= ${a * b}`]);
      }
      const c = int(r, -9, 9) || 2;
      return numberQ(S(`${sign(a)} × ${sign(c)} − ${sign(b)} = ?`), a * c - b, [`${sign(a)} × ${sign(c)} = ${a * c}`, `${a * c} − ${sign(b)} = ${a * c - b}`]);
    },
  },
  {
    id: "number-types",
    category: "number",
    title: T("Natural, Whole, Rational & Irrational", "Nombor Asli, Bulat, Nisbah & Tak Nisbah", "自然数、整数、有理数与无理数"),
    levels: [1, 2, 3],
    explain: T(
      "Natural: 1, 2, 3… Whole: 0, 1, 2… Integers add negatives. Rational numbers can be written as a fraction (like 0.5 = 1/2). Irrational numbers cannot (like √2 and π).",
      "Asli: 1, 2, 3… Bulat: 0, 1, 2… Integer termasuk negatif. Nombor nisbah boleh ditulis sebagai pecahan (0.5 = 1/2). Nombor tak nisbah tidak boleh (√2 dan π).",
      "自然数：1, 2, 3…；非负整数：0, 1, 2…；整数还包括负数。有理数可以写成分数（如 0.5 = 1/2），无理数不行（如 √2 和 π）。",
    ),
    formulas: ["ℕ ⊂ 𝕎 ⊂ ℤ ⊂ ℚ ⊂ ℝ", "ℝ = ℚ ∪ irrational"],
    examples: [
      { q: "0.75 → ?", steps: ["0.75 = 3/4", "Rational"] },
      { q: "√9 → ?", steps: ["√9 = 3", "Natural"] },
    ],
    generate(level, r) {
      const options = ["Natural", "Whole", "Integer", "Rational", "Irrational"];
      const items: [string, string][] = [
        [String(int(r, 1, 50)), "Natural"],
        ["0", "Whole"],
        [String(-int(r, 1, 30)), "Integer"],
        [`${int(r, 1, 9)}/${int(r, 2, 9) * 2 + 1}`, "Rational"],
        [`0.${int(r, 1, 9)}${int(r, 1, 9)}`, "Rational"],
        [pick(r, ["√2", "√3", "π", "√5", "√7"]), "Irrational"],
        [level >= 3 ? pick(r, ["√16", "√25", "√49"]) : "7", "Natural"],
      ];
      const [value, set] = pick(r, items);
      return choiceQ(
        r,
        T(`What is the smallest set that ${value} belongs to?`, `Apakah set terkecil bagi ${value}?`, `${value} 属于哪个最小的数集？`),
        set,
        options.filter((o) => o !== set),
        [`${value} → ${set}`],
      );
    },
  },

  // ─── 02 BASIC ARITHMETIC ───
  {
    id: "addition",
    category: "arithmetic",
    title: T("Addition", "Tambah", "加法"),
    levels: [0, 1, 2, 3],
    explain: T(
      "Line the numbers up by place value (ones under ones) and add from right to left. If a column makes 10 or more, carry 1 to the next column.",
      "Susun nombor mengikut nilai tempat (sa di bawah sa) dan tambah dari kanan ke kiri. Jika satu lajur jadi 10 atau lebih, bawa 1 ke lajur seterusnya.",
      "按数位对齐（个位对个位），从右往左加。某一位满 10 就向前一位进 1。",
    ),
    formulas: ["a + b = b + a", "  47\n+ 38\n= 85  (7+8=15 → write 5, carry 1)"],
    examples: [
      { q: "47 + 38 = ?", steps: ["7 + 8 = 15 → 5, carry 1", "4 + 3 + 1 = 8", "= 85"] },
      { q: "2.5 + 1.75 = ?", steps: ["2.50 + 1.75", "= 4.25"] },
    ],
    generate(level, r) {
      const ranges: [number, number][] = [[1, 20], [10, 999], [100, 9999], [1, 99]];
      const [min, max] = ranges[Math.min(level, 3)];
      if (level === 3) {
        const a = round2(int(r, 100, 9999) / 100);
        const b = round2(int(r, 100, 9999) / 100);
        return numberQ(S(`${a} + ${b} = ?`), a + b, [`${a.toFixed(2)} + ${b.toFixed(2)} = ${round2(a + b).toFixed(2)}`]);
      }
      const a = int(r, min, max);
      const b = int(r, min, max);
      return numberQ(S(`${a} + ${b} = ?`), a + b, [`${a} + ${b} = ${a + b}`]);
    },
  },
  {
    id: "subtraction",
    category: "arithmetic",
    title: T("Subtraction", "Tolak", "减法"),
    levels: [0, 1, 2, 3],
    explain: T(
      "Subtract from right to left. If the top digit is smaller, borrow 1 from the next column (it becomes 10 more).",
      "Tolak dari kanan ke kiri. Jika digit atas lebih kecil, pinjam 1 dari lajur sebelah (ia jadi tambah 10).",
      "从右往左减。上面的数字不够减时，向前一位借 1（当作 10）。",
    ),
    formulas: ["a − b ≠ b − a", "  52\n− 17\n= 35  (12−7=5, borrow)"],
    examples: [
      { q: "52 − 17 = ?", steps: ["2 < 7 → borrow: 12 − 7 = 5", "4 − 1 = 3", "= 35"] },
      { q: "10.0 − 3.45 = ?", steps: ["10.00 − 3.45", "= 6.55"] },
    ],
    generate(level, r) {
      if (level === 3) {
        const a = round2(int(r, 500, 9999) / 100);
        const b = round2(int(r, 100, Math.floor(a * 100)) / 100);
        return numberQ(S(`${a} − ${b} = ?`), a - b, [`${a.toFixed(2)} − ${b.toFixed(2)} = ${round2(a - b).toFixed(2)}`]);
      }
      const max = [20, 999, 9999][level];
      const a = int(r, Math.floor(max / 2), max);
      const b = int(r, 1, a);
      return numberQ(S(`${a} − ${b} = ?`), a - b, [`${a} − ${b} = ${a - b}`]);
    },
  },
  {
    id: "multiplication",
    category: "arithmetic",
    title: T("Multiplication", "Darab", "乘法"),
    levels: [0, 1, 2, 3],
    explain: T(
      "Multiplication is repeated addition: 4 × 3 means 4 + 4 + 4. For big numbers, split them: 23 × 4 = 20×4 + 3×4.",
      "Darab ialah tambah berulang: 4 × 3 bermaksud 4 + 4 + 4. Untuk nombor besar, pecahkan: 23 × 4 = 20×4 + 3×4.",
      "乘法就是重复的加法：4 × 3 就是 4 + 4 + 4。大数可以拆开算：23 × 4 = 20×4 + 3×4。",
    ),
    formulas: ["a × b = b × a", "a × (b + c) = a×b + a×c"],
    examples: [
      { q: "23 × 4 = ?", steps: ["20 × 4 = 80", "3 × 4 = 12", "80 + 12 = 92"] },
      { q: "15 × 12 = ?", steps: ["15 × 10 = 150", "15 × 2 = 30", "= 180"] },
    ],
    generate(level, r) {
      if (level === 0) {
        const a = int(r, 1, 5);
        const b = int(r, 1, 10);
        return numberQ(S(`${a} × ${b} = ?`), a * b, [`${a} × ${b} = ${a * b}`]);
      }
      if (level === 1) {
        const a = int(r, 2, 12);
        const b = int(r, 2, 12);
        return numberQ(S(`${a} × ${b} = ?`), a * b, [`${a} × ${b} = ${a * b}`]);
      }
      const a = level === 2 ? int(r, 11, 99) : int(r, 11, 99);
      const b = level === 2 ? int(r, 2, 9) : int(r, 11, 99);
      const tens = Math.floor(b / 10) * 10;
      const ones = b % 10;
      return numberQ(S(`${a} × ${b} = ?`), a * b, tens ? [`${a} × ${tens} = ${a * tens}`, `${a} × ${ones} = ${a * ones}`, `= ${a * b}`] : [`${a} × ${b} = ${a * b}`]);
    },
  },
  {
    id: "division",
    category: "arithmetic",
    title: T("Division", "Bahagi", "除法"),
    levels: [0, 1, 2, 3],
    explain: T(
      "Division shares a number into equal groups. 12 ÷ 3 = 4 because 3 × 4 = 12. Check every division with multiplication.",
      "Bahagi ialah membahagi sama rata. 12 ÷ 3 = 4 kerana 3 × 4 = 12. Semak setiap bahagi dengan darab.",
      "除法就是平均分。12 ÷ 3 = 4，因为 3 × 4 = 12。每道除法都可以用乘法来检查。",
    ),
    formulas: ["a ÷ b = c  ⇔  b × c = a", "a ÷ 0 is undefined"],
    examples: [
      { q: "84 ÷ 7 = ?", steps: ["7 × 12 = 84", "= 12"] },
      { q: "10 ÷ 4 = ?", steps: ["4 × 2.5 = 10", "= 2.5"] },
    ],
    generate(level, r) {
      if (level === 3) {
        const a = int(r, 10, 200);
        const b = int(r, 3, 9);
        return numberQ(addText(S(`${a} ÷ ${b} = ?`), ROUND2), a / b, [`${a} ÷ ${b} = ${(a / b).toFixed(4)}…`, `≈ ${round2(a / b)}`]);
      }
      const b = level === 0 ? int(r, 2, 5) : int(r, 2, level === 1 ? 12 : 9);
      const c = level === 2 ? int(r, 11, 99) : int(r, 1, 10);
      return numberQ(S(`${b * c} ÷ ${b} = ?`), c, [`${b} × ${c} = ${b * c}`, `= ${c}`]);
    },
  },
  {
    id: "bodmas",
    category: "arithmetic",
    title: T("BODMAS (Order of Operations)", "BODMAS (Tertib Operasi)", "运算顺序（BODMAS）"),
    levels: [1, 2, 3],
    explain: T(
      "Work in this order: Brackets, Orders (powers), Division & Multiplication (left to right), then Addition & Subtraction (left to right).",
      "Ikut tertib ini: Kurungan, Kuasa, Bahagi & Darab (kiri ke kanan), kemudian Tambah & Tolak (kiri ke kanan).",
      "按这个顺序：括号 → 乘方 → 乘除（从左到右）→ 加减（从左到右）。",
    ),
    formulas: ["B → O → D/M → A/S", "2 + 3 × 4 = 2 + 12 = 14  (not 20)"],
    examples: [
      { q: "2 + 3 × 4 = ?", steps: ["3 × 4 = 12 first", "2 + 12 = 14"] },
      { q: "(8 − 2) × 5 = ?", steps: ["Brackets: 6", "6 × 5 = 30"] },
    ],
    generate(level, r) {
      const a = int(r, 2, 12);
      const b = int(r, 2, 9);
      const c = int(r, 2, 9);
      if (level === 1) return numberQ(S(`${a} + ${b} × ${c} = ?`), a + b * c, [`${b} × ${c} = ${b * c}`, `${a} + ${b * c} = ${a + b * c}`]);
      if (level === 2) {
        const d = int(r, 2, 6);
        const e = d * int(r, 1, 6);
        return numberQ(S(`(${a} + ${b}) × ${c} − ${e} ÷ ${d} = ?`), (a + b) * c - e / d, [`(${a} + ${b}) = ${a + b}`, `${a + b} × ${c} = ${(a + b) * c}`, `${e} ÷ ${d} = ${e / d}`, `${(a + b) * c} − ${e / d} = ${(a + b) * c - e / d}`]);
      }
      const p = int(r, 2, 4);
      return numberQ(S(`${a} + ${b}² × ${c} − (${c} + ${p}) = ?`), a + b * b * c - (c + p), [`${b}² = ${b * b}`, `${b * b} × ${c} = ${b * b * c}`, `(${c} + ${p}) = ${c + p}`, `${a} + ${b * b * c} − ${c + p} = ${a + b * b * c - (c + p)}`]);
    },
  },
  {
    id: "mental-math",
    category: "arithmetic",
    title: T("Mental Maths Tricks", "Helah Kira Mental", "心算技巧"),
    levels: [1, 2, 3],
    explain: T(
      "×10 adds a zero. ×5 is half of ×10. ×9 is ×10 minus one lot. 10% of a number moves the decimal point one place left.",
      "×10 tambah satu sifar. ×5 ialah separuh daripada ×10. ×9 ialah ×10 tolak satu kali. 10% bermaksud gerakkan titik perpuluhan satu tempat ke kiri.",
      "×10 就是后面加个 0；×5 是 ×10 的一半；×9 是 ×10 再减一次；求 10% 就是小数点左移一位。",
    ),
    formulas: ["n × 5 = (n × 10) ÷ 2", "n × 9 = n × 10 − n", "10% of n = n ÷ 10"],
    examples: [
      { q: "46 × 5 = ?", steps: ["46 × 10 = 460", "460 ÷ 2 = 230"] },
      { q: "37 × 9 = ?", steps: ["370 − 37 = 333"] },
    ],
    generate(level, r) {
      const n = int(r, 12, 98);
      const trick = level === 1 ? pick(r, ["10", "100"]) : level === 2 ? pick(r, ["5", "9", "11"]) : pick(r, ["10%", "25%", "9"]);
      if (trick === "10") return numberQ(S(`${n} × 10 = ?`), n * 10, [`${n} → ${n}0`]);
      if (trick === "100") return numberQ(S(`${n} × 100 = ?`), n * 100, [`${n} → ${n}00`]);
      if (trick === "5") return numberQ(S(`${n} × 5 = ?`), n * 5, [`${n} × 10 = ${n * 10}`, `${n * 10} ÷ 2 = ${n * 5}`]);
      if (trick === "9") return numberQ(S(`${n} × 9 = ?`), n * 9, [`${n} × 10 = ${n * 10}`, `${n * 10} − ${n} = ${n * 9}`]);
      if (trick === "11") return numberQ(S(`${n} × 11 = ?`), n * 11, [`${n} × 10 = ${n * 10}`, `${n * 10} + ${n} = ${n * 11}`]);
      const big = int(r, 4, 90) * 20;
      if (trick === "10%") return numberQ(T(`10% of ${big} = ?`, `10% daripada ${big} = ?`, `${big} 的 10% = ?`), big / 10, [`${big} ÷ 10 = ${big / 10}`]);
      return numberQ(T(`25% of ${big} = ?`, `25% daripada ${big} = ?`, `${big} 的 25% = ?`), big / 4, [`25% = 1/4`, `${big} ÷ 4 = ${big / 4}`]);
    },
  },
];
