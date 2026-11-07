import { T, S, int, pick, gcd, lcm, round2, fracText, numberQ, fractionQ, addText, ROUND2 } from "../core";
import type { Topic } from "../types";

// 03 Fractions & Decimals + 04 Percentage

export const fractionTopics: Topic[] = [
  // ─── 03 FRACTIONS & DECIMALS ───
  {
    id: "fraction-basics",
    category: "fractions",
    title: T("Fractions & Simplifying", "Pecahan & Permudahkan", "分数与约分"),
    levels: [0, 1, 2],
    explain: T(
      "A fraction is part of a whole: 3/4 means 3 parts out of 4 equal parts. To simplify, divide the top and bottom by the same number until you can't any more.",
      "Pecahan ialah sebahagian daripada keseluruhan: 3/4 bermaksud 3 bahagian daripada 4 bahagian sama. Untuk permudahkan, bahagi atas dan bawah dengan nombor yang sama sehingga tidak boleh lagi.",
      "分数表示整体的一部分：3/4 就是把整体平均分成 4 份，取其中 3 份。约分时，把分子和分母同时除以同一个数，直到不能再除。",
    ),
    formulas: ["a/b = (a÷k)/(b÷k)", "6/8 = 3/4  (÷2)"],
    examples: [
      { q: "Simplify 12/18", steps: ["HCF(12, 18) = 6", "12÷6 / 18÷6", "= 2/3"] },
      { q: "1/2 of 14 = ?", steps: ["14 ÷ 2 = 7"] },
    ],
    generate(level, r) {
      if (level === 0) {
        const d = pick(r, [2, 3, 4, 5]);
        const whole = d * int(r, 2, 6);
        return numberQ(T(`What is 1/${d} of ${whole}?`, `Berapakah 1/${d} daripada ${whole}?`, `${whole} 的 1/${d} 是多少？`), whole / d, [`${whole} ÷ ${d} = ${whole / d}`]);
      }
      const n = int(r, 1, 9);
      const d = int(r, n + 1, 12);
      const k = int(r, 2, level === 1 ? 5 : 9);
      return fractionQ(T(`Simplify ${n * k}/${d * k}`, `Permudahkan ${n * k}/${d * k}`, `约分 ${n * k}/${d * k}`), n, d, [`HCF(${n * k}, ${d * k}) = ${gcd(n * k, d * k)}`, `= ${fracText(n, d)}`]);
    },
  },
  {
    id: "fraction-add",
    category: "fractions",
    title: T("Adding & Subtracting Fractions", "Tambah & Tolak Pecahan", "分数加减法"),
    levels: [1, 2, 3],
    explain: T(
      "You can only add fractions with the same bottom number (denominator). Find the LCM of the denominators, change both fractions, then add the tops.",
      "Pecahan hanya boleh ditambah jika penyebutnya sama. Cari LCM penyebut, tukar kedua-dua pecahan, kemudian tambah pengangka.",
      "只有分母相同才能直接相加。先求分母的最小公倍数，通分后再把分子相加。",
    ),
    formulas: ["a/b + c/d = (ad + bc)/bd", "1/3 + 1/4 = 4/12 + 3/12 = 7/12"],
    examples: [
      { q: "1/3 + 1/4 = ?", steps: ["LCM(3, 4) = 12", "4/12 + 3/12", "= 7/12"] },
      { q: "5/6 − 1/2 = ?", steps: ["5/6 − 3/6 = 2/6", "= 1/3"] },
    ],
    generate(level, r) {
      const b = int(r, 2, level === 1 ? 6 : 10);
      const d = level === 1 ? b : int(r, 2, 10);
      const a = int(r, 1, b - 1 || 1);
      const c = int(r, 1, d - 1 || 1);
      const minus = level >= 2 && r() < 0.5;
      const m = lcm(b, d);
      const top = minus ? a * (m / b) - c * (m / d) : a * (m / b) + c * (m / d);
      const op = minus ? "−" : "+";
      return fractionQ(addText(S(`${a}/${b} ${op} ${c}/${d} = ?`), T(" (simplest form)", " (bentuk termudah)", "（最简分数）")), top, m, [
        `LCM(${b}, ${d}) = ${m}`,
        `${a * (m / b)}/${m} ${op} ${c * (m / d)}/${m} = ${top}/${m}`,
        `= ${fracText(top, m)}`,
      ]);
    },
  },
  {
    id: "fraction-multiply",
    category: "fractions",
    title: T("Multiplying & Dividing Fractions", "Darab & Bahagi Pecahan", "分数乘除法"),
    levels: [1, 2, 3],
    explain: T(
      "Multiply: top × top, bottom × bottom. Divide: flip the second fraction and multiply (Keep, Change, Flip).",
      "Darab: atas × atas, bawah × bawah. Bahagi: terbalikkan pecahan kedua dan darab (Kekal, Tukar, Terbalik).",
      "乘法：分子乘分子，分母乘分母。除法：把第二个分数倒过来再相乘。",
    ),
    formulas: ["a/b × c/d = ac/bd", "a/b ÷ c/d = a/b × d/c"],
    examples: [
      { q: "2/3 × 3/5 = ?", steps: ["6/15", "= 2/5"] },
      { q: "3/4 ÷ 1/2 = ?", steps: ["3/4 × 2/1 = 6/4", "= 3/2"] },
    ],
    generate(level, r) {
      const b = int(r, 2, 10);
      const d = int(r, 2, 10);
      const a = int(r, 1, b - 1);
      const c = int(r, 1, d - 1);
      if (level === 1 || r() < 0.5) return fractionQ(S(`${a}/${b} × ${c}/${d} = ?`), a * c, b * d, [`${a}×${c} / ${b}×${d} = ${a * c}/${b * d}`, `= ${fracText(a * c, b * d)}`]);
      return fractionQ(S(`${a}/${b} ÷ ${c}/${d} = ?`), a * d, b * c, [`${a}/${b} × ${d}/${c} = ${a * d}/${b * c}`, `= ${fracText(a * d, b * c)}`]);
    },
  },
  {
    id: "decimals",
    category: "fractions",
    title: T("Decimals", "Perpuluhan", "小数"),
    levels: [1, 2, 3],
    explain: T(
      "Decimals are fractions of 10, 100, 1000… Line up the decimal points to add or subtract. To multiply, ignore the points, multiply, then put back the total number of decimal places.",
      "Perpuluhan ialah pecahan per 10, 100, 1000… Selaraskan titik perpuluhan untuk tambah atau tolak. Untuk darab, abaikan titik, darab, kemudian letak semula jumlah tempat perpuluhan.",
      "小数就是十分之几、百分之几……加减时把小数点对齐。乘法时先不看小数点，乘完后再点上总的小数位数。",
    ),
    formulas: ["0.3 = 3/10", "0.25 = 25/100", "0.4 × 0.3 = 0.12  (1 + 1 = 2 places)"],
    examples: [
      { q: "0.4 × 0.3 = ?", steps: ["4 × 3 = 12", "2 decimal places", "= 0.12"] },
      { q: "3.6 ÷ 0.4 = ?", steps: ["36 ÷ 4 = 9"] },
    ],
    generate(level, r) {
      if (level === 1) {
        const a = int(r, 1, 99) / 10;
        const b = int(r, 1, 99) / 10;
        return numberQ(S(`${a} + ${b} = ?`), a + b, [`${a} + ${b} = ${round2(a + b)}`]);
      }
      if (level === 2) {
        const a = int(r, 2, 9) / 10;
        const b = int(r, 2, 9) / 10;
        return numberQ(S(`${a} × ${b} = ?`), a * b, [`${a * 10} × ${b * 10} = ${Math.round(a * b * 100)}`, `= ${round2(a * b)}`]);
      }
      const b = int(r, 2, 9) / 10;
      const c = int(r, 2, 20);
      const a = round2(b * c);
      return numberQ(S(`${a} ÷ ${b} = ?`), c, [`${a} ÷ ${b} = ${Math.round(a * 10)} ÷ ${Math.round(b * 10)}`, `= ${c}`]);
    },
  },
  {
    id: "convert-fdp",
    category: "fractions",
    title: T("Fractions ↔ Decimals ↔ Percent", "Pecahan ↔ Perpuluhan ↔ Peratus", "分数 ↔ 小数 ↔ 百分数"),
    levels: [1, 2],
    explain: T(
      "Fraction → decimal: divide top by bottom. Decimal → percent: × 100. Percent → fraction: put over 100 and simplify.",
      "Pecahan → perpuluhan: bahagi atas dengan bawah. Perpuluhan → peratus: × 100. Peratus → pecahan: letak per 100 dan permudahkan.",
      "分数化小数：分子除以分母。小数化百分数：× 100。百分数化分数：写成分母为 100 的分数再约分。",
    ),
    formulas: ["3/4 = 0.75 = 75%", "x% = x/100"],
    examples: [
      { q: "3/8 as a decimal", steps: ["3 ÷ 8 = 0.375"] },
      { q: "40% as a fraction", steps: ["40/100", "= 2/5"] },
    ],
    generate(level, r) {
      const pairs: [number, number][] = [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [1, 20], [9, 20], [1, 25], [3, 8], [1, 8]];
      const [n, d] = pick(r, pairs);
      const kind = level === 1 ? pick(r, ["dec", "pct"]) : pick(r, ["dec", "pct", "frac"]);
      if (kind === "dec") return numberQ(T(`Write ${n}/${d} as a decimal`, `Tulis ${n}/${d} sebagai perpuluhan`, `把 ${n}/${d} 写成小数`), n / d, [`${n} ÷ ${d} = ${n / d}`]);
      if (kind === "pct") return numberQ(T(`Write ${n}/${d} as a percentage (number only)`, `Tulis ${n}/${d} sebagai peratus (nombor sahaja)`, `把 ${n}/${d} 写成百分数（只写数字）`), (n / d) * 100, [`${n} ÷ ${d} = ${n / d}`, `× 100 = ${round2((n / d) * 100)}%`]);
      const pct = round2((n / d) * 100);
      return fractionQ(T(`Write ${pct}% as a fraction`, `Tulis ${pct}% sebagai pecahan`, `把 ${pct}% 写成分数`), n, d, [`${pct}/100`, `= ${fracText(n, d)}`]);
    },
  },
  {
    id: "rounding",
    category: "fractions",
    title: T("Rounding & Estimation", "Pembundaran & Anggaran", "四舍五入与估算"),
    levels: [1, 2, 3],
    explain: T(
      "Look at the digit right after the place you are rounding to. 5 or more → round up. 4 or less → keep it.",
      "Lihat digit selepas tempat yang hendak dibundarkan. 5 atau lebih → bundar naik. 4 atau kurang → kekal.",
      "看要保留的那一位后面的数字：5 或以上就进一，4 或以下就舍去。",
    ),
    formulas: ["3.47 → 3.5 (1 d.p.)", "2 649 → 2 600 (nearest 100)"],
    examples: [
      { q: "Round 7.86 to 1 d.p.", steps: ["Next digit 6 ≥ 5", "= 7.9"] },
      { q: "Round 4 349 to nearest 100", steps: ["Next digit 4 < 5", "= 4 300"] },
    ],
    generate(level, r) {
      if (level === 1) {
        const n = int(r, 1000, 9999);
        const to = pick(r, [10, 100]);
        const ans = Math.round(n / to) * to;
        return numberQ(T(`Round ${n} to the nearest ${to}`, `Bundarkan ${n} kepada ${to} terdekat`, `把 ${n} 四舍五入到最接近的 ${to}`), ans, [`${n} → ${ans}`]);
      }
      if (level === 2) {
        const n = int(r, 1000, 99999) / 1000;
        const ans = Math.round(n * 10) / 10;
        return numberQ(T(`Round ${n} to 1 decimal place`, `Bundarkan ${n} kepada 1 tempat perpuluhan`, `把 ${n} 保留一位小数`), ans, [`${n} → ${ans}`]);
      }
      const n = int(r, 10000, 99999);
      const ans = Number(n.toPrecision(2));
      return numberQ(T(`Round ${n} to 2 significant figures`, `Bundarkan ${n} kepada 2 angka bererti`, `把 ${n} 保留两位有效数字`), ans, [`First 2 significant digits: ${String(n).slice(0, 2)}`, `= ${ans}`]);
    },
  },

  // ─── 04 PERCENTAGE ───
  {
    id: "percent-of",
    category: "percentage",
    title: T("Percentage of an Amount", "Peratus Daripada Suatu Kuantiti", "求一个数的百分之几"),
    levels: [1, 2],
    explain: T(
      "Percent means 'out of 100'. To find x% of an amount, multiply the amount by x and divide by 100.",
      "Peratus bermaksud 'per 100'. Untuk mencari x% daripada suatu kuantiti, darab dengan x dan bahagi 100.",
      "百分数就是“每一百份中的几份”。求一个数的 x%，就用这个数乘 x 再除以 100。",
    ),
    formulas: ["x% of A = A × x / 100", "What % is a of b? = a/b × 100"],
    examples: [
      { q: "15% of RM80", steps: ["80 × 15 / 100", "= RM12"] },
      { q: "18 out of 24 = ?%", steps: ["18/24 × 100", "= 75%"] },
    ],
    generate(level, r) {
      if (level === 1 || r() < 0.5) {
        const pct = pick(r, [5, 10, 15, 20, 25, 30, 40, 50, 75]);
        const amt = int(r, 2, 40) * 20;
        return numberQ(T(`${pct}% of RM${amt} = RM?`, `${pct}% daripada RM${amt} = RM?`, `RM${amt} 的 ${pct}% = RM?`), (amt * pct) / 100, [`${amt} × ${pct} / 100 = ${(amt * pct) / 100}`]);
      }
      const total = pick(r, [20, 25, 40, 50, 80]);
      const part = int(r, 1, total - 1);
      return numberQ(T(`You scored ${part} out of ${total}. What percentage is that?`, `Anda dapat ${part} daripada ${total}. Berapa peratus?`, `你考了 ${total} 分中的 ${part} 分，是百分之几？`), (part / total) * 100, [`${part}/${total} × 100 = ${round2((part / total) * 100)}%`]);
    },
  },
  {
    id: "percent-change",
    category: "percentage",
    title: T("Percentage Increase & Decrease", "Peratus Kenaikan & Penurunan", "百分比增减"),
    levels: [2, 3],
    explain: T(
      "Percentage change = (new − old) ÷ old × 100. Always divide by the ORIGINAL value — that is the most common mistake.",
      "Peratus perubahan = (baharu − asal) ÷ asal × 100. Sentiasa bahagi dengan nilai ASAL — itu kesilapan paling biasa.",
      "百分比变化 = (新值 − 原值) ÷ 原值 × 100。一定要除以“原值”——这是最常见的错误。",
    ),
    formulas: ["% change = (new − old) / old × 100", "Increase by x%: A × (1 + x/100)"],
    examples: [
      { q: "RM50 → RM60, % increase?", steps: ["60 − 50 = 10", "10/50 × 100", "= 20%"] },
      { q: "Increase 80 by 15%", steps: ["80 × 1.15", "= 92"] },
    ],
    generate(level, r) {
      const old = int(r, 4, 40) * 10;
      const pct = pick(r, [5, 10, 12, 15, 20, 25, 30, 40]);
      const up = r() < 0.5;
      const updated = up ? old * (1 + pct / 100) : old * (1 - pct / 100);
      if (level === 2 || r() < 0.5) {
        return numberQ(
          up
            ? T(`Increase ${old} by ${pct}%`, `Naikkan ${old} sebanyak ${pct}%`, `把 ${old} 增加 ${pct}%`)
            : T(`Decrease ${old} by ${pct}%`, `Kurangkan ${old} sebanyak ${pct}%`, `把 ${old} 减少 ${pct}%`),
          updated,
          [`${old} × ${up ? 1 + pct / 100 : 1 - pct / 100}`, `= ${round2(updated)}`],
        );
      }
      return numberQ(
        T(`A price changes from RM${old} to RM${round2(updated)}. What is the percentage ${up ? "increase" : "decrease"}?`, `Harga berubah dari RM${old} ke RM${round2(updated)}. Berapakah peratus ${up ? "kenaikan" : "penurunan"}?`, `价格从 RM${old} 变成 RM${round2(updated)}，${up ? "增加" : "减少"}了百分之几？`),
        pct,
        [`|${round2(updated)} − ${old}| = ${round2(Math.abs(updated - old))}`, `÷ ${old} × 100 = ${pct}%`],
      );
    },
  },
  {
    id: "discount",
    category: "percentage",
    title: T("Discount & Sale Price", "Diskaun & Harga Jualan", "折扣与售价"),
    levels: [1, 2, 3],
    explain: T(
      "Sale price = original price − discount. Two discounts one after another are NOT added: 20% then 10% is not 30% off.",
      "Harga jualan = harga asal − diskaun. Dua diskaun berturut-turut TIDAK ditambah: 20% kemudian 10% bukan 30%.",
      "售价 = 原价 − 折扣。连续两次打折不能直接相加：先 20% 再 10% 并不等于 30%。",
    ),
    formulas: ["Sale = Price × (1 − d/100)", "20% then 10% → × 0.8 × 0.9 = × 0.72"],
    examples: [
      { q: "RM120 with 25% off", steps: ["120 × 0.75", "= RM90"] },
      { q: "RM200, 20% then 10% off", steps: ["200 × 0.8 = 160", "160 × 0.9 = RM144"] },
    ],
    generate(level, r) {
      const price = int(r, 3, 50) * 10;
      const d = pick(r, [10, 15, 20, 25, 30, 40, 50]);
      if (level < 3) {
        return numberQ(T(`A shirt costs RM${price}. It is ${d}% off. What is the sale price in RM?`, `Baju berharga RM${price}. Diskaun ${d}%. Berapakah harga jualan (RM)?`, `一件衣服原价 RM${price}，打 ${d}% 折扣。售价是多少 RM？`), price * (1 - d / 100), [`${price} × ${d}/100 = ${(price * d) / 100}`, `${price} − ${(price * d) / 100} = ${round2(price * (1 - d / 100))}`]);
      }
      const e = pick(r, [10, 20]);
      const final = price * (1 - d / 100) * (1 - e / 100);
      return numberQ(T(`RM${price} gets ${d}% off, then another ${e}% off at the counter. Final price in RM?`, `RM${price} diskaun ${d}%, kemudian diskaun ${e}% lagi di kaunter. Harga akhir (RM)?`, `RM${price} 先打 ${d}% 折扣，结账时再打 ${e}% 折扣。最后价格（RM）？`), final, [`${price} × ${1 - d / 100} = ${round2(price * (1 - d / 100))}`, `× ${1 - e / 100} = ${round2(final)}`]);
    },
  },
  {
    id: "profit-loss",
    category: "percentage",
    title: T("Profit & Loss", "Untung & Rugi", "利润与亏损"),
    levels: [2, 3],
    explain: T(
      "Profit = selling price − cost price. Profit % is always based on the COST price.",
      "Untung = harga jual − harga kos. Peratus untung sentiasa berdasarkan harga KOS.",
      "利润 = 售价 − 成本。利润率永远是以“成本”为基础计算的。",
    ),
    formulas: ["Profit = SP − CP", "Profit % = (SP − CP) / CP × 100"],
    examples: [
      { q: "CP RM40, SP RM50, profit %?", steps: ["50 − 40 = 10", "10/40 × 100", "= 25%"] },
    ],
    generate(level, r) {
      const cp = int(r, 4, 50) * 10;
      const pct = pick(r, [5, 10, 20, 25, 30, 40]);
      const loss = level === 3 && r() < 0.4;
      const sp = loss ? cp * (1 - pct / 100) : cp * (1 + pct / 100);
      if (r() < 0.5) {
        return numberQ(T(`A trader buys a phone case for RM${cp} and sells it for RM${round2(sp)}. What is the ${loss ? "loss" : "profit"} percentage?`, `Peniaga membeli sarung telefon RM${cp} dan menjualnya RM${round2(sp)}. Berapakah peratus ${loss ? "rugi" : "untung"}?`, `商人以 RM${cp} 买进手机壳，以 RM${round2(sp)} 卖出。${loss ? "亏损" : "利润"}率是多少？`), pct, [`|${round2(sp)} − ${cp}| = ${round2(Math.abs(sp - cp))}`, `÷ ${cp} × 100 = ${pct}%`]);
      }
      return numberQ(T(`Cost price RM${cp}. To make ${pct}% profit, what should the selling price be (RM)?`, `Harga kos RM${cp}. Untuk untung ${pct}%, berapakah harga jual (RM)?`, `成本 RM${cp}。要赚 ${pct}% 利润，售价应是多少 RM？`), cp * (1 + pct / 100), [`${cp} × ${1 + pct / 100}`, `= ${round2(cp * (1 + pct / 100))}`]);
    },
  },
  {
    id: "simple-interest",
    category: "percentage",
    title: T("Simple Interest", "Faedah Mudah", "单利"),
    levels: [2, 3],
    explain: T(
      "Simple interest is paid only on the starting amount (principal). It grows by the same amount every year.",
      "Faedah mudah dikira hanya atas jumlah asal (prinsipal). Ia bertambah dengan jumlah sama setiap tahun.",
      "单利只按本金计算利息，每年增加的利息都一样。",
    ),
    formulas: ["I = P × r × t", "r as decimal (5% = 0.05)", "Total = P + I"],
    examples: [{ q: "RM2000 at 4% for 3 years", steps: ["2000 × 0.04 × 3", "= RM240"] }],
    generate(level, r) {
      const p = int(r, 5, 50) * 100;
      const rate = pick(r, [2, 3, 4, 5, 6]);
      const t = int(r, 2, 6);
      const interest = (p * rate * t) / 100;
      if (level === 2 || r() < 0.5) return numberQ(T(`Simple interest on RM${p} at ${rate}% per year for ${t} years = RM?`, `Faedah mudah ke atas RM${p} pada ${rate}% setahun selama ${t} tahun = RM?`, `本金 RM${p}，年利率 ${rate}%，存 ${t} 年的单利是多少 RM？`), interest, [`I = ${p} × ${rate / 100} × ${t}`, `= ${interest}`]);
      return numberQ(T(`You save RM${p} at ${rate}% simple interest. Total after ${t} years (RM)?`, `Anda simpan RM${p} pada faedah mudah ${rate}%. Jumlah selepas ${t} tahun (RM)?`, `你以 ${rate}% 单利存入 RM${p}，${t} 年后共有多少 RM？`), p + interest, [`I = ${p} × ${rate / 100} × ${t} = ${interest}`, `${p} + ${interest} = ${p + interest}`]);
    },
  },
  {
    id: "compound-interest",
    category: "percentage",
    title: T("Compound Interest", "Faedah Kompaun", "复利"),
    levels: [3, 4],
    explain: T(
      "Compound interest earns interest on interest. Each year the amount is multiplied by (1 + r). This is also how 'too good to be true' investment scams make fake returns look believable.",
      "Faedah kompaun memberi faedah atas faedah. Setiap tahun jumlah didarab dengan (1 + r). Inilah juga cara scam pelaburan menjadikan pulangan palsu nampak meyakinkan.",
      "复利就是“利滚利”，每年金额都乘以 (1 + r)。投资骗局也常用它让假回报看起来很真实。",
    ),
    formulas: ["A = P(1 + r/n)^(nt)", "yearly: A = P(1 + r)^t"],
    examples: [{ q: "RM1000 at 10% for 2 years", steps: ["1000 × 1.1² ", "= 1000 × 1.21", "= RM1210"] }],
    generate(level, r) {
      const p = int(r, 1, 20) * 500;
      const rate = pick(r, [3, 4, 5, 6, 8, 10]);
      const t = int(r, 2, level === 4 ? 6 : 4);
      const a = p * Math.pow(1 + rate / 100, t);
      return numberQ(addText(T(`RM${p} at ${rate}% compound interest per year. Amount after ${t} years (RM)?`, `RM${p} pada faedah kompaun ${rate}% setahun. Jumlah selepas ${t} tahun (RM)?`, `RM${p}，年复利 ${rate}%，${t} 年后金额是多少 RM？`), ROUND2), a, [`A = ${p} × ${1 + rate / 100}^${t}`, `= ${round2(a)}`]);
    },
  },
];
