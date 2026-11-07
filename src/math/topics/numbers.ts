import { T, S, int, pick, gcd, lcm, round2, numberQ, choiceQ, setQ } from "../core";
import type { Topic } from "../types";

// 05 Ratio & Proportion + 06 Factors & Multiples (+ early-years place value)

function primeFactors(n: number) {
  const out: number[] = [];
  let x = n;
  for (let p = 2; p * p <= x; p++) {
    while (x % p === 0) {
      out.push(p);
      x /= p;
    }
  }
  if (x > 1) out.push(x);
  return out;
}

const isPrime = (n: number) => n > 1 && primeFactors(n).length === 1;

export const numberTopics: Topic[] = [
  {
    id: "place-value",
    category: "number",
    title: T("Place Value & Counting", "Nilai Tempat & Membilang", "数位与数数"),
    levels: [0, 1],
    explain: T(
      "Each digit has a value depending on its place: ones, tens, hundreds, thousands. In 4 352, the 3 means 3 hundreds = 300.",
      "Setiap digit ada nilai mengikut tempatnya: sa, puluh, ratus, ribu. Dalam 4 352, digit 3 bermaksud 3 ratus = 300.",
      "每个数字的值取决于它所在的数位：个、十、百、千。在 4 352 中，3 表示 3 个百 = 300。",
    ),
    formulas: ["4 352 = 4000 + 300 + 50 + 2"],
    examples: [
      { q: "Value of 7 in 2 761", steps: ["7 is in the hundreds place", "= 700"] },
      { q: "What comes after 399?", steps: ["399 + 1 = 400"] },
    ],
    generate(level, r) {
      if (level === 0 && r() < 0.5) {
        const n = int(r, 10, 990);
        const step = pick(r, [1, 2, 5, 10]);
        return numberQ(T(`Count on: ${n}, ${n + step}, ${n + 2 * step}, __`, `Bilang seterusnya: ${n}, ${n + step}, ${n + 2 * step}, __`, `接着数：${n}, ${n + step}, ${n + 2 * step}, __`), n + 3 * step, [`+${step} each time`, `${n + 2 * step} + ${step} = ${n + 3 * step}`]);
      }
      const n = level === 0 ? int(r, 100, 999) : int(r, 10000, 99999);
      const digits = String(n).split("");
      const pos = int(r, 0, digits.length - 2);
      const digit = Number(digits[pos]) || 1;
      const fixed = digits.map((d, i) => (i === pos ? String(digit) : d)).join("");
      const value = digit * Math.pow(10, digits.length - 1 - pos);
      return numberQ(T(`What is the value of the digit ${digit} at position ${pos + 1} (from the left) in ${fixed}?`, `Apakah nilai digit ${digit} di kedudukan ${pos + 1} (dari kiri) dalam ${fixed}?`, `在 ${fixed} 中，左起第 ${pos + 1} 位的数字 ${digit} 表示多少？`), value, [`${digit} × ${Math.pow(10, digits.length - 1 - pos)} = ${value}`]);
    },
  },

  // ─── 05 RATIO & PROPORTION ───
  {
    id: "ratio",
    category: "ratio",
    title: T("Ratio & Sharing", "Nisbah & Pembahagian", "比与按比分配"),
    levels: [1, 2, 3],
    explain: T(
      "A ratio compares amounts. To share RM60 in the ratio 2 : 3, add the parts (5), find one part (RM12), then multiply.",
      "Nisbah membandingkan kuantiti. Untuk bahagi RM60 dalam nisbah 2 : 3, tambah bahagian (5), cari satu bahagian (RM12), kemudian darab.",
      "比用来比较数量。把 RM60 按 2 : 3 分配：先把份数相加（5），求一份（RM12），再相乘。",
    ),
    formulas: ["a : b = ka : kb", "Share T in a : b → T × a/(a+b)"],
    examples: [
      { q: "Simplify 12 : 18", steps: ["HCF = 6", "= 2 : 3"] },
      { q: "Share RM60 in 2 : 3 — bigger share?", steps: ["2 + 3 = 5 parts", "60 ÷ 5 = 12", "3 × 12 = RM36"] },
    ],
    generate(level, r) {
      const a = int(r, 1, 7);
      let b = int(r, 1, 7);
      if (b === a) b++;
      if (level === 1) {
        const k = int(r, 2, 9);
        const g = gcd(a, b);
        return choiceQ(r, T(`Simplify ${a * k} : ${b * k}`, `Permudahkan ${a * k} : ${b * k}`, `化简 ${a * k} : ${b * k}`), `${a / g} : ${b / g}`, [`${b / g} : ${a / g}`, `${a * k} : ${b}`, `${a + 1} : ${b + 1}`], [`HCF = ${k * g}`, `= ${a / g} : ${b / g}`]);
      }
      const unit = int(r, 2, 30);
      const total = (a + b) * unit;
      if (level === 2) return numberQ(T(`Ali and Mei share RM${total} in the ratio ${a} : ${b}. How much does Mei get (RM)?`, `Ali dan Mei berkongsi RM${total} mengikut nisbah ${a} : ${b}. Berapa Mei dapat (RM)?`, `阿里和美美按 ${a} : ${b} 分 RM${total}。美美得到多少 RM？`), b * unit, [`${a} + ${b} = ${a + b} parts`, `${total} ÷ ${a + b} = ${unit}`, `${b} × ${unit} = ${b * unit}`]);
      const c = int(r, 1, 5);
      const total3 = (a + b + c) * unit;
      return numberQ(T(`RM${total3} is shared in the ratio ${a} : ${b} : ${c}. What is the difference between the biggest and smallest share (RM)?`, `RM${total3} dibahagi mengikut nisbah ${a} : ${b} : ${c}. Apakah beza antara bahagian terbesar dan terkecil (RM)?`, `RM${total3} 按 ${a} : ${b} : ${c} 分配。最大份和最小份相差多少 RM？`), (Math.max(a, b, c) - Math.min(a, b, c)) * unit, [`${a + b + c} parts → 1 part = ${unit}`, `(${Math.max(a, b, c)} − ${Math.min(a, b, c)}) × ${unit} = ${(Math.max(a, b, c) - Math.min(a, b, c)) * unit}`]);
    },
  },
  {
    id: "proportion",
    category: "ratio",
    title: T("Direct & Inverse Proportion", "Kadaran Langsung & Songsang", "正比例与反比例"),
    levels: [1, 2, 3],
    explain: T(
      "Direct: more of one means more of the other (more items → more cost). Inverse: more of one means less of the other (more workers → fewer days).",
      "Langsung: lebih satu, lebih yang lain (lebih barang → lebih kos). Songsang: lebih satu, kurang yang lain (lebih pekerja → kurang hari).",
      "正比例：一个变多，另一个也变多（买得多花得多）。反比例：一个变多，另一个变少（工人多，天数少）。",
    ),
    formulas: ["Direct: y = kx", "Inverse: y = k / x  (x × y stays the same)"],
    examples: [
      { q: "3 pens cost RM4.50. 7 pens?", steps: ["1 pen = 1.50", "7 × 1.50 = RM10.50"] },
      { q: "4 workers take 6 days. 3 workers?", steps: ["4 × 6 = 24 worker-days", "24 ÷ 3 = 8 days"] },
    ],
    generate(level, r) {
      if (level === 1 || r() < 0.5) {
        const each = int(r, 2, 15) / 2;
        const n = int(r, 2, 6);
        const m = int(r, 3, 12);
        return numberQ(T(`${n} notebooks cost RM${round2(each * n)}. How much do ${m} notebooks cost (RM)?`, `${n} buku nota berharga RM${round2(each * n)}. Berapakah harga ${m} buku nota (RM)?`, `${n} 本笔记本卖 RM${round2(each * n)}，${m} 本要多少 RM？`), each * m, [`1 = ${round2(each * n)} ÷ ${n} = ${each}`, `${m} × ${each} = ${round2(each * m)}`]);
      }
      const work = pick(r, [12, 18, 24, 30, 36, 48, 60]);
      const w1 = pick(r, [2, 3, 4, 6].filter((x) => work % x === 0));
      const w2 = pick(r, [2, 3, 4, 5, 6, 8, 10, 12].filter((x) => work % x === 0 && x !== w1));
      return numberQ(T(`${w1} workers paint a hall in ${work / w1} days. How many days would ${w2} workers take?`, `${w1} pekerja mengecat dewan dalam ${work / w1} hari. Berapa hari jika ${w2} pekerja?`, `${w1} 个工人 ${work / w1} 天油漆完礼堂，${w2} 个工人要几天？`), work / w2, [`${w1} × ${work / w1} = ${work} worker-days`, `${work} ÷ ${w2} = ${work / w2}`]);
    },
  },
  {
    id: "speed",
    category: "ratio",
    title: T("Rates, Speed, Distance & Time", "Kadar, Laju, Jarak & Masa", "速率、速度、路程与时间"),
    levels: [1, 2, 3],
    explain: T(
      "Speed tells how far you go in one unit of time. Cover the one you want in the triangle D / (S × T).",
      "Laju ialah jarak yang dilalui dalam satu unit masa. Tutup yang dicari dalam segi tiga J / (L × M).",
      "速度是单位时间内走过的路程。用三角形 D / (S × T) 遮住要求的那个量。",
    ),
    formulas: ["Speed = Distance ÷ Time", "Distance = Speed × Time", "Time = Distance ÷ Speed"],
    examples: [
      { q: "180 km in 2 h, speed?", steps: ["180 ÷ 2", "= 90 km/h"] },
      { q: "60 km/h for 45 min, distance?", steps: ["45 min = 0.75 h", "60 × 0.75 = 45 km"] },
    ],
    generate(level, r) {
      const speed = int(r, 4, 12) * 10;
      const time = level === 1 ? int(r, 1, 5) : pick(r, [0.5, 1.5, 2, 2.5, 3, 0.75]);
      const dist = speed * time;
      const ask = pick(r, ["speed", "dist", "time"]);
      if (ask === "speed") return numberQ(T(`A bus travels ${dist} km in ${time} hours. Speed in km/h?`, `Bas bergerak ${dist} km dalam ${time} jam. Laju (km/j)?`, `巴士 ${time} 小时行驶 ${dist} 公里，速度是多少 km/h？`), speed, [`${dist} ÷ ${time} = ${speed}`]);
      if (ask === "dist") return numberQ(T(`A car moves at ${speed} km/h for ${time} hours. Distance in km?`, `Kereta bergerak ${speed} km/j selama ${time} jam. Jarak (km)?`, `汽车以 ${speed} km/h 行驶 ${time} 小时，路程多少公里？`), dist, [`${speed} × ${time} = ${dist}`]);
      return numberQ(T(`How many hours to travel ${dist} km at ${speed} km/h?`, `Berapa jam untuk bergerak ${dist} km pada ${speed} km/j?`, `以 ${speed} km/h 行驶 ${dist} 公里需要几小时？`), time, [`${dist} ÷ ${speed} = ${time}`]);
    },
  },

  // ─── 06 FACTORS & MULTIPLES ───
  {
    id: "factors",
    category: "factors",
    title: T("Factors & Multiples", "Faktor & Gandaan", "因数与倍数"),
    levels: [1, 2],
    explain: T(
      "Factors divide a number exactly (factors of 12: 1, 2, 3, 4, 6, 12). Multiples are the times-table answers (multiples of 4: 4, 8, 12…).",
      "Faktor membahagi nombor tepat (faktor 12: 1, 2, 3, 4, 6, 12). Gandaan ialah jawapan sifir (gandaan 4: 4, 8, 12…).",
      "因数能整除这个数（12 的因数：1, 2, 3, 4, 6, 12）。倍数就是乘法表的结果（4 的倍数：4, 8, 12…）。",
    ),
    formulas: ["a is a factor of n ⇔ n ÷ a has no remainder"],
    examples: [{ q: "Factors of 18", steps: ["1×18, 2×9, 3×6", "1, 2, 3, 6, 9, 18"] }],
    generate(level, r) {
      if (level === 1 && r() < 0.5) {
        const n = int(r, 3, 12);
        const k = int(r, 3, 12);
        return numberQ(T(`What is the ${k}th multiple of ${n}?`, `Apakah gandaan ke-${k} bagi ${n}?`, `${n} 的第 ${k} 个倍数是多少？`), n * k, [`${n} × ${k} = ${n * k}`]);
      }
      const n = pick(r, [12, 16, 18, 20, 24, 28, 30, 36]);
      const factors = Array.from({ length: n }, (_, i) => i + 1).filter((f) => n % f === 0);
      return numberQ(T(`How many factors does ${n} have?`, `Berapakah bilangan faktor bagi ${n}?`, `${n} 有多少个因数？`), factors.length, [factors.join(", "), `= ${factors.length}`]);
    },
  },
  {
    id: "primes",
    category: "factors",
    title: T("Prime Numbers", "Nombor Perdana", "质数"),
    levels: [1, 2, 3],
    explain: T(
      "A prime has exactly two factors: 1 and itself (2, 3, 5, 7, 11…). 1 is NOT prime. 2 is the only even prime.",
      "Nombor perdana ada tepat dua faktor: 1 dan dirinya (2, 3, 5, 7, 11…). 1 BUKAN perdana. 2 satu-satunya perdana genap.",
      "质数恰好有两个因数：1 和它本身（2, 3, 5, 7, 11…）。1 不是质数，2 是唯一的偶质数。",
    ),
    formulas: ["Test n: try dividing by primes up to √n"],
    examples: [{ q: "Is 91 prime?", steps: ["91 = 7 × 13", "Not prime"] }],
    generate(level, r) {
      const max = level === 1 ? 50 : 150;
      const prime = pick(r, Array.from({ length: max }, (_, i) => i + 1).filter(isPrime).filter((p) => p > 10));
      const fakes = [int(r, 2, 9) * 2 + 20, 51, 57, 91, 87, 39, 49, 121, 93, 77].filter((x) => x <= max + 30);
      const wrongs = [pick(r, fakes), pick(r, fakes), pick(r, fakes), 1].map(String);
      if (level === 3 && r() < 0.5) {
        const lo = int(r, 10, 60);
        const count = Array.from({ length: 21 }, (_, i) => lo + i).filter(isPrime);
        return numberQ(T(`How many prime numbers are between ${lo} and ${lo + 20} (inclusive)?`, `Berapa nombor perdana antara ${lo} dan ${lo + 20} (termasuk)?`, `${lo} 到 ${lo + 20}（含）之间有多少个质数？`), count.length, [count.join(", ") || "—", `= ${count.length}`]);
      }
      return choiceQ(r, T(`Which one is a prime number?`, `Yang manakah nombor perdana?`, `哪一个是质数？`), String(prime), wrongs, [`${prime}: factors 1 and ${prime} only`]);
    },
  },
  {
    id: "prime-factorization",
    category: "factors",
    title: T("Prime Factorisation", "Pemfaktoran Perdana", "质因数分解"),
    levels: [2, 3],
    explain: T(
      "Break a number into primes using a factor tree: 60 → 2 × 30 → 2 × 2 × 15 → 2 × 2 × 3 × 5.",
      "Pecahkan nombor kepada nombor perdana menggunakan pokok faktor: 60 → 2 × 30 → 2 × 2 × 15 → 2 × 2 × 3 × 5.",
      "用因数树把一个数分解成质数相乘：60 → 2 × 30 → 2 × 2 × 15 → 2 × 2 × 3 × 5。",
    ),
    formulas: ["60 = 2² × 3 × 5"],
    examples: [{ q: "Prime factors of 84", steps: ["84 = 2 × 42 = 2 × 2 × 21", "= 2 × 2 × 3 × 7"] }],
    generate(level, r) {
      const n = pick(r, level === 2 ? [12, 18, 20, 28, 30, 36, 42, 45, 50, 60, 72] : [84, 90, 96, 120, 126, 150, 180, 210, 252, 360]);
      const pf = primeFactors(n);
      if (r() < 0.5) return numberQ(T(`What is the largest prime factor of ${n}?`, `Apakah faktor perdana terbesar bagi ${n}?`, `${n} 最大的质因数是多少？`), Math.max(...pf), [`${n} = ${pf.join(" × ")}`]);
      return setQ(T(`Write ${n} as a product of primes (list them, e.g. 2, 2, 3)`, `Tulis ${n} sebagai hasil darab nombor perdana (senaraikan, cth. 2, 2, 3)`, `把 ${n} 写成质数相乘（列出来，如 2, 2, 3）`), pf, [`${n} = ${pf.join(" × ")}`]);
    },
  },
  {
    id: "hcf-lcm",
    category: "factors",
    title: T("HCF & LCM", "FSTB & GSTK", "最大公因数与最小公倍数"),
    levels: [1, 2, 3],
    explain: T(
      "HCF = biggest number that divides both. LCM = smallest number both divide into. Real life: LCM tells when two buses arrive together again.",
      "FSTB = nombor terbesar yang membahagi kedua-duanya. GSTK = nombor terkecil yang boleh dibahagi oleh kedua-duanya. Contoh: GSTK memberitahu bila dua bas tiba serentak lagi.",
      "最大公因数：能同时整除两个数的最大数。最小公倍数：两个数都能整除的最小数。生活例子：两路巴士何时再次同时到站。",
    ),
    formulas: ["HCF × LCM = a × b", "LCM(4, 6) = 12, HCF(4, 6) = 2"],
    examples: [
      { q: "HCF(24, 36)", steps: ["24 = 2³×3, 36 = 2²×3²", "2² × 3 = 12"] },
      { q: "Buses every 8 and 12 min", steps: ["LCM(8, 12) = 24", "Together after 24 min"] },
    ],
    generate(level, r) {
      const g = int(r, 2, level === 1 ? 6 : 12);
      const a = g * int(r, 1, 6);
      let b = g * int(r, 2, 7);
      if (a === b) b += g;
      if (level === 3) {
        const x = pick(r, [6, 8, 10, 12, 15]);
        const y = pick(r, [9, 14, 16, 18, 20].filter((v) => v !== x));
        return numberQ(T(`Bus A comes every ${x} minutes, Bus B every ${y} minutes. Both leave at 7:00 am. After how many minutes do they leave together again?`, `Bas A datang setiap ${x} minit, Bas B setiap ${y} minit. Kedua-duanya bertolak 7:00 pagi. Selepas berapa minit mereka bertolak serentak lagi?`, `A 巴士每 ${x} 分钟一班，B 巴士每 ${y} 分钟一班，早上 7:00 同时开出。多少分钟后再次同时开出？`), lcm(x, y), [`LCM(${x}, ${y}) = ${lcm(x, y)}`]);
      }
      return r() < 0.5
        ? numberQ(S(`HCF(${a}, ${b}) = ?`), gcd(a, b), [`Factors of ${a} and ${b}`, `Biggest common = ${gcd(a, b)}`])
        : numberQ(S(`LCM(${a}, ${b}) = ?`), lcm(a, b), [`${a} × ${b} ÷ HCF(${gcd(a, b)})`, `= ${lcm(a, b)}`]);
    },
  },
  {
    id: "divisibility",
    category: "factors",
    title: T("Divisibility Rules", "Petua Kebolehbahagian", "整除规则"),
    levels: [1, 2],
    explain: T(
      "÷2: last digit even. ÷3: digit sum divisible by 3. ÷5: ends in 0 or 5. ÷9: digit sum divisible by 9. ÷4: last two digits divisible by 4.",
      "÷2: digit akhir genap. ÷3: hasil tambah digit boleh dibahagi 3. ÷5: berakhir 0 atau 5. ÷9: hasil tambah digit boleh dibahagi 9. ÷4: dua digit akhir boleh dibahagi 4.",
      "÷2：末位是偶数。÷3：各位数字之和能被 3 整除。÷5：末位是 0 或 5。÷9：数字和能被 9 整除。÷4：末两位能被 4 整除。",
    ),
    formulas: ["3 456: 3+4+5+6 = 18 → ÷3 ✓ ÷9 ✓"],
    examples: [{ q: "Is 2 718 divisible by 9?", steps: ["2+7+1+8 = 18", "18 ÷ 9 ✓ → yes"] }],
    generate(level, r) {
      const d = pick(r, level === 1 ? [2, 3, 5] : [3, 4, 9]);
      const good = d * int(r, 101, 999);
      const wrongs = [good + 1, good + 2, good - 1].filter((x) => x % d !== 0).map(String);
      return choiceQ(r, T(`Which number is divisible by ${d}?`, `Nombor manakah boleh dibahagi dengan ${d}?`, `哪个数能被 ${d} 整除？`), String(good), wrongs, [`${good} ÷ ${d} = ${good / d}`]);
    },
  },
];
