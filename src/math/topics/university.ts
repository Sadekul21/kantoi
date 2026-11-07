import { T, S, int, pick, round2, numberQ, choiceQ, addText, ROUND2 } from "../core";
import type { Topic } from "../types";

// Advanced Learning (University / Pre-U): calculus, linear algebra, CS maths.

const signed = (n: number) => (n < 0 ? ` − ${Math.abs(n)}` : ` + ${n}`);

export const universityTopics: Topic[] = [
  {
    id: "differentiation",
    category: "university",
    title: T("Differentiation", "Pembezaan", "微分"),
    levels: [4],
    explain: T(
      "The derivative tells the rate of change (slope) of a curve at a point. Power rule: bring the power down, then reduce the power by 1.",
      "Terbitan memberi kadar perubahan (kecerunan) lengkung pada satu titik. Petua kuasa: turunkan kuasa, kemudian kurangkan kuasa sebanyak 1.",
      "导数表示曲线在某一点的变化率（斜率）。幂法则：把指数乘到前面，再把指数减 1。",
    ),
    formulas: ["d/dx (xⁿ) = n xⁿ⁻¹", "d/dx (sin x) = cos x", "d/dx (eˣ) = eˣ", "Chain rule: dy/dx = dy/du × du/dx"],
    examples: [{ q: "y = 3x² + 5x, dy/dx at x = 2", steps: ["dy/dx = 6x + 5", "6(2) + 5 = 17"] }],
    generate(_level, r) {
      const a = int(r, 1, 6);
      const n = int(r, 2, 4);
      const b = int(r, -8, 8);
      const x = int(r, -3, 4);
      if (r() < 0.5) return numberQ(T(`y = ${a}x^${n}${signed(b)}x. Find dy/dx when x = ${x}`, `y = ${a}x^${n}${signed(b)}x. Cari dy/dx apabila x = ${x}`, `y = ${a}x^${n}${signed(b)}x，求 x = ${x} 时的 dy/dx`), a * n * x ** (n - 1) + b, [`dy/dx = ${a * n}x^${n - 1}${signed(b)}`, `= ${a * n}(${x})^${n - 1}${signed(b)} = ${a * n * x ** (n - 1) + b}`]);
      // Stationary point of a parabola
      const p = int(r, -5, 5);
      const k = int(r, 1, 4);
      return numberQ(T(`y = ${k}x²${signed(-2 * k * p)}x + 7. At what x is the turning point?`, `y = ${k}x²${signed(-2 * k * p)}x + 7. Pada x berapakah titik pusingan?`, `y = ${k}x²${signed(-2 * k * p)}x + 7，转折点的 x 是多少？`), p, [`dy/dx = ${2 * k}x${signed(-2 * k * p)} = 0`, `x = ${p}`]);
    },
  },
  {
    id: "integration",
    category: "university",
    title: T("Integration", "Pengamiran", "积分"),
    levels: [4],
    explain: T(
      "Integration is the reverse of differentiation. A definite integral gives the area under a curve between two x-values.",
      "Pengamiran ialah songsangan pembezaan. Kamiran tentu memberi luas di bawah lengkung antara dua nilai x.",
      "积分是微分的逆运算。定积分表示两个 x 值之间曲线下方的面积。",
    ),
    formulas: ["∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C", "∫ₐᵇ f(x) dx = F(b) − F(a)"],
    examples: [{ q: "∫₀² 3x² dx", steps: ["[x³]₀²", "8 − 0 = 8"] }],
    generate(_level, r) {
      const a = int(r, 0, 2);
      const b = a + int(r, 1, 3);
      const k = pick(r, [2, 3, 4, 6]);
      const c = int(r, 1, 5);
      // ∫ (k x + c) or ∫ 3x²
      if (r() < 0.5) {
        const value = (k / 2) * (b * b - a * a) + c * (b - a);
        return numberQ(T(`∫ from ${a} to ${b} of (${k}x + ${c}) dx = ?`, `∫ dari ${a} hingga ${b} bagi (${k}x + ${c}) dx = ?`, `∫ 从 ${a} 到 ${b} (${k}x + ${c}) dx = ?`), value, [`[${k / 2}x² + ${c}x] from ${a} to ${b}`, `= ${round2((k / 2) * b * b + c * b)} − ${round2((k / 2) * a * a + c * a)} = ${round2(value)}`]);
      }
      return numberQ(T(`∫ from ${a} to ${b} of 3x² dx = ?`, `∫ dari ${a} hingga ${b} bagi 3x² dx = ?`, `∫ 从 ${a} 到 ${b} 3x² dx = ?`), b ** 3 - a ** 3, [`[x³] from ${a} to ${b}`, `${b ** 3} − ${a ** 3} = ${b ** 3 - a ** 3}`]);
    },
  },
  {
    id: "limits",
    category: "university",
    title: T("Limits", "Had", "极限"),
    levels: [4],
    explain: T(
      "A limit is the value a function approaches. If direct substitution gives 0/0, factorise and cancel first.",
      "Had ialah nilai yang dihampiri oleh fungsi. Jika penggantian terus memberi 0/0, faktorkan dan batalkan dahulu.",
      "极限是函数趋近的值。如果直接代入得到 0/0，就先因式分解再约分。",
    ),
    formulas: ["lim (x→a) (x² − a²)/(x − a) = 2a", "lim (x→∞) (ax + b)/(cx + d) = a/c"],
    examples: [{ q: "lim x→3 (x² − 9)/(x − 3)", steps: ["(x + 3)(x − 3)/(x − 3)", "x + 3 → 6"] }],
    generate(_level, r) {
      const a = int(r, 1, 9);
      if (r() < 0.5) return numberQ(S(`lim (x → ${a}) (x² − ${a * a}) / (x − ${a}) = ?`), 2 * a, [`(x + ${a})(x − ${a}) / (x − ${a})`, `= x + ${a} → ${2 * a}`]);
      const p = int(r, 1, 9);
      const q = pick(r, [2, 3, 4, 5]);
      return numberQ(addText(S(`lim (x → ∞) (${p}x + ${a}) / (${q}x − 1) = ?`), ROUND2), p / q, [`Divide by x: (${p} + ${a}/x)/(${q} − 1/x)`, `→ ${p}/${q} = ${round2(p / q)}`]);
    },
  },
  {
    id: "matrices",
    category: "university",
    title: T("Matrices", "Matriks", "矩阵"),
    levels: [3, 4],
    explain: T(
      "A matrix is a grid of numbers. For a 2×2 matrix [[a, b], [c, d]], the determinant is ad − bc. If it is 0, the matrix has no inverse.",
      "Matriks ialah grid nombor. Bagi matriks 2×2 [[a, b], [c, d]], penentu ialah ad − bc. Jika 0, matriks tiada songsangan.",
      "矩阵是数字组成的方阵。2×2 矩阵 [[a, b], [c, d]] 的行列式是 ad − bc；为 0 时矩阵没有逆矩阵。",
    ),
    formulas: ["det [[a, b], [c, d]] = ad − bc", "A⁻¹ = 1/(ad − bc) × [[d, −b], [−c, a]]", "(AB)ᵢⱼ = row i of A · column j of B"],
    examples: [{ q: "det [[3, 2], [1, 4]]", steps: ["3×4 − 2×1", "= 10"] }],
    generate(level, r) {
      const [a, b, c, d] = [int(r, -5, 9), int(r, -5, 9), int(r, -5, 9), int(r, -5, 9)];
      if (level === 3 || r() < 0.5) return numberQ(S(`det [[${a}, ${b}], [${c}, ${d}]] = ?`), a * d - b * c, [`(${a})(${d}) − (${b})(${c})`, `= ${a * d - b * c}`]);
      const [e, f] = [int(r, -4, 6), int(r, -4, 6)];
      return numberQ(T(`[[${a}, ${b}], [${c}, ${d}]] × [[${e}], [${f}]]. What is the top entry?`, `[[${a}, ${b}], [${c}, ${d}]] × [[${e}], [${f}]]. Apakah unsur atas?`, `[[${a}, ${b}], [${c}, ${d}]] × [[${e}], [${f}]]，上面的元素是多少？`), a * e + b * f, [`(${a})(${e}) + (${b})(${f})`, `= ${a * e + b * f}`]);
    },
  },
  {
    id: "vectors",
    category: "university",
    title: T("Vectors", "Vektor", "向量"),
    levels: [3, 4],
    explain: T(
      "A vector has size and direction. Its magnitude is found with Pythagoras. The dot product a·b = |a||b|cos θ tells how much two vectors point the same way.",
      "Vektor ada magnitud dan arah. Magnitudnya dicari dengan Pythagoras. Hasil darab skalar a·b = |a||b|kos θ menunjukkan sejauh mana dua vektor sehala.",
      "向量有大小和方向，模长用勾股定理求。点积 a·b = |a||b|cos θ 表示两个向量方向有多一致。",
    ),
    formulas: ["|(x, y)| = √(x² + y²)", "a · b = a₁b₁ + a₂b₂", "a ⟂ b ⇔ a · b = 0"],
    examples: [{ q: "(2, 3) · (4, −1)", steps: ["8 − 3", "= 5"] }],
    generate(level, r) {
      const [x1, y1, x2, y2] = [int(r, -6, 6), int(r, -6, 6), int(r, -6, 6), int(r, -6, 6)];
      if (level === 3 || r() < 0.4) {
        const [a, b] = pick(r, [[3, 4], [5, 12], [6, 8], [8, 15]] as [number, number][]);
        return numberQ(S(`|(${a}, ${-b})| = ?`), Math.hypot(a, b), [`√(${a}² + ${b}²)`, `= ${Math.hypot(a, b)}`]);
      }
      return numberQ(S(`(${x1}, ${y1}) · (${x2}, ${y2}) = ?`), x1 * x2 + y1 * y2, [`(${x1})(${x2}) + (${y1})(${y2})`, `= ${x1 * x2 + y1 * y2}`]);
    },
  },
  {
    id: "complex-numbers",
    category: "university",
    title: T("Complex Numbers", "Nombor Kompleks", "复数"),
    levels: [4],
    explain: T(
      "i is the number where i² = −1. A complex number is a + bi. Multiply like brackets, and replace i² with −1.",
      "i ialah nombor di mana i² = −1. Nombor kompleks ialah a + bi. Darab seperti kurungan, dan gantikan i² dengan −1.",
      "i 满足 i² = −1。复数写成 a + bi。相乘时像展开括号，再把 i² 换成 −1。",
    ),
    formulas: ["i² = −1", "|a + bi| = √(a² + b²)", "(a + bi)(c + di) = (ac − bd) + (ad + bc)i"],
    examples: [{ q: "(2 + 3i)(1 − i)", steps: ["2 − 2i + 3i − 3i²", "= 2 + i + 3 = 5 + i"] }],
    generate(_level, r) {
      const [a, b, c, d] = [int(r, -5, 6), int(r, 1, 6), int(r, -5, 6), int(r, -5, 6)];
      const kind = pick(r, ["real", "imag", "mod"]);
      if (kind === "mod") {
        const [p, q] = pick(r, [[3, 4], [5, 12], [6, 8], [8, 15]] as [number, number][]);
        return numberQ(S(`|${p} − ${q}i| = ?`), Math.hypot(p, q), [`√(${p}² + ${q}²)`, `= ${Math.hypot(p, q)}`]);
      }
      const part = kind === "real" ? a * c - b * d : a * d + b * c;
      const di = d < 0 ? `− ${Math.abs(d)}i` : `+ ${d}i`;
      return numberQ(T(`(${a} + ${b}i)(${c} ${di}). What is the ${kind === "real" ? "real" : "imaginary"} part?`, `(${a} + ${b}i)(${c} ${di}). Apakah bahagian ${kind === "real" ? "nyata" : "khayalan"}?`, `(${a} + ${b}i)(${c} ${di}) 的${kind === "real" ? "实部" : "虚部"}是多少？`), part, kind === "real" ? [`ac − bd = (${a})(${c}) − (${b})(${d})`, `= ${part}`] : [`ad + bc = (${a})(${d}) + (${b})(${c})`, `= ${part}`]);
    },
  },
  {
    id: "number-bases",
    category: "university",
    title: T("Binary & Hexadecimal", "Binari & Heksadesimal", "二进制与十六进制"),
    levels: [2, 3, 4],
    explain: T(
      "Computers count in base 2 (binary). Each place is a power of 2: 1011₂ = 8 + 0 + 2 + 1 = 11. Hexadecimal is base 16 (0–9, A–F).",
      "Komputer mengira dalam asas 2 (binari). Setiap tempat ialah kuasa 2: 1011₂ = 8 + 0 + 2 + 1 = 11. Heksadesimal ialah asas 16 (0–9, A–F).",
      "计算机用二进制计数，每一位是 2 的幂：1011₂ = 8 + 0 + 2 + 1 = 11。十六进制是 16 进制（0–9, A–F）。",
    ),
    formulas: ["1011₂ = 1·8 + 0·4 + 1·2 + 1·1", "FF₁₆ = 15·16 + 15 = 255"],
    examples: [{ q: "13 in binary", steps: ["13 = 8 + 4 + 1", "= 1101₂"] }],
    generate(level, r) {
      const n = int(r, 5, level === 2 ? 31 : 255);
      if (level === 2 || r() < 0.4) return numberQ(T(`Convert ${n.toString(2)}₂ to decimal`, `Tukar ${n.toString(2)}₂ kepada perpuluhan`, `把 ${n.toString(2)}₂ 化成十进制`), n, [n.toString(2).split("").map((bit, i, all) => `${bit}×${2 ** (all.length - 1 - i)}`).join(" + "), `= ${n}`]);
      if (r() < 0.5) return numberQ(T(`Convert ${n.toString(16).toUpperCase()}₁₆ to decimal`, `Tukar ${n.toString(16).toUpperCase()}₁₆ kepada perpuluhan`, `把 ${n.toString(16).toUpperCase()}₁₆ 化成十进制`), n, [`${n.toString(16).toUpperCase()} → ${Math.floor(n / 16)}×16 + ${n % 16}`, `= ${n}`]);
      return choiceQ(r, T(`Write ${n} in binary`, `Tulis ${n} dalam binari`, `把 ${n} 写成二进制`), n.toString(2), [(n + 1).toString(2), (n - 1).toString(2), (n ^ 2).toString(2)], [`${n} = ${n.toString(2)}₂`]);
    },
  },
  {
    id: "modular",
    category: "university",
    title: T("Modular Arithmetic", "Aritmetik Modulo", "模运算"),
    levels: [3, 4],
    explain: T(
      "a mod n is the remainder when a is divided by n. Clocks use mod 12; programmers use % for it. Used in cryptography and hashing.",
      "a mod n ialah baki apabila a dibahagi dengan n. Jam menggunakan mod 12; pengaturcara guna %. Digunakan dalam kriptografi dan hashing.",
      "a mod n 是 a 除以 n 的余数。时钟用 mod 12，程序员用 % 表示。密码学和哈希都会用到。",
    ),
    formulas: ["a mod n = a − n⌊a/n⌋", "(a + b) mod n = ((a mod n) + (b mod n)) mod n"],
    examples: [{ q: "It is 9 o'clock. What time after 30 hours (24h)?", steps: ["(9 + 30) mod 24", "= 15:00"] }],
    generate(level, r) {
      const n = pick(r, [5, 7, 9, 12, 24]);
      const a = int(r, n + 1, 300);
      if (level === 3 || r() < 0.5) return numberQ(S(`${a} mod ${n} = ?`), a % n, [`${a} = ${n} × ${Math.floor(a / n)} + ${a % n}`, `= ${a % n}`]);
      const base = int(r, 2, 9);
      const exp = int(r, 3, 8);
      const m = pick(r, [5, 7, 11, 13]);
      return numberQ(S(`${base}^${exp} mod ${m} = ?`), base ** exp % m, [`${base}^${exp} = ${base ** exp}`, `${base ** exp} mod ${m} = ${base ** exp % m}`]);
    },
  },
  {
    id: "functions",
    category: "university",
    title: T("Functions & Composite Functions", "Fungsi & Fungsi Gubahan", "函数与复合函数"),
    levels: [3, 4],
    explain: T(
      "A function takes an input and gives one output. fg(x) means: do g first, then f. The inverse f⁻¹ undoes f.",
      "Fungsi menerima input dan memberi satu output. fg(x) bermaksud: buat g dahulu, kemudian f. Songsangan f⁻¹ membatalkan f.",
      "函数给一个输入就得到一个输出。fg(x) 表示先做 g 再做 f。反函数 f⁻¹ 把 f 的结果还原。",
    ),
    formulas: ["fg(x) = f(g(x))", "f(x) = ax + b → f⁻¹(x) = (x − b)/a"],
    examples: [{ q: "f(x) = 2x + 1, g(x) = x², fg(3)", steps: ["g(3) = 9", "f(9) = 19"] }],
    generate(level, r) {
      const a = int(r, 2, 5);
      const b = int(r, -6, 6);
      const x = int(r, -3, 5);
      const c = int(r, 1, 4);
      if (level === 3 || r() < 0.5) return numberQ(T(`f(x) = ${a}x${signed(b)}, g(x) = x² + ${c}. Find fg(${x})`, `f(x) = ${a}x${signed(b)}, g(x) = x² + ${c}. Cari fg(${x})`, `f(x) = ${a}x${signed(b)}，g(x) = x² + ${c}，求 fg(${x})`), a * (x * x + c) + b, [`g(${x}) = ${x * x + c}`, `f(${x * x + c}) = ${a * (x * x + c) + b}`]);
      const y = a * x + b;
      return numberQ(T(`f(x) = ${a}x${signed(b)}. Find f⁻¹(${y})`, `f(x) = ${a}x${signed(b)}. Cari f⁻¹(${y})`, `f(x) = ${a}x${signed(b)}，求 f⁻¹(${y})`), x, [`f⁻¹(x) = (x${signed(-b)}) / ${a}`, `(${y}${signed(-b)}) / ${a} = ${x}`]);
    },
  },
  {
    id: "big-o",
    category: "university",
    title: T("Algorithm Complexity (Big-O)", "Kerumitan Algoritma (Big-O)", "算法复杂度（大 O）"),
    levels: [4],
    explain: T(
      "Big-O describes how running time grows as input n grows. A single loop is O(n), a loop inside a loop is O(n²), halving each time (binary search) is O(log n).",
      "Big-O menerangkan bagaimana masa larian bertambah apabila input n bertambah. Satu gelung ialah O(n), gelung dalam gelung ialah O(n²), membahagi dua setiap kali (carian binari) ialah O(log n).",
      "大 O 描述输入 n 变大时运行时间如何增长。单层循环是 O(n)，双层嵌套循环是 O(n²)，每次减半（二分查找）是 O(log n)。",
    ),
    formulas: ["O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)"],
    examples: [{ q: "Binary search on 1 000 000 items — max steps?", steps: ["log₂(1 000 000) ≈ 20", "≈ 20 steps"] }],
    generate(_level, r) {
      const cases: [string, string, string, string][] = [
        ["Linear search through an array", "Carian linear dalam tatasusunan", "在数组中线性查找", "O(n)"],
        ["Binary search in a sorted array", "Carian binari dalam tatasusunan tersusun", "在有序数组中二分查找", "O(log n)"],
        ["Two nested loops over n items", "Dua gelung bersarang atas n item", "对 n 个元素的两层嵌套循环", "O(n²)"],
        ["Merge sort", "Isihan cantum (merge sort)", "归并排序", "O(n log n)"],
        ["Reading arr[5] from an array", "Membaca arr[5] daripada tatasusunan", "读取数组 arr[5]", "O(1)"],
        ["Listing every subset of n items", "Menyenaraikan setiap subset bagi n item", "列出 n 个元素的所有子集", "O(2ⁿ)"],
      ];
      if (r() < 0.3) {
        const k = int(r, 8, 20);
        return numberQ(T(`Binary search on ${2 ** k} sorted items. Maximum number of halving steps?`, `Carian binari atas ${2 ** k} item tersusun. Bilangan maksimum langkah membahagi dua?`, `在 ${2 ** k} 个有序元素中二分查找，最多需要减半几次？`), k, [`log₂(${2 ** k}) = ${k}`]);
      }
      const [en, ms, zh, answer] = pick(r, cases);
      return choiceQ(r, T(`Time complexity: ${en}?`, `Kerumitan masa: ${ms}?`, `时间复杂度：${zh}？`), answer, ["O(1)", "O(log n)", "O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"].filter((o) => o !== answer).slice(0, 3), [`${en} → ${answer}`]);
    },
  },
];

