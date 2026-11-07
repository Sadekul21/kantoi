import { T, S, int, pick, round2, numberQ, fractionQ, setQ, addText, ROUND2 } from "../core";
import type { Topic } from "../types";

// 07 Algebra + 08 Powers, Roots & Logarithms

const nz = (n: number) => n || 1;
// "3x + -2" → "3x − 2"
const term = (coef: number, name: string, first = false) => {
  const abs = Math.abs(coef);
  const body = abs === 1 && name ? name : `${abs}${name}`;
  if (first) return coef < 0 ? `−${body}` : body;
  return coef < 0 ? ` − ${body}` : ` + ${body}`;
};

export const algebraTopics: Topic[] = [
  // ─── 07 ALGEBRA ───
  {
    id: "substitution",
    category: "algebra",
    title: T("Algebraic Expressions & Substitution", "Ungkapan Algebra & Penggantian", "代数式与代入求值"),
    levels: [2, 3],
    explain: T(
      "A letter stands for an unknown number. 3x means 3 × x. To substitute, replace the letter with its value and follow BODMAS.",
      "Huruf mewakili nombor yang tidak diketahui. 3x bermaksud 3 × x. Untuk menggantikan, tukar huruf dengan nilainya dan ikut BODMAS.",
      "字母代表未知数，3x 就是 3 × x。代入时把字母换成数值，再按运算顺序计算。",
    ),
    formulas: ["3x² when x = 2 → 3 × 2² = 12  (not 6² = 36)"],
    examples: [{ q: "2a + 3b, a = 4, b = −1", steps: ["2(4) + 3(−1)", "8 − 3 = 5"] }],
    generate(level, r) {
      const a = int(r, -5, 6);
      const b = int(r, -4, 5);
      const p = int(r, 2, 6);
      const q = nz(int(r, -5, 5));
      if (level === 2) return numberQ(S(`${p}a${term(q, "b")}, a = ${a}, b = ${b}`), p * a + q * b, [`${p}(${a})${term(q, `(${b})`)}`, `= ${p * a + q * b}`]);
      const k = Math.abs(b) || 3;
      return numberQ(S(`${p}x²${term(q, "x")} − ${k}, x = ${a}`), p * a * a + q * a - k, [`${p}(${a})² = ${p * a * a}`, `${q}(${a}) = ${q * a}`, `${p * a * a} + ${q * a} − ${k} = ${p * a * a + q * a - k}`]);
    },
  },
  {
    id: "like-terms",
    category: "algebra",
    title: T("Simplifying & Expanding", "Permudah & Kembangkan", "合并同类项与展开"),
    levels: [2, 3],
    explain: T(
      "Only like terms can be added: 3x + 5x = 8x, but 3x + 5y stays. To expand a(b + c), multiply a with every term inside.",
      "Hanya sebutan serupa boleh ditambah: 3x + 5x = 8x, tetapi 3x + 5y kekal. Untuk kembangkan a(b + c), darab a dengan setiap sebutan di dalam.",
      "只有同类项才能合并：3x + 5x = 8x，但 3x + 5y 不能合并。展开 a(b + c) 时要用 a 去乘括号里每一项。",
    ),
    formulas: ["a(b + c) = ab + ac", "(a + b)(c + d) = ac + ad + bc + bd"],
    examples: [
      { q: "3(2x − 4) + 5x", steps: ["6x − 12 + 5x", "= 11x − 12"] },
      { q: "(x + 3)(x + 2)", steps: ["x² + 2x + 3x + 6", "= x² + 5x + 6"] },
    ],
    generate(level, r) {
      if (level === 2) {
        const k = int(r, 2, 6);
        const a = int(r, 1, 5);
        const b = int(r, 1, 9);
        const c = nz(int(r, -6, 6));
        const coef = k * a + c;
        const x = int(r, 2, 5);
        return numberQ(T(`Simplify ${k}(${a}x − ${b})${term(c, "x")}, then find its value when x = ${x}`, `Permudahkan ${k}(${a}x − ${b})${term(c, "x")}, kemudian cari nilainya apabila x = ${x}`, `化简 ${k}(${a}x − ${b})${term(c, "x")}，再求 x = ${x} 时的值`), coef * x - k * b, [`${k * a}x − ${k * b}${term(c, "x")}`, `= ${coef}x − ${k * b}`, `x = ${x}: ${coef * x - k * b}`]);
      }
      const p = nz(int(r, -6, 7));
      const q = nz(int(r, -6, 7));
      return numberQ(T(`Expand (x${term(p, "")})(x${term(q, "")}). What is the coefficient of x?`, `Kembangkan (x${term(p, "")})(x${term(q, "")}). Apakah pekali x?`, `展开 (x${term(p, "")})(x${term(q, "")})，x 的系数是多少？`), p + q, [`x² + ${q}x + ${p}x + ${p * q}`, `x²${term(p + q, "x")}${term(p * q, "")}`, `= ${p + q}`]);
    },
  },
  {
    id: "identities",
    category: "algebra",
    title: T("Algebraic Identities", "Identiti Algebra", "代数恒等式"),
    levels: [2, 3],
    explain: T(
      "Identities are shortcuts that are always true. They make mental maths fast: 99² = (100 − 1)² = 10000 − 200 + 1 = 9801.",
      "Identiti ialah jalan pintas yang sentiasa benar. Ia mempercepat kira mental: 99² = (100 − 1)² = 10000 − 200 + 1 = 9801.",
      "恒等式是永远成立的捷径，心算会快很多：99² = (100 − 1)² = 10000 − 200 + 1 = 9801。",
    ),
    formulas: ["(a + b)² = a² + 2ab + b²", "(a − b)² = a² − 2ab + b²", "a² − b² = (a + b)(a − b)"],
    examples: [
      { q: "51² = ?", steps: ["(50 + 1)²", "2500 + 100 + 1", "= 2601"] },
      { q: "47 × 53 = ?", steps: ["(50 − 3)(50 + 3)", "2500 − 9 = 2491"] },
    ],
    generate(level, r) {
      const base = pick(r, [20, 30, 40, 50, 60, 100]);
      const d = int(r, 1, 4);
      const kind = level === 2 ? pick(r, ["plus", "minus"]) : pick(r, ["diff", "plus", "minus"]);
      if (kind === "plus") return numberQ(addText(S(`${base + d}² = ?`), T(" (use (a + b)²)", " (guna (a + b)²)", "（用 (a + b)²）")), (base + d) ** 2, [`(${base} + ${d})²`, `${base * base} + ${2 * base * d} + ${d * d}`, `= ${(base + d) ** 2}`]);
      if (kind === "minus") return numberQ(addText(S(`${base - d}² = ?`), T(" (use (a − b)²)", " (guna (a − b)²)", "（用 (a − b)²）")), (base - d) ** 2, [`(${base} − ${d})²`, `${base * base} − ${2 * base * d} + ${d * d}`, `= ${(base - d) ** 2}`]);
      return numberQ(S(`${base - d} × ${base + d} = ?`), base * base - d * d, [`(${base} − ${d})(${base} + ${d})`, `${base * base} − ${d * d}`, `= ${base * base - d * d}`]);
    },
  },
  {
    id: "linear-equations",
    category: "algebra",
    title: T("Linear Equations", "Persamaan Linear", "一元一次方程"),
    levels: [1, 2, 3],
    explain: T(
      "An equation is a balance. Whatever you do to one side, do to the other side, until x is alone.",
      "Persamaan seperti neraca. Apa sahaja yang dibuat pada satu belah, buat juga pada belah lain, sehingga x tinggal seorang.",
      "方程就像天平。一边做什么，另一边也要做什么，直到 x 单独留在一边。",
    ),
    formulas: ["ax + b = c  →  x = (c − b) / a"],
    examples: [
      { q: "3x + 7 = 22", steps: ["3x = 22 − 7 = 15", "x = 15 ÷ 3 = 5"] },
      { q: "5x − 4 = 2x + 11", steps: ["5x − 2x = 11 + 4", "3x = 15", "x = 5"] },
    ],
    generate(level, r) {
      const x = int(r, -6, 12);
      const a = int(r, 2, 9);
      const b = int(r, -15, 20);
      if (level === 1) {
        const xx = Math.abs(x) + 1;
        return numberQ(S(`□ + ${Math.abs(b)} = ${xx + Math.abs(b)}.  □ = ?`), xx, [`${xx + Math.abs(b)} − ${Math.abs(b)} = ${xx}`]);
      }
      if (level === 2) return numberQ(S(`${a}x${term(b, "")} = ${a * x + b}.  x = ?`), x, [`${a}x = ${a * x + b} − (${b}) = ${a * x}`, `x = ${a * x} ÷ ${a} = ${x}`]);
      const c = int(r, 1, a - 1 || 1);
      const d = a * x + b - c * x;
      return numberQ(S(`${a}x${term(b, "")} = ${c}x${term(d, "")}.  x = ?`), x, [`${a}x − ${c}x = ${d} − (${b})`, `${a - c}x = ${d - b}`, `x = ${x}`]);
    },
  },
  {
    id: "word-equations",
    category: "algebra",
    title: T("Word Problems with Equations", "Masalah Berayat dengan Persamaan", "列方程解应用题"),
    levels: [2, 3],
    explain: T(
      "Turn words into an equation: call the unknown x, write what the question says as maths, then solve.",
      "Tukar ayat kepada persamaan: namakan nilai tidak diketahui sebagai x, tulis maksud soalan dalam bentuk matematik, kemudian selesaikan.",
      "把文字变成方程：设未知数为 x，把题意写成算式，再解方程。",
    ),
    formulas: ["'5 more than x' → x + 5", "'twice x' → 2x"],
    examples: [{ q: "Ali is 3 years older than Abu. Sum of ages 25. Abu?", steps: ["x + (x + 3) = 25", "2x = 22", "x = 11"] }],
    generate(level, r) {
      const x = int(r, 5, 30);
      const d = int(r, 2, 9);
      if (level === 2) return numberQ(T(`Siti has ${d} more stickers than Amir. Together they have ${2 * x + d}. How many does Amir have?`, `Siti ada ${d} pelekat lebih daripada Amir. Jumlah mereka ${2 * x + d}. Berapa pelekat Amir?`, `思蒂比阿米尔多 ${d} 张贴纸，两人一共 ${2 * x + d} 张。阿米尔有几张？`), x, [`x + (x + ${d}) = ${2 * x + d}`, `2x = ${2 * x}`, `x = ${x}`]);
      const k = int(r, 2, 4);
      return numberQ(T(`A Grab ride costs RM${d} plus RM${k} per km. The fare was RM${d + k * x}. How many km?`, `Tambang e-hailing RM${d} tambah RM${k} sekilometer. Tambang ialah RM${d + k * x}. Berapa km?`, `网约车起步价 RM${d}，每公里 RM${k}。车费 RM${d + k * x}，走了几公里？`), x, [`${d} + ${k}x = ${d + k * x}`, `${k}x = ${k * x}`, `x = ${x}`]);
    },
  },
  {
    id: "simultaneous",
    category: "algebra",
    title: T("Simultaneous Equations", "Persamaan Serentak", "联立方程"),
    levels: [2, 3],
    explain: T(
      "Two equations, two unknowns. Elimination: add or subtract the equations so one letter disappears. Substitution: make one letter the subject and put it into the other equation.",
      "Dua persamaan, dua anu. Penghapusan: tambah atau tolak persamaan supaya satu huruf hilang. Penggantian: jadikan satu huruf sebagai perkara rumus dan masukkan ke persamaan lain.",
      "两个方程，两个未知数。加减消元：把方程相加或相减消去一个字母。代入消元：用一个字母表示另一个，再代入另一个方程。",
    ),
    formulas: ["x + y = 10, x − y = 4 → 2x = 14 → x = 7, y = 3"],
    examples: [{ q: "2x + y = 11, x − y = 1", steps: ["Add: 3x = 12 → x = 4", "4 − y = 1 → y = 3"] }],
    generate(level, r) {
      const x = int(r, -4, 9);
      const y = int(r, -4, 9);
      const a = level === 2 ? 1 : int(r, 1, 4);
      const b = int(r, 1, 3);
      const c = int(r, 1, 3);
      const askY = r() < 0.5;
      return numberQ(T(`${term(a, "x", true)} + ${b === 1 ? "" : b}y = ${a * x + b * y}  and  ${c === 1 ? "" : c}x − y = ${c * x - y}.  ${askY ? "y" : "x"} = ?`, `${term(a, "x", true)} + ${b === 1 ? "" : b}y = ${a * x + b * y}  dan  ${c === 1 ? "" : c}x − y = ${c * x - y}.  ${askY ? "y" : "x"} = ?`, `${term(a, "x", true)} + ${b === 1 ? "" : b}y = ${a * x + b * y}，${c === 1 ? "" : c}x − y = ${c * x - y}。${askY ? "y" : "x"} = ?`), askY ? y : x, [
        `(2) → y = ${c}x${term(-(c * x - y), "")}`,
        `(1): ${a}x + ${b}(${c}x${term(-(c * x - y), "")}) = ${a * x + b * y}`,
        `${a + b * c}x = ${a * x + b * y + b * (c * x - y)} → x = ${x}`,
        `y = ${c}(${x})${term(-(c * x - y), "")} = ${y}`,
      ]);
    },
  },
  {
    id: "quadratic",
    category: "algebra",
    title: T("Quadratic Equations", "Persamaan Kuadratik", "一元二次方程"),
    levels: [3, 4],
    explain: T(
      "A quadratic has x². Try factorising first: x² − 5x + 6 = (x − 2)(x − 3) = 0, so x = 2 or 3. If it doesn't factorise, use the formula.",
      "Persamaan kuadratik ada x². Cuba faktorkan dahulu: x² − 5x + 6 = (x − 2)(x − 3) = 0, jadi x = 2 atau 3. Jika tidak boleh, guna rumus.",
      "二次方程含有 x²。先试因式分解：x² − 5x + 6 = (x − 2)(x − 3) = 0，所以 x = 2 或 3。分解不了就用求根公式。",
    ),
    formulas: ["ax² + bx + c = 0", "x = (−b ± √(b² − 4ac)) / 2a", "b² − 4ac > 0 → 2 roots"],
    examples: [{ q: "x² + x − 12 = 0", steps: ["(x + 4)(x − 3) = 0", "x = −4 or x = 3"] }],
    generate(level, r) {
      const p = nz(int(r, -7, 7));
      let q = nz(int(r, -7, 7));
      if (q === p) q = p === -1 ? 2 : p + 1 || 2;
      const a = level === 4 ? pick(r, [1, 2]) : 1;
      const b = -a * (p + q);
      const c = a * p * q;
      const eq = `${a === 1 ? "" : a}x²${b ? term(b, "x") : ""}${c ? term(c, "") : ""} = 0`;
      if (level === 3 && r() < 0.35) {
        const disc = b * b - 4 * a * c;
        return numberQ(T(`For ${eq}, find the discriminant b² − 4ac`, `Bagi ${eq}, cari pembeza layan b² − 4ac`, `对 ${eq}，求判别式 b² − 4ac`), disc, [`(${b})² − 4(${a})(${c})`, `= ${disc}`]);
      }
      return setQ(T(`Solve ${eq}. Give both roots (e.g. −2, 5)`, `Selesaikan ${eq}. Beri kedua-dua punca (cth. −2, 5)`, `解 ${eq}，写出两个根（如 −2, 5）`), [p, q], [`${a === 1 ? "" : a}(x${term(-p, "")})(x${term(-q, "")}) = 0`, `x = ${p} or x = ${q}`]);
    },
  },
  {
    id: "inequalities",
    category: "algebra",
    title: T("Linear Inequalities", "Ketaksamaan Linear", "一元一次不等式"),
    levels: [2, 3],
    explain: T(
      "Solve like an equation, but if you multiply or divide by a NEGATIVE number, flip the sign (< becomes >).",
      "Selesaikan seperti persamaan, tetapi jika darab atau bahagi dengan nombor NEGATIF, terbalikkan tanda (< jadi >).",
      "和解方程一样，但乘或除以“负数”时，不等号要反向（< 变 >）。",
    ),
    formulas: ["−2x > 6  →  x < −3"],
    examples: [{ q: "3x − 4 < 11", steps: ["3x < 15", "x < 5", "Largest integer: 4"] }],
    generate(level, r) {
      const limit = int(r, -5, 10);
      const a = int(r, 2, 6);
      const b = int(r, -10, 10);
      if (level === 2) return numberQ(T(`${a}x${term(b, "")} < ${a * limit + b}. What is the largest integer x?`, `${a}x${term(b, "")} < ${a * limit + b}. Apakah integer x terbesar?`, `${a}x${term(b, "")} < ${a * limit + b}，最大的整数 x 是多少？`), limit - 1, [`${a}x < ${a * limit}`, `x < ${limit}`, `= ${limit - 1}`]);
      return numberQ(T(`${b} − ${a}x ≥ ${b - a * limit}. What is the largest integer x?`, `${b} − ${a}x ≥ ${b - a * limit}. Apakah integer x terbesar?`, `${b} − ${a}x ≥ ${b - a * limit}，最大的整数 x 是多少？`), limit, [`−${a}x ≥ ${-a * limit}`, `÷ (−${a}) → flip: x ≤ ${limit}`, `= ${limit}`]);
    },
  },

  // ─── 08 POWERS, ROOTS & LOGARITHMS ───
  {
    id: "squares-roots",
    category: "powers",
    title: T("Squares, Cubes & Roots", "Kuasa Dua, Kuasa Tiga & Punca", "平方、立方与开方"),
    levels: [1, 2, 3],
    explain: T(
      "A square is a number times itself (6² = 36). The square root undoes it (√36 = 6). A cube is n × n × n.",
      "Kuasa dua ialah nombor darab dirinya (6² = 36). Punca kuasa dua membatalkannya (√36 = 6). Kuasa tiga ialah n × n × n.",
      "平方就是一个数乘它自己（6² = 36），平方根是反过来（√36 = 6）。立方是 n × n × n。",
    ),
    formulas: ["n² = n × n", "√(n²) = n", "∛(n³) = n"],
    examples: [{ q: "√144", steps: ["12 × 12 = 144", "= 12"] }],
    generate(level, r) {
      const n = int(r, 2, level === 1 ? 12 : 20);
      const kind = level === 1 ? pick(r, ["sq", "root"]) : pick(r, ["sq", "root", "cube", "cuberoot"]);
      if (kind === "sq") return numberQ(S(`${n}² = ?`), n * n, [`${n} × ${n} = ${n * n}`]);
      if (kind === "root") return numberQ(S(`√${n * n} = ?`), n, [`${n} × ${n} = ${n * n}`]);
      const m = int(r, 2, level === 2 ? 6 : 10);
      if (kind === "cube") return numberQ(S(`${m}³ = ?`), m ** 3, [`${m} × ${m} × ${m} = ${m ** 3}`]);
      return numberQ(S(`∛${m ** 3} = ?`), m, [`${m}³ = ${m ** 3}`]);
    },
  },
  {
    id: "indices",
    category: "powers",
    title: T("Laws of Indices", "Hukum Indeks", "指数定律"),
    levels: [2, 3],
    explain: T(
      "Same base: multiply → add powers, divide → subtract powers, power of a power → multiply powers. Anything to the power 0 is 1.",
      "Asas sama: darab → tambah indeks, bahagi → tolak indeks, kuasa bagi kuasa → darab indeks. Apa-apa kuasa 0 ialah 1.",
      "同底数：相乘指数相加，相除指数相减，乘方的乘方指数相乘。任何数（非零）的 0 次方都是 1。",
    ),
    formulas: ["aᵐ × aⁿ = aᵐ⁺ⁿ", "aᵐ ÷ aⁿ = aᵐ⁻ⁿ", "(aᵐ)ⁿ = aᵐⁿ", "a⁰ = 1", "a⁻ⁿ = 1/aⁿ", "a^(1/n) = ⁿ√a"],
    examples: [
      { q: "2³ × 2⁴", steps: ["2^(3+4) = 2⁷", "= 128"] },
      { q: "27^(2/3)", steps: ["∛27 = 3", "3² = 9"] },
    ],
    generate(level, r) {
      const base = pick(r, [2, 3, 5]);
      const m = int(r, 2, 5);
      const n = int(r, 1, 4);
      if (level === 2) {
        const kind = pick(r, ["mul", "div", "pow"]);
        if (kind === "mul") return numberQ(T(`${base}^${m} × ${base}^${n} = ${base}^? (give the power)`, `${base}^${m} × ${base}^${n} = ${base}^? (beri indeks)`, `${base}^${m} × ${base}^${n} = ${base}^?（写指数）`), m + n, [`${m} + ${n} = ${m + n}`]);
        if (kind === "div") return numberQ(T(`${base}^${m + n} ÷ ${base}^${n} = ${base}^? (give the power)`, `${base}^${m + n} ÷ ${base}^${n} = ${base}^? (beri indeks)`, `${base}^${m + n} ÷ ${base}^${n} = ${base}^?（写指数）`), m, [`${m + n} − ${n} = ${m}`]);
        return numberQ(T(`(${base}^${m})^${n} = ${base}^? (give the power)`, `(${base}^${m})^${n} = ${base}^? (beri indeks)`, `(${base}^${m})^${n} = ${base}^?（写指数）`), m * n, [`${m} × ${n} = ${m * n}`]);
      }
      const kind = pick(r, ["neg", "frac", "zero"]);
      if (kind === "neg") return fractionQ(S(`${base}^(−${n}) = ?`), 1, base ** n, [`1 / ${base}^${n}`, `= 1/${base ** n}`]);
      if (kind === "zero") return numberQ(S(`${int(r, 2, 99)}⁰ + ${base}^${n} = ?`), 1 + base ** n, [`anything⁰ = 1`, `1 + ${base ** n} = ${1 + base ** n}`]);
      const root = pick(r, [2, 3]);
      const k = int(r, 2, 4);
      const p = int(r, 1, 3);
      return numberQ(S(`${k ** root}^(${p}/${root}) = ?`), k ** p, [`${root === 2 ? "√" : "∛"}${k ** root} = ${k}`, `${k}^${p} = ${k ** p}`]);
    },
  },
  {
    id: "standard-form",
    category: "powers",
    title: T("Standard Form (Scientific Notation)", "Bentuk Piawai", "科学记数法"),
    levels: [2, 3],
    explain: T(
      "Write very big or very small numbers as A × 10ⁿ where 1 ≤ A < 10. 45 000 = 4.5 × 10⁴. 0.0032 = 3.2 × 10⁻³.",
      "Tulis nombor sangat besar atau kecil sebagai A × 10ⁿ dengan 1 ≤ A < 10. 45 000 = 4.5 × 10⁴. 0.0032 = 3.2 × 10⁻³.",
      "把很大或很小的数写成 A × 10ⁿ（1 ≤ A < 10）。45 000 = 4.5 × 10⁴，0.0032 = 3.2 × 10⁻³。",
    ),
    formulas: ["A × 10ⁿ, 1 ≤ A < 10"],
    examples: [{ q: "Malaysia scam losses RM2 770 000 000", steps: ["= 2.77 × 10⁹"] }],
    generate(level, r) {
      const a = int(r, 11, 99) / 10;
      const n = level === 2 ? int(r, 3, 8) : int(r, -5, 9) || 4;
      const value = a * Math.pow(10, n);
      const shown = n >= 0 ? Math.round(value).toLocaleString("en-US") : value.toFixed(Math.abs(n) + 1);
      return numberQ(T(`${shown} = ${a} × 10^?  (give the power)`, `${shown} = ${a} × 10^?  (beri indeks)`, `${shown} = ${a} × 10^?（写指数）`), n, [`Move the point ${Math.abs(n)} places`, `= ${a} × 10^${n}`]);
    },
  },
  {
    id: "surds",
    category: "powers",
    title: T("Surds", "Surd", "根式"),
    levels: [3, 4],
    explain: T(
      "A surd is a root that is not a whole number, like √2. Simplify by taking out square factors: √50 = √25 × √2 = 5√2.",
      "Surd ialah punca yang bukan nombor bulat, seperti √2. Permudahkan dengan mengeluarkan faktor kuasa dua: √50 = √25 × √2 = 5√2.",
      "根式是开不尽的方根，如 √2。化简时把平方因数提出来：√50 = √25 × √2 = 5√2。",
    ),
    formulas: ["√(ab) = √a × √b", "√a × √a = a", "a√c + b√c = (a + b)√c"],
    examples: [{ q: "√72", steps: ["√36 × √2", "= 6√2"] }],
    generate(level, r) {
      const k = int(r, 2, 9);
      const s = pick(r, [2, 3, 5, 6, 7]);
      if (r() < 0.5) return numberQ(T(`√${k * k * s} = a√${s}. What is a?`, `√${k * k * s} = a√${s}. Apakah a?`, `√${k * k * s} = a√${s}，a 是多少？`), k, [`√${k * k} × √${s}`, `= ${k}√${s}`]);
      const m = int(r, 1, 6);
      const n = int(r, 1, 6);
      return numberQ(T(`${m}√${s} × ${n}√${s} = ?`, `${m}√${s} × ${n}√${s} = ?`, `${m}√${s} × ${n}√${s} = ?`), m * n * s, [`${m}×${n} × √${s}×√${s}`, `${m * n} × ${s} = ${m * n * s}`]);
    },
  },
  {
    id: "logarithms",
    category: "powers",
    title: T("Logarithms", "Logaritma", "对数"),
    levels: [3, 4],
    explain: T(
      "A logarithm asks: what power gives this number? log₂ 8 = 3 because 2³ = 8.",
      "Logaritma bertanya: kuasa berapa yang memberi nombor ini? log₂ 8 = 3 kerana 2³ = 8.",
      "对数问的是：几次方能得到这个数？log₂ 8 = 3，因为 2³ = 8。",
    ),
    formulas: ["logₐ b = c ⇔ aᶜ = b", "log(xy) = log x + log y", "log(x/y) = log x − log y", "log(xⁿ) = n log x"],
    examples: [{ q: "log₃ 81", steps: ["3⁴ = 81", "= 4"] }],
    generate(level, r) {
      const base = pick(r, [2, 3, 5, 10]);
      const n = int(r, 1, base === 10 ? 5 : 5);
      if (level === 3 || r() < 0.5) return numberQ(S(`log${base === 10 ? "" : subscript(base)} ${base ** n} = ?`), n, [`${base}^${n} = ${base ** n}`, `= ${n}`]);
      const value = round2(Math.log10(int(r, 2, 900)));
      const x = round2(Math.pow(10, value));
      return numberQ(addText(T(`Solve 10^x = ${x}`, `Selesaikan 10^x = ${x}`, `解 10^x = ${x}`), ROUND2), Math.log10(x), [`x = log ${x}`, `= ${round2(Math.log10(x))}`]);
    },
  },
];

function subscript(n: number) {
  return String(n)
    .split("")
    .map((d) => "₀₁₂₃₄₅₆₇₈₉"[Number(d)])
    .join("");
}
