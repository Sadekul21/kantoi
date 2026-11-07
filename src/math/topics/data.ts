import { T, int, pick, shuffle, round2, fracText, numberQ, fractionQ, choiceQ, addText, ROUND2, type Rng } from "../core";
import type { Topic } from "../types";

// 13 Statistics · 14 Probability · 15 Logic & Discrete Maths

const list = (r: Rng, n: number, min: number, max: number) => Array.from({ length: n }, () => int(r, min, max));
const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);
const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));
const nCr = (n: number, k: number) => fact(n) / (fact(k) * fact(n - k));
const nPr = (n: number, k: number) => fact(n) / fact(n - k);

export const dataTopics: Topic[] = [
  // ─── 13 STATISTICS ───
  {
    id: "mean",
    category: "statistics",
    title: T("Mean (Average)", "Min (Purata)", "平均数"),
    levels: [1, 2, 3],
    explain: T(
      "Mean = add all the values, then divide by how many values there are.",
      "Min = tambah semua nilai, kemudian bahagi dengan bilangan nilai.",
      "平均数 = 把所有数加起来，再除以数的个数。",
    ),
    formulas: ["x̄ = Σx / n"],
    examples: [{ q: "Mean of 4, 7, 9, 12", steps: ["4 + 7 + 9 + 12 = 32", "32 ÷ 4 = 8"] }],
    generate(level, r) {
      const n = level === 1 ? 4 : int(r, 5, 7);
      const values = list(r, n, 1, level === 1 ? 20 : 90);
      if (level === 3 && r() < 0.5) {
        const target = Math.round(sum(values) / n) + int(r, 1, 5);
        const needed = target * (n + 1) - sum(values);
        return numberQ(T(`Marks: ${values.join(", ")}. What must the next mark be so the mean becomes ${target}?`, `Markah: ${values.join(", ")}. Berapakah markah seterusnya supaya min menjadi ${target}?`, `分数：${values.join(", ")}。下一次要考几分，平均分才会变成 ${target}？`), needed, [`Total needed = ${target} × ${n + 1} = ${target * (n + 1)}`, `${target * (n + 1)} − ${sum(values)} = ${needed}`]);
      }
      return numberQ(addText(T(`Find the mean of ${values.join(", ")}`, `Cari min bagi ${values.join(", ")}`, `求 ${values.join(", ")} 的平均数`), ROUND2), sum(values) / n, [`Σx = ${sum(values)}`, `${sum(values)} ÷ ${n} = ${round2(sum(values) / n)}`]);
    },
  },
  {
    id: "median-mode-range",
    category: "statistics",
    title: T("Median, Mode & Range", "Median, Mod & Julat", "中位数、众数与极差"),
    levels: [1, 2, 3],
    explain: T(
      "Median = middle value after sorting (average the two middle ones if needed). Mode = most frequent value. Range = largest − smallest.",
      "Median = nilai tengah selepas disusun (purata dua nilai tengah jika perlu). Mod = nilai paling kerap. Julat = terbesar − terkecil.",
      "中位数：排序后中间的数（偶数个时取中间两个的平均）。众数：出现次数最多的数。极差：最大值 − 最小值。",
    ),
    formulas: ["Median position = (n + 1) / 2", "Range = max − min"],
    examples: [{ q: "3, 8, 5, 8, 1, 6", steps: ["Sorted: 1, 3, 5, 6, 8, 8", "Median = (5 + 6)/2 = 5.5", "Mode = 8, Range = 7"] }],
    generate(level, r) {
      const n = level === 1 ? 5 : int(r, 6, 9);
      const values = list(r, n, 1, 30);
      const kind = pick(r, ["median", "mode", "range"]);
      const sorted = [...values].sort((a, b) => a - b);
      if (kind === "range") return numberQ(T(`Range of ${values.join(", ")} = ?`, `Julat bagi ${values.join(", ")} = ?`, `${values.join(", ")} 的极差 = ?`), sorted[n - 1] - sorted[0], [`${sorted[n - 1]} − ${sorted[0]} = ${sorted[n - 1] - sorted[0]}`]);
      if (kind === "mode") {
        const m = pick(r, values);
        const others = Array.from(new Set(values.filter((v) => v !== m)));
        const shuffled = shuffle(r, [...others, m, m, m]);
        return numberQ(T(`Mode of ${shuffled.join(", ")} = ?`, `Mod bagi ${shuffled.join(", ")} = ?`, `${shuffled.join(", ")} 的众数 = ?`), m, [`${m} appears 3 times`]);
      }
      const median = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
      return numberQ(T(`Median of ${values.join(", ")} = ?`, `Median bagi ${values.join(", ")} = ?`, `${values.join(", ")} 的中位数 = ?`), median, [`Sorted: ${sorted.join(", ")}`, `= ${median}`]);
    },
  },
  {
    id: "std-dev",
    category: "statistics",
    title: T("Variance & Standard Deviation", "Varians & Sisihan Piawai", "方差与标准差"),
    levels: [3, 4],
    explain: T(
      "Standard deviation measures how spread out data is. Small SD = values close to the mean. Big SD = values far apart.",
      "Sisihan piawai mengukur sejauh mana data tersebar. SP kecil = nilai dekat dengan min. SP besar = nilai berselerak.",
      "标准差衡量数据的分散程度。标准差小，数据靠近平均数；标准差大，数据很分散。",
    ),
    formulas: ["σ² = Σ(x − x̄)² / n", "σ = √(Σx²/n − x̄²)"],
    examples: [{ q: "2, 4, 6", steps: ["x̄ = 4", "σ² = (4 + 0 + 4)/3 = 2.67", "σ = 1.63"] }],
    generate(level, r) {
      const n = int(r, 4, 6);
      const values = list(r, n, 1, 15);
      const mean = sum(values) / n;
      const variance = sum(values.map((v) => (v - mean) ** 2)) / n;
      const askVar = level === 3 && r() < 0.5;
      return numberQ(addText(T(`Data: ${values.join(", ")}. Find the ${askVar ? "variance" : "standard deviation"}`, `Data: ${values.join(", ")}. Cari ${askVar ? "varians" : "sisihan piawai"}`, `数据：${values.join(", ")}。求${askVar ? "方差" : "标准差"}`), ROUND2), askVar ? variance : Math.sqrt(variance), [`x̄ = ${round2(mean)}`, `σ² = ${round2(variance)}`, askVar ? `= ${round2(variance)}` : `σ = √${round2(variance)} = ${round2(Math.sqrt(variance))}`]);
    },
  },

  // ─── 14 PROBABILITY ───
  {
    id: "probability",
    category: "probability",
    title: T("Basic Probability", "Kebarangkalian Asas", "基础概率"),
    levels: [1, 2, 3],
    explain: T(
      "Probability = favourable outcomes ÷ total outcomes. It is always between 0 (impossible) and 1 (certain). P(not A) = 1 − P(A).",
      "Kebarangkalian = kesudahan diingini ÷ jumlah kesudahan. Nilainya antara 0 (mustahil) dan 1 (pasti). P(bukan A) = 1 − P(A).",
      "概率 = 有利结果数 ÷ 所有结果数，总在 0（不可能）和 1（必然）之间。P(非 A) = 1 − P(A)。",
    ),
    formulas: ["P(A) = n(A) / n(S)", "P(A′) = 1 − P(A)"],
    examples: [{ q: "Bag: 3 red, 5 blue. P(red)?", steps: ["3 / (3 + 5)", "= 3/8"] }],
    generate(level, r) {
      const red = int(r, 1, 9);
      const blue = int(r, 1, 9);
      const green = level >= 2 ? int(r, 1, 6) : 0;
      const total = red + blue + green;
      if (level === 3 && r() < 0.5) return fractionQ(T(`A bag has ${red} red, ${blue} blue and ${green} green marbles. P(not blue) = ?`, `Beg ada ${red} guli merah, ${blue} biru dan ${green} hijau. P(bukan biru) = ?`, `袋里有 ${red} 颗红、${blue} 颗蓝、${green} 颗绿弹珠。P(不是蓝色) = ?`), total - blue, total, [`1 − ${blue}/${total}`, `= ${fracText(total - blue, total)}`]);
      if (level === 1) {
        const face = int(r, 1, 6);
        if (r() < 0.5) return fractionQ(T(`Roll a fair dice. P(getting ${face}) = ?`, `Lambung dadu adil. P(dapat ${face}) = ?`, `掷一颗公平的骰子，P(掷出 ${face}) = ?`), 1, 6, [`1 outcome out of 6`, `= 1/6`]);
      }
      return fractionQ(T(`A bag has ${red} red, ${blue} blue${green ? ` and ${green} green` : ""} marbles. P(red) = ?`, `Beg ada ${red} guli merah, ${blue} biru${green ? ` dan ${green} hijau` : ""}. P(merah) = ?`, `袋里有 ${red} 颗红、${blue} 颗蓝${green ? `、${green} 颗绿` : ""}弹珠。P(红色) = ?`), red, total, [`${red} / ${total}`, `= ${fracText(red, total)}`]);
    },
  },
  {
    id: "combined-events",
    category: "probability",
    title: T("Independent & Dependent Events", "Peristiwa Tak Bersandar & Bersandar", "独立事件与相关事件"),
    levels: [2, 3, 4],
    explain: T(
      "Independent (with replacement): multiply the probabilities. Dependent (without replacement): the second probability changes because one item is gone.",
      "Tak bersandar (dengan pengembalian): darab kebarangkalian. Bersandar (tanpa pengembalian): kebarangkalian kedua berubah kerana satu item sudah diambil.",
      "独立事件（放回）：概率相乘。相关事件（不放回）：第二次的概率会变，因为少了一个。",
    ),
    formulas: ["Independent: P(A and B) = P(A) × P(B)", "Dependent: P(A and B) = P(A) × P(B | A)", "P(A or B) = P(A) + P(B) − P(A and B)"],
    examples: [
      { q: "Two coins, P(2 heads)?", steps: ["½ × ½", "= 1/4"] },
      { q: "4 red, 6 blue, pick 2 without replacing. P(both red)?", steps: ["4/10 × 3/9", "= 12/90 = 2/15"] },
    ],
    generate(level, r) {
      if (level === 2) {
        const face = int(r, 1, 6);
        return fractionQ(T(`Toss a coin and roll a dice. P(head and ${face}) = ?`, `Lambung syiling dan dadu. P(kepala dan ${face}) = ?`, `抛一枚硬币并掷一颗骰子，P(正面且 ${face}) = ?`), 1, 12, [`½ × 1/6`, `= 1/12`]);
      }
      const red = int(r, 2, 6);
      const blue = int(r, 2, 7);
      const total = red + blue;
      const replace = level === 3 && r() < 0.5;
      if (replace) return fractionQ(T(`${red} red and ${blue} blue sweets. Pick one, put it back, pick again. P(both red) = ?`, `${red} gula-gula merah dan ${blue} biru. Ambil satu, pulangkan, ambil lagi. P(kedua-dua merah) = ?`, `${red} 颗红糖果和 ${blue} 颗蓝糖果。拿一颗放回，再拿一颗。P(两颗都是红) = ?`), red * red, total * total, [`${red}/${total} × ${red}/${total}`, `= ${fracText(red * red, total * total)}`]);
      return fractionQ(T(`${red} red and ${blue} blue sweets. Pick two without putting back. P(both red) = ?`, `${red} gula-gula merah dan ${blue} biru. Ambil dua tanpa dipulangkan. P(kedua-dua merah) = ?`, `${red} 颗红糖果和 ${blue} 颗蓝糖果，不放回地拿两颗。P(两颗都是红) = ?`), red * (red - 1), total * (total - 1), [`${red}/${total} × ${red - 1}/${total - 1}`, `= ${fracText(red * (red - 1), total * (total - 1))}`]);
    },
  },
  {
    id: "conditional",
    category: "probability",
    title: T("Conditional Probability", "Kebarangkalian Bersyarat", "条件概率"),
    levels: [3, 4],
    explain: T(
      "P(A | B) means 'the probability of A, given that B already happened'. Only look inside group B.",
      "P(A | B) bermaksud 'kebarangkalian A, diberi B telah berlaku'. Hanya lihat dalam kumpulan B.",
      "P(A | B) 表示“在 B 已经发生的情况下 A 发生的概率”，只在 B 这一组里看。",
    ),
    formulas: ["P(A | B) = P(A and B) / P(B)"],
    examples: [{ q: "30 students, 12 girls, 4 girls wear glasses. P(glasses | girl)?", steps: ["Look at girls only: 4/12", "= 1/3"] }],
    generate(_level, r) {
      const girls = int(r, 8, 20);
      const boys = int(r, 8, 20);
      const glassesGirls = int(r, 1, girls - 1);
      const glassesBoys = int(r, 1, boys - 1);
      const askGirl = r() < 0.5;
      return fractionQ(
        askGirl
          ? T(`A class has ${girls} girls (${glassesGirls} wear glasses) and ${boys} boys (${glassesBoys} wear glasses). A student wearing glasses is chosen. P(girl) = ?`, `Kelas ada ${girls} perempuan (${glassesGirls} berkaca mata) dan ${boys} lelaki (${glassesBoys} berkaca mata). Seorang murid berkaca mata dipilih. P(perempuan) = ?`, `班上有 ${girls} 个女生（${glassesGirls} 人戴眼镜）和 ${boys} 个男生（${glassesBoys} 人戴眼镜）。选出一个戴眼镜的学生，P(是女生) = ?`)
          : T(`A class has ${girls} girls (${glassesGirls} wear glasses) and ${boys} boys (${glassesBoys} wear glasses). A girl is chosen. P(she wears glasses) = ?`, `Kelas ada ${girls} perempuan (${glassesGirls} berkaca mata) dan ${boys} lelaki (${glassesBoys} berkaca mata). Seorang murid perempuan dipilih. P(dia berkaca mata) = ?`, `班上有 ${girls} 个女生（${glassesGirls} 人戴眼镜）和 ${boys} 个男生（${glassesBoys} 人戴眼镜）。选出一个女生，P(她戴眼镜) = ?`),
        glassesGirls,
        askGirl ? glassesGirls + glassesBoys : girls,
        askGirl ? [`Only glasses group: ${glassesGirls + glassesBoys}`, `${glassesGirls}/${glassesGirls + glassesBoys} = ${fracText(glassesGirls, glassesGirls + glassesBoys)}`] : [`Only girls: ${girls}`, `${glassesGirls}/${girls} = ${fracText(glassesGirls, girls)}`],
      );
    },
  },

  // ─── 15 LOGIC & DISCRETE MATHS ───
  {
    id: "sets",
    category: "discrete",
    title: T("Sets & Venn Diagrams", "Set & Gambar Rajah Venn", "集合与韦恩图"),
    levels: [2, 3],
    explain: T(
      "A ∪ B (union) = in A or B or both. A ∩ B (intersection) = in both. Don't count the overlap twice.",
      "A ∪ B (kesatuan) = dalam A atau B atau kedua-duanya. A ∩ B (persilangan) = dalam kedua-duanya. Jangan kira bahagian bertindih dua kali.",
      "A ∪ B（并集）：在 A 或 B 或两者中。A ∩ B（交集）：同时在两者中。重叠部分不要算两次。",
    ),
    formulas: ["n(A ∪ B) = n(A) + n(B) − n(A ∩ B)", "n(A′) = n(ξ) − n(A)"],
    examples: [{ q: "30 like football, 20 like badminton, 8 like both", steps: ["30 + 20 − 8", "= 42 like at least one"] }],
    generate(level, r) {
      const both = int(r, 2, 10);
      const a = both + int(r, 3, 15);
      const b = both + int(r, 3, 15);
      if (level === 2) {
        const A = Array.from(new Set(list(r, 5, 1, 12))).sort((x, y) => x - y);
        const B = Array.from(new Set(list(r, 5, 1, 12))).sort((x, y) => x - y);
        const inter = A.filter((x) => B.includes(x));
        return numberQ(T(`A = {${A.join(", ")}}, B = {${B.join(", ")}}. n(A ∩ B) = ?`, `A = {${A.join(", ")}}, B = {${B.join(", ")}}. n(A ∩ B) = ?`, `A = {${A.join(", ")}}，B = {${B.join(", ")}}。n(A ∩ B) = ?`), inter.length, [`A ∩ B = {${inter.join(", ")}}`, `= ${inter.length}`]);
      }
      const total = a + b - both + int(r, 0, 10);
      if (r() < 0.5) return numberQ(T(`In a class of ${total}, ${a} play football, ${b} play badminton, ${both} play both. How many play neither?`, `Dalam kelas ${total} orang, ${a} main bola sepak, ${b} main badminton, ${both} main kedua-duanya. Berapa tidak main kedua-duanya?`, `班上 ${total} 人，${a} 人踢足球，${b} 人打羽毛球，${both} 人两样都玩。有几人两样都不玩？`), total - (a + b - both), [`n(A ∪ B) = ${a} + ${b} − ${both} = ${a + b - both}`, `${total} − ${a + b - both} = ${total - (a + b - both)}`]);
      return numberQ(T(`${a} students like nasi lemak, ${b} like roti canai, ${a + b - both} like at least one. How many like both?`, `${a} murid suka nasi lemak, ${b} suka roti canai, ${a + b - both} suka sekurang-kurangnya satu. Berapa suka kedua-duanya?`, `${a} 个学生喜欢椰浆饭，${b} 个喜欢印度煎饼，${a + b - both} 个至少喜欢一样。两样都喜欢的有几个？`), both, [`${a} + ${b} − ${a + b - both}`, `= ${both}`]);
    },
  },
  {
    id: "logic",
    category: "discrete",
    title: T("Logic & Truth Tables", "Logik & Jadual Kebenaran", "逻辑与真值表"),
    levels: [3, 4],
    explain: T(
      "AND (∧) is true only if both are true. OR (∨) is true if at least one is true. NOT (¬) flips it. IF p THEN q is false only when p is true and q is false.",
      "DAN (∧) benar hanya jika kedua-duanya benar. ATAU (∨) benar jika sekurang-kurangnya satu benar. BUKAN (¬) menterbalikkan. JIKA p MAKA q palsu hanya apabila p benar dan q palsu.",
      "且（∧）：两个都真才为真。或（∨）：至少一个真就为真。非（¬）：取反。若 p 则 q：只有 p 真而 q 假时为假。",
    ),
    formulas: ["p ∧ q", "p ∨ q", "¬p", "p → q ≡ ¬p ∨ q"],
    examples: [{ q: "p = T, q = F. p → q?", steps: ["True → False", "= False"] }],
    generate(level, r) {
      const p = r() < 0.5;
      const q = r() < 0.5;
      const show = (v: boolean) => (v ? "T" : "F");
      const exprs: [string, boolean][] =
        level === 3
          ? [["p ∧ q", p && q], ["p ∨ q", p || q], ["¬p ∨ q", !p || q], ["¬(p ∧ q)", !(p && q)]]
          : [["p → q", !p || q], ["(p ∨ q) ∧ ¬q", (p || q) && !q], ["¬p → q", p || q], ["(p → q) ∧ (q → p)", p === q]];
      const [expr, value] = pick(r, exprs);
      return choiceQ(r, T(`p = ${show(p)}, q = ${show(q)}. What is ${expr}?`, `p = ${show(p)}, q = ${show(q)}. Apakah ${expr}?`, `p = ${show(p)}，q = ${show(q)}。${expr} 的值是？`), show(value), [show(!value)], [`${expr} with p = ${show(p)}, q = ${show(q)}`, `= ${show(value)}`]);
    },
  },
  {
    id: "sequences",
    category: "discrete",
    title: T("Number Patterns & Sequences", "Pola Nombor & Jujukan", "数字规律与数列"),
    levels: [0, 1, 2, 3],
    explain: T(
      "Arithmetic sequence: add the same number each time (common difference d). Geometric: multiply by the same number each time (common ratio r).",
      "Jujukan aritmetik: tambah nombor sama setiap kali (beza sepunya d). Geometri: darab dengan nombor sama setiap kali (nisbah sepunya r).",
      "等差数列：每次加同一个数（公差 d）。等比数列：每次乘同一个数（公比 r）。",
    ),
    formulas: ["Arithmetic: Tₙ = a + (n − 1)d", "Sₙ = n/2 [2a + (n − 1)d]", "Geometric: Tₙ = arⁿ⁻¹"],
    examples: [{ q: "5, 8, 11, … 20th term?", steps: ["a = 5, d = 3", "5 + 19 × 3", "= 62"] }],
    generate(level, r) {
      const a = int(r, 1, 20);
      const d = int(r, 2, level === 0 ? 5 : 9);
      if (level <= 1) {
        const seq = [a, a + d, a + 2 * d, a + 3 * d];
        return numberQ(T(`What comes next? ${seq.join(", ")}, __`, `Apakah seterusnya? ${seq.join(", ")}, __`, `下一个是什么？${seq.join(", ")}, __`), a + 4 * d, [`+${d} each time`, `${a + 3 * d} + ${d} = ${a + 4 * d}`]);
      }
      const n = int(r, 10, 40);
      if (level === 2) return numberQ(T(`${a}, ${a + d}, ${a + 2 * d}, … Find the ${n}th term.`, `${a}, ${a + d}, ${a + 2 * d}, … Cari sebutan ke-${n}.`, `${a}, ${a + d}, ${a + 2 * d}, …，求第 ${n} 项。`), a + (n - 1) * d, [`a = ${a}, d = ${d}`, `${a} + ${n - 1} × ${d} = ${a + (n - 1) * d}`]);
      if (r() < 0.5) {
        const m = int(r, 8, 20);
        return numberQ(T(`Sum of the first ${m} terms of ${a}, ${a + d}, ${a + 2 * d}, …`, `Hasil tambah ${m} sebutan pertama bagi ${a}, ${a + d}, ${a + 2 * d}, …`, `${a}, ${a + d}, ${a + 2 * d}, … 前 ${m} 项的和`), (m / 2) * (2 * a + (m - 1) * d), [`S = ${m}/2 × [2(${a}) + ${m - 1}(${d})]`, `= ${(m / 2) * (2 * a + (m - 1) * d)}`]);
      }
      const g = int(r, 2, 3);
      const first = int(r, 1, 5);
      const k = int(r, 5, 8);
      return numberQ(T(`${first}, ${first * g}, ${first * g * g}, … Find the ${k}th term.`, `${first}, ${first * g}, ${first * g * g}, … Cari sebutan ke-${k}.`, `${first}, ${first * g}, ${first * g * g}, …，求第 ${k} 项。`), first * g ** (k - 1), [`a = ${first}, r = ${g}`, `${first} × ${g}^${k - 1} = ${first * g ** (k - 1)}`]);
    },
  },
  {
    id: "counting",
    category: "discrete",
    title: T("Permutations & Combinations", "Pilih Atur & Gabungan", "排列与组合"),
    levels: [3, 4],
    explain: T(
      "Permutation: order matters (1st, 2nd, 3rd prize). Combination: order does not matter (choosing a team).",
      "Pilih atur: susunan penting (hadiah pertama, kedua, ketiga). Gabungan: susunan tidak penting (memilih pasukan).",
      "排列：顺序重要（一、二、三等奖）。组合：顺序不重要（选一个队）。",
    ),
    formulas: ["n! = n × (n − 1) × … × 1", "ⁿPᵣ = n! / (n − r)!", "ⁿCᵣ = n! / (r!(n − r)!)"],
    examples: [
      { q: "Arrange 3 of 5 people in a line", steps: ["⁵P₃ = 5 × 4 × 3", "= 60"] },
      { q: "Choose 2 from 6", steps: ["⁶C₂ = 15"] },
    ],
    generate(level, r) {
      const n = int(r, 5, level === 3 ? 8 : 10);
      const k = int(r, 2, 3);
      const kind = pick(r, level === 3 ? ["fact", "perm", "comb"] : ["perm", "comb", "word"]);
      if (kind === "fact") return numberQ(T(`In how many ways can ${k + 2} friends stand in a row for a photo?`, `Berapa cara ${k + 2} kawan boleh berdiri sebaris untuk bergambar?`, `${k + 2} 个朋友排成一排拍照，有几种排法？`), fact(k + 2), [`${k + 2}! = ${fact(k + 2)}`]);
      if (kind === "perm") return numberQ(T(`${n} students race. In how many ways can 1st, 2nd and 3rd place be given?`, `${n} murid berlumba. Berapa cara tempat pertama, kedua dan ketiga boleh diberi?`, `${n} 个学生赛跑，冠亚季军有几种可能？`), nPr(n, 3), [`${n}P3 = ${n} × ${n - 1} × ${n - 2}`, `= ${nPr(n, 3)}`]);
      if (kind === "comb") return numberQ(T(`Choose a committee of ${k} from ${n} students. How many ways?`, `Pilih jawatankuasa ${k} orang daripada ${n} murid. Berapa cara?`, `从 ${n} 个学生中选 ${k} 人组成委员会，有几种选法？`), nCr(n, k), [`${n}C${k} = ${n}! / (${k}! × ${n - k}!)`, `= ${nCr(n, k)}`]);
      return numberQ(T(`How many different arrangements of the letters in "KANTOI"?`, `Berapa susunan berbeza bagi huruf dalam "KANTOI"?`, `“KANTOI”的字母有多少种不同排列？`), 720, [`6 different letters`, `6! = 720`]);
    },
  },
  {
    id: "graph-theory",
    category: "discrete",
    title: T("Graph Theory Basics", "Asas Teori Graf", "图论基础"),
    levels: [3, 4],
    explain: T(
      "A graph has vertices (dots) and edges (lines). The degree of a vertex is how many edges touch it. The sum of all degrees is always 2 × number of edges.",
      "Graf ada bucu (titik) dan tepi (garis). Darjah bucu ialah bilangan tepi yang menyentuhnya. Hasil tambah semua darjah sentiasa 2 × bilangan tepi.",
      "图由顶点（点）和边（线）组成。一个顶点的度是连接它的边数。所有顶点度数之和总是边数的 2 倍。",
    ),
    formulas: ["Σ deg(v) = 2|E|", "Complete graph Kₙ: n(n − 1)/2 edges", "Tree with n vertices: n − 1 edges"],
    examples: [{ q: "Every one of 6 people shakes hands with every other", steps: ["K₆ edges = 6 × 5 / 2", "= 15"] }],
    generate(level, r) {
      const n = int(r, 4, 12);
      const kind = pick(r, level === 3 ? ["handshake", "tree"] : ["handshake", "degree", "tree"]);
      if (kind === "handshake") return numberQ(T(`${n} people each shake hands once with everyone else. How many handshakes?`, `${n} orang masing-masing bersalam sekali dengan semua orang lain. Berapa kali bersalam?`, `${n} 个人每两人握手一次，一共握手几次？`), (n * (n - 1)) / 2, [`K${n}: ${n} × ${n - 1} / 2`, `= ${(n * (n - 1)) / 2}`]);
      if (kind === "tree") return numberQ(T(`A tree (connected graph with no cycles) has ${n} vertices. How many edges?`, `Sebuah pokok (graf terkait tanpa kitaran) ada ${n} bucu. Berapa tepi?`, `一棵树（无环连通图）有 ${n} 个顶点，有几条边？`), n - 1, [`n − 1 = ${n - 1}`]);
      const degrees = list(r, 5, 1, 4);
      if (sum(degrees) % 2) degrees[0] += 1;
      return numberQ(T(`A graph has vertices with degrees ${degrees.join(", ")}. How many edges?`, `Graf mempunyai bucu berdarjah ${degrees.join(", ")}. Berapa tepi?`, `一个图各顶点的度为 ${degrees.join(", ")}，有几条边？`), sum(degrees) / 2, [`Σ deg = ${sum(degrees)}`, `÷ 2 = ${sum(degrees) / 2}`]);
    },
  },
];
