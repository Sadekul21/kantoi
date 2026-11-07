import { T, S, int, pick, round2, fracText, numberQ, choiceQ, fractionQ, addText, ROUND2, type Rng } from "../core";
import type { Topic } from "../types";

// 09 Geometry · 10 Mensuration · 11 Coordinate Geometry · 12 Trigonometry

const PI_NOTE = T(" (use π = 3.142, 2 d.p.)", " (guna π = 3.142, 2 t.p.)", "（π 取 3.142，保留两位小数）");
const PI = 3.142;
const deg = (radians: number) => (radians * 180) / Math.PI;
const rad = (degrees: number) => (degrees * Math.PI) / 180;
const nzInt = (r: Rng, min: number, max: number) => int(r, min, max) || 2;
const triples: [number, number, number][] = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [20, 21, 29]];
const pad = (n: number) => String(n).padStart(2, "0");

export const geometryTopics: Topic[] = [
  // ─── 09 GEOMETRY ───
  {
    id: "shapes",
    category: "geometry",
    title: T("2D & 3D Shapes", "Bentuk 2D & 3D", "平面图形与立体图形"),
    levels: [0, 1],
    explain: T(
      "2D shapes are flat (square, triangle, circle). 3D shapes are solid (cube, cylinder, pyramid). Count sides, corners (vertices), faces and edges.",
      "Bentuk 2D adalah rata (segi empat sama, segi tiga, bulatan). Bentuk 3D adalah pepejal (kubus, silinder, piramid). Kira sisi, bucu, muka dan tepi.",
      "平面图形是扁平的（正方形、三角形、圆形）；立体图形有体积（正方体、圆柱、棱锥）。数一数边、顶点、面和棱。",
    ),
    formulas: ["Cube: 6 faces, 12 edges, 8 vertices", "Faces + Vertices − Edges = 2"],
    examples: [{ q: "Sides of a hexagon", steps: ["hexa = 6", "= 6"] }],
    generate(level, r) {
      const flat: [string, string, string, number][] = [
        ["triangle", "segi tiga", "三角形", 3],
        ["square", "segi empat sama", "正方形", 4],
        ["pentagon", "pentagon", "五边形", 5],
        ["hexagon", "heksagon", "六边形", 6],
        ["octagon", "oktagon", "八边形", 8],
      ];
      const solid: [string, string, string, string, string, string, number][] = [
        ["faces", "muka", "面", "cube", "kubus", "正方体", 6],
        ["edges", "tepi", "棱", "cube", "kubus", "正方体", 12],
        ["vertices", "bucu", "顶点", "cube", "kubus", "正方体", 8],
        ["faces", "muka", "面", "square pyramid", "piramid tapak segi empat", "四棱锥", 5],
        ["vertices", "bucu", "顶点", "square pyramid", "piramid tapak segi empat", "四棱锥", 5],
        ["faces", "muka", "面", "triangular prism", "prisma segi tiga", "三棱柱", 5],
        ["edges", "tepi", "棱", "triangular prism", "prisma segi tiga", "三棱柱", 9],
      ];
      if (level === 0) {
        const [en, ms, zh, n] = pick(r, flat);
        return numberQ(T(`How many sides does a ${en} have?`, `Berapa sisi ada pada ${ms}?`, `${zh}有几条边？`), n, [`${en}: ${n}`]);
      }
      const [pen, pms, pzh, sen, sms, szh, n] = pick(r, solid);
      return numberQ(T(`How many ${pen} does a ${sen} have?`, `Berapa ${pms} ada pada ${sms}?`, `${szh}有几个${pzh}？`), n, [`${sen}: ${n} ${pen}`]);
    },
  },
  {
    id: "angles",
    category: "geometry",
    title: T("Angles & Lines", "Sudut & Garis", "角与直线"),
    levels: [1, 2],
    explain: T(
      "Angles on a straight line add to 180°. Angles around a point add to 360°. Vertically opposite angles are equal. With parallel lines, alternate (Z) angles are equal.",
      "Sudut pada garis lurus berjumlah 180°. Sudut sekitar satu titik berjumlah 360°. Sudut bertentang bucu adalah sama. Bagi garis selari, sudut selang-seli (Z) adalah sama.",
      "直线上的角加起来是 180°，围绕一点的角是 360°，对顶角相等。平行线中的内错角（Z 形）相等。",
    ),
    formulas: ["Straight line: 180°", "Around a point: 360°", "Triangle: 180°"],
    examples: [{ q: "Two angles on a line: 65° and x", steps: ["x = 180 − 65", "= 115°"] }],
    generate(level, r) {
      const kind = level === 1 ? pick(r, ["line", "point"]) : pick(r, ["line", "point", "triangle", "isosceles"]);
      const a = int(r, 20, 150);
      if (kind === "line") return numberQ(T(`Two angles on a straight line are ${a}° and x°. x = ?`, `Dua sudut pada garis lurus ialah ${a}° dan x°. x = ?`, `直线上两个角分别是 ${a}° 和 x°，x = ?`), 180 - a, [`180 − ${a} = ${180 - a}`]);
      if (kind === "point") {
        const b = int(r, 30, 140);
        const c = int(r, 20, 330 - a - b > 20 ? 330 - a - b : 40);
        return numberQ(T(`Angles around a point: ${a}°, ${b}°, ${c}° and x°. x = ?`, `Sudut sekitar satu titik: ${a}°, ${b}°, ${c}° dan x°. x = ?`, `围绕一点的角：${a}°、${b}°、${c}° 和 x°，x = ?`), 360 - a - b - c, [`360 − ${a} − ${b} − ${c} = ${360 - a - b - c}`]);
      }
      if (kind === "triangle") {
        const aa = Math.min(a, 140);
        const b = int(r, 20, 170 - aa);
        return numberQ(T(`A triangle has angles ${aa}° and ${b}°. The third angle = ?`, `Sebuah segi tiga ada sudut ${aa}° dan ${b}°. Sudut ketiga = ?`, `三角形两个角是 ${aa}° 和 ${b}°，第三个角 = ?`), 180 - aa - b, [`180 − ${aa} − ${b} = ${180 - aa - b}`]);
      }
      const top = pick(r, [20, 30, 40, 50, 70, 80, 100, 120]);
      return numberQ(T(`An isosceles triangle has a top angle of ${top}°. Each base angle = ?`, `Segi tiga sama kaki mempunyai sudut puncak ${top}°. Setiap sudut tapak = ?`, `等腰三角形顶角 ${top}°，每个底角 = ?`), (180 - top) / 2, [`(180 − ${top}) ÷ 2 = ${(180 - top) / 2}`]);
    },
  },
  {
    id: "polygons",
    category: "geometry",
    title: T("Polygons", "Poligon", "多边形"),
    levels: [2, 3],
    explain: T(
      "Interior angles of an n-sided polygon add to (n − 2) × 180°. Exterior angles of any polygon add to 360°.",
      "Hasil tambah sudut pedalaman poligon n sisi ialah (n − 2) × 180°. Hasil tambah sudut peluaran mana-mana poligon ialah 360°.",
      "n 边形的内角和是 (n − 2) × 180°。任何多边形的外角和都是 360°。",
    ),
    formulas: ["Sum of interior = (n − 2) × 180°", "Regular: each exterior = 360° / n"],
    examples: [{ q: "Each interior angle of a regular hexagon", steps: ["(6 − 2) × 180 = 720", "720 ÷ 6 = 120°"] }],
    generate(level, r) {
      const n = pick(r, [5, 6, 8, 9, 10, 12]);
      if (level === 2) return numberQ(T(`Sum of interior angles of a ${n}-sided polygon = ?°`, `Hasil tambah sudut pedalaman poligon ${n} sisi = ?°`, `${n} 边形的内角和 = ?°`), (n - 2) * 180, [`(${n} − 2) × 180 = ${(n - 2) * 180}`]);
      if (r() < 0.5) return numberQ(T(`Each interior angle of a regular ${n}-sided polygon = ?°`, `Setiap sudut pedalaman poligon sekata ${n} sisi = ?°`, `正 ${n} 边形每个内角 = ?°`), ((n - 2) * 180) / n, [`(${n} − 2) × 180 = ${(n - 2) * 180}`, `÷ ${n} = ${((n - 2) * 180) / n}`]);
      const ext = pick(r, [20, 24, 30, 36, 40, 45, 60, 72]);
      return numberQ(T(`Each exterior angle of a regular polygon is ${ext}°. How many sides?`, `Setiap sudut peluaran poligon sekata ialah ${ext}°. Berapa sisi?`, `正多边形每个外角是 ${ext}°，有几条边？`), 360 / ext, [`360 ÷ ${ext} = ${360 / ext}`]);
    },
  },
  {
    id: "circles",
    category: "geometry",
    title: T("Circle Parts & Angles", "Bahagian & Sudut Bulatan", "圆的部分与圆周角"),
    levels: [2, 3],
    explain: T(
      "Diameter = 2 × radius. The angle at the centre is twice the angle at the circumference standing on the same arc. The angle in a semicircle is 90°.",
      "Diameter = 2 × jejari. Sudut di pusat ialah dua kali sudut di lilitan yang dicangkum oleh lengkok yang sama. Sudut dalam semibulatan ialah 90°.",
      "直径 = 2 × 半径。同弧所对的圆心角是圆周角的两倍。半圆上的圆周角是 90°。",
    ),
    formulas: ["d = 2r", "centre angle = 2 × circumference angle", "angle in semicircle = 90°"],
    examples: [{ q: "Angle at circumference 35°, centre?", steps: ["2 × 35", "= 70°"] }],
    generate(level, r) {
      if (level === 2) {
        const radius = int(r, 2, 40);
        return r() < 0.5
          ? numberQ(T(`Radius = ${radius} cm. Diameter = ? cm`, `Jejari = ${radius} cm. Diameter = ? cm`, `半径 ${radius} cm，直径 = ? cm`), radius * 2, [`2 × ${radius} = ${radius * 2}`])
          : numberQ(T(`Diameter = ${radius * 2} cm. Radius = ? cm`, `Diameter = ${radius * 2} cm. Jejari = ? cm`, `直径 ${radius * 2} cm，半径 = ? cm`), radius, [`${radius * 2} ÷ 2 = ${radius}`]);
      }
      const a = int(r, 20, 80);
      if (r() < 0.5) return numberQ(T(`An angle at the circumference is ${a}°. The angle at the centre on the same arc = ?°`, `Sudut di lilitan ialah ${a}°. Sudut di pusat yang dicangkum lengkok sama = ?°`, `圆周角是 ${a}°，同弧所对的圆心角 = ?°`), 2 * a, [`2 × ${a} = ${2 * a}`]);
      return numberQ(T(`AB is a diameter and C is on the circle. Angle CAB = ${a}°. Angle CBA = ?°`, `AB ialah diameter dan C pada bulatan. Sudut CAB = ${a}°. Sudut CBA = ?°`, `AB 是直径，C 在圆上，∠CAB = ${a}°，∠CBA = ?°`), 90 - a, [`∠ACB = 90° (semicircle)`, `180 − 90 − ${a} = ${90 - a}`]);
    },
  },

  // ─── 10 MENSURATION ───
  {
    id: "money-time",
    category: "mensuration",
    title: T("Money & Time", "Wang & Masa", "钱币与时间"),
    levels: [0, 1],
    explain: T(
      "RM1 = 100 sen. 1 hour = 60 minutes. To find change, subtract the price from what you paid.",
      "RM1 = 100 sen. 1 jam = 60 minit. Untuk mencari baki, tolak harga daripada wang yang dibayar.",
      "RM1 = 100 仙，1 小时 = 60 分钟。找零钱时，用付的钱减去价格。",
    ),
    formulas: ["RM1 = 100 sen", "1 h = 60 min", "1 day = 24 h"],
    examples: [
      { q: "Pay RM10 for RM6.40", steps: ["10.00 − 6.40", "= RM3.60"] },
      { q: "2 h 15 min = ? min", steps: ["2 × 60 + 15", "= 135"] },
    ],
    generate(level, r) {
      if (r() < 0.5) {
        const pay = level === 0 ? pick(r, [5, 10]) : pick(r, [10, 20, 50]);
        const price = round2(int(r, 10, pay * 10 - 1) / 10);
        return numberQ(T(`You pay RM${pay} for nasi lemak and a drink costing RM${price.toFixed(2)}. How much change (RM)?`, `Anda bayar RM${pay} untuk nasi lemak dan air berharga RM${price.toFixed(2)}. Berapa baki (RM)?`, `椰浆饭和饮料共 RM${price.toFixed(2)}，你付了 RM${pay}，找回多少 RM？`), pay - price, [`${pay}.00 − ${price.toFixed(2)} = ${round2(pay - price).toFixed(2)}`]);
      }
      if (level === 0) {
        const h = int(r, 1, 4);
        return numberQ(T(`${h} hours = ? minutes`, `${h} jam = ? minit`, `${h} 小时 = ? 分钟`), h * 60, [`${h} × 60 = ${h * 60}`]);
      }
      const startH = int(r, 7, 15);
      const startM = pick(r, [0, 15, 20, 30, 45]);
      const dur = int(r, 35, 170);
      const end = startH * 60 + startM + dur;
      const startText = `${pad(startH)}:${pad(startM)}`;
      const endText = `${pad(Math.floor(end / 60))}:${pad(end % 60)}`;
      return numberQ(T(`Class starts at ${startText} and ends at ${endText}. How many minutes long?`, `Kelas bermula ${startText} dan tamat ${endText}. Berapa minit?`, `课从 ${startText} 上到 ${endText}，一共多少分钟？`), dur, [`${endText} − ${startText}`, `= ${dur} min`]);
    },
  },
  {
    id: "units",
    category: "mensuration",
    title: T("Units of Measurement", "Unit Ukuran", "计量单位"),
    levels: [0, 1, 2],
    explain: T(
      "Big unit → small unit: multiply. Small unit → big unit: divide. 1 m = 100 cm, 1 km = 1000 m, 1 kg = 1000 g, 1 L = 1000 ml.",
      "Unit besar → unit kecil: darab. Unit kecil → unit besar: bahagi. 1 m = 100 cm, 1 km = 1000 m, 1 kg = 1000 g, 1 L = 1000 ml.",
      "大单位化小单位用乘法，小单位化大单位用除法。1 m = 100 cm，1 km = 1000 m，1 kg = 1000 g，1 L = 1000 ml。",
    ),
    formulas: ["1 km = 1000 m", "1 m = 100 cm", "1 kg = 1000 g", "1 L = 1000 ml", "1 m² = 10 000 cm²"],
    examples: [{ q: "2.5 kg = ? g", steps: ["2.5 × 1000", "= 2500 g"] }],
    generate(level, r) {
      const conv: [string, string, number][] =
        level === 0
          ? [["m", "cm", 100], ["kg", "g", 1000], ["L", "ml", 1000]]
          : level === 1
            ? [["km", "m", 1000], ["m", "cm", 100], ["kg", "g", 1000], ["L", "ml", 1000]]
            : [["m²", "cm²", 10000], ["km", "cm", 100000], ["h", "s", 3600], ["m³", "L", 1000]];
      const [big, small, k] = pick(r, conv);
      const value = level === 0 ? int(r, 1, 9) : int(r, 2, 95) / 10;
      if (level > 0 && r() < 0.5) return numberQ(S(`${round2(value * k)} ${small} = ? ${big}`), value, [`${round2(value * k)} ÷ ${k} = ${value}`]);
      return numberQ(S(`${value} ${big} = ? ${small}`), value * k, [`${value} × ${k} = ${round2(value * k)}`]);
    },
  },
  {
    id: "perimeter-area",
    category: "mensuration",
    title: T("Perimeter & Area", "Perimeter & Luas", "周长与面积"),
    levels: [0, 1, 2],
    explain: T(
      "Perimeter = distance around the edge (add all sides). Area = space inside (square units). Rectangle area = length × width.",
      "Perimeter = jarak sekeliling (tambah semua sisi). Luas = ruang di dalam (unit persegi). Luas segi empat tepat = panjang × lebar.",
      "周长是绕图形一圈的长度（所有边相加）；面积是图形内部的大小（平方单位）。长方形面积 = 长 × 宽。",
    ),
    formulas: ["Rectangle: P = 2(l + w), A = l × w", "Triangle: A = ½ × base × height", "Trapezium: A = ½(a + b)h", "Parallelogram: A = base × height"],
    examples: [
      { q: "Rectangle 8 cm × 5 cm", steps: ["P = 2(8 + 5) = 26 cm", "A = 8 × 5 = 40 cm²"] },
      { q: "Triangle base 10, height 6", steps: ["½ × 10 × 6", "= 30 cm²"] },
    ],
    generate(level, r) {
      const l = int(r, 3, 20);
      const w = int(r, 2, l);
      if (level === 0) {
        return r() < 0.5
          ? numberQ(T(`A square has sides of ${w} cm. Perimeter = ? cm`, `Segi empat sama bersisi ${w} cm. Perimeter = ? cm`, `正方形边长 ${w} cm，周长 = ? cm`), 4 * w, [`4 × ${w} = ${4 * w}`])
          : numberQ(T(`A rectangle is ${l} cm by ${w} cm. Perimeter = ? cm`, `Segi empat tepat ${l} cm × ${w} cm. Perimeter = ? cm`, `长方形长 ${l} cm、宽 ${w} cm，周长 = ? cm`), 2 * (l + w), [`2 × (${l} + ${w}) = ${2 * (l + w)}`]);
      }
      if (level === 1) {
        return r() < 0.5
          ? numberQ(T(`Area of a ${l} cm × ${w} cm rectangle = ? cm²`, `Luas segi empat tepat ${l} cm × ${w} cm = ? cm²`, `${l} cm × ${w} cm 长方形的面积 = ? cm²`), l * w, [`${l} × ${w} = ${l * w}`])
          : numberQ(T(`Triangle: base ${l} cm, height ${w} cm. Area = ? cm²`, `Segi tiga: tapak ${l} cm, tinggi ${w} cm. Luas = ? cm²`, `三角形底 ${l} cm、高 ${w} cm，面积 = ? cm²`), (l * w) / 2, [`½ × ${l} × ${w} = ${(l * w) / 2}`]);
      }
      const a = int(r, 3, 12);
      const b = int(r, a + 1, 20);
      const h = int(r, 2, 12);
      return numberQ(T(`Trapezium with parallel sides ${a} cm and ${b} cm, height ${h} cm. Area = ? cm²`, `Trapezium dengan sisi selari ${a} cm dan ${b} cm, tinggi ${h} cm. Luas = ? cm²`, `梯形上底 ${a} cm、下底 ${b} cm、高 ${h} cm，面积 = ? cm²`), ((a + b) * h) / 2, [`½ × (${a} + ${b}) × ${h}`, `= ${((a + b) * h) / 2}`]);
    },
  },
  {
    id: "circle-measure",
    category: "mensuration",
    title: T("Circumference & Area of a Circle", "Lilitan & Luas Bulatan", "圆的周长与面积"),
    levels: [2, 3],
    explain: T(
      "Circumference is the distance around a circle: C = 2πr. Area: A = πr². π ≈ 3.142.",
      "Lilitan ialah jarak sekeliling bulatan: L = 2πj. Luas: A = πj². π ≈ 3.142.",
      "圆周长是绕圆一圈的长度：C = 2πr。面积：A = πr²。π ≈ 3.142。",
    ),
    formulas: ["C = 2πr = πd", "A = πr²", "Arc = θ/360 × 2πr", "Sector = θ/360 × πr²"],
    examples: [{ q: "r = 7 cm, area?", steps: ["3.142 × 7²", "= 153.96 cm²"] }],
    generate(level, r) {
      const radius = int(r, 2, 21);
      if (level === 2) {
        return r() < 0.5
          ? numberQ(addText(T(`Circumference of a circle with radius ${radius} cm = ? cm`, `Lilitan bulatan berjejari ${radius} cm = ? cm`, `半径 ${radius} cm 的圆周长 = ? cm`), PI_NOTE), 2 * PI * radius, [`2 × 3.142 × ${radius}`, `= ${round2(2 * PI * radius)}`])
          : numberQ(addText(T(`Area of a circle with radius ${radius} cm = ? cm²`, `Luas bulatan berjejari ${radius} cm = ? cm²`, `半径 ${radius} cm 的圆面积 = ? cm²`), PI_NOTE), PI * radius * radius, [`3.142 × ${radius}²`, `= ${round2(PI * radius * radius)}`]);
      }
      const theta = pick(r, [30, 45, 60, 72, 90, 120, 150]);
      return numberQ(addText(T(`Area of a sector with angle ${theta}° and radius ${radius} cm = ? cm²`, `Luas sektor bersudut ${theta}° dan jejari ${radius} cm = ? cm²`, `圆心角 ${theta}°、半径 ${radius} cm 的扇形面积 = ? cm²`), PI_NOTE), (theta / 360) * PI * radius * radius, [`${theta}/360 × 3.142 × ${radius}²`, `= ${round2((theta / 360) * PI * radius * radius)}`]);
    },
  },
  {
    id: "volume",
    category: "mensuration",
    title: T("Volume & Surface Area", "Isi Padu & Luas Permukaan", "体积与表面积"),
    levels: [1, 2, 3],
    explain: T(
      "Volume is the space inside a solid (cubic units). For prisms and cylinders: volume = area of cross-section × length. Surface area = total area of all faces.",
      "Isi padu ialah ruang dalam pepejal (unit padu). Bagi prisma dan silinder: isi padu = luas keratan rentas × panjang. Luas permukaan = jumlah luas semua muka.",
      "体积是立体内部的空间（立方单位）。棱柱和圆柱：体积 = 截面积 × 长度。表面积 = 所有面的面积之和。",
    ),
    formulas: ["Cuboid: V = l × w × h", "Cuboid SA = 2(lw + lh + wh)", "Cylinder: V = πr²h", "Cone: V = ⅓πr²h", "Sphere: V = 4/3 πr³"],
    examples: [{ q: "Cuboid 5 × 4 × 3", steps: ["V = 60 cm³", "SA = 2(20 + 15 + 12) = 94 cm²"] }],
    generate(level, r) {
      const l = int(r, 2, 12);
      const w = int(r, 2, 10);
      const h = int(r, 2, 10);
      if (level === 1) return numberQ(T(`Volume of a box ${l} cm × ${w} cm × ${h} cm = ? cm³`, `Isi padu kotak ${l} cm × ${w} cm × ${h} cm = ? cm³`, `${l} cm × ${w} cm × ${h} cm 盒子的体积 = ? cm³`), l * w * h, [`${l} × ${w} × ${h} = ${l * w * h}`]);
      if (level === 2) {
        return r() < 0.5
          ? numberQ(T(`Surface area of a cuboid ${l} × ${w} × ${h} cm = ? cm²`, `Luas permukaan kuboid ${l} × ${w} × ${h} cm = ? cm²`, `${l} × ${w} × ${h} cm 长方体的表面积 = ? cm²`), 2 * (l * w + l * h + w * h), [`2(${l * w} + ${l * h} + ${w * h})`, `= ${2 * (l * w + l * h + w * h)}`])
          : numberQ(addText(T(`Volume of a cylinder: radius ${w} cm, height ${h} cm = ? cm³`, `Isi padu silinder: jejari ${w} cm, tinggi ${h} cm = ? cm³`, `圆柱半径 ${w} cm、高 ${h} cm，体积 = ? cm³`), PI_NOTE), PI * w * w * h, [`3.142 × ${w}² × ${h}`, `= ${round2(PI * w * w * h)}`]);
      }
      return r() < 0.5
        ? numberQ(addText(T(`Volume of a cone: radius ${w} cm, height ${h} cm = ? cm³`, `Isi padu kon: jejari ${w} cm, tinggi ${h} cm = ? cm³`, `圆锥半径 ${w} cm、高 ${h} cm，体积 = ? cm³`), PI_NOTE), (PI * w * w * h) / 3, [`⅓ × 3.142 × ${w}² × ${h}`, `= ${round2((PI * w * w * h) / 3)}`])
        : numberQ(addText(T(`Volume of a sphere with radius ${w} cm = ? cm³`, `Isi padu sfera berjejari ${w} cm = ? cm³`, `半径 ${w} cm 的球体积 = ? cm³`), PI_NOTE), (4 / 3) * PI * w ** 3, [`4/3 × 3.142 × ${w}³`, `= ${round2((4 / 3) * PI * w ** 3)}`]);
    },
  },

  // ─── 11 COORDINATE GEOMETRY ───
  {
    id: "coordinates",
    category: "coordinate",
    title: T("Coordinates & Distance", "Koordinat & Jarak", "坐标与距离"),
    levels: [1, 2, 3],
    explain: T(
      "A point (x, y): x is across, y is up. The distance between two points comes from Pythagoras.",
      "Titik (x, y): x mengufuk, y mencancang. Jarak antara dua titik datang daripada Pythagoras.",
      "点 (x, y)：x 是横向，y 是纵向。两点间的距离由勾股定理得出。",
    ),
    formulas: ["d = √((x₂ − x₁)² + (y₂ − y₁)²)"],
    examples: [{ q: "(1, 2) to (4, 6)", steps: ["√(3² + 4²)", "= √25 = 5"] }],
    generate(level, r) {
      const x1 = int(r, -5, 5);
      const y1 = int(r, -5, 5);
      if (level === 1) {
        const dx = int(r, 1, 9);
        return numberQ(T(`How far is (${x1}, ${y1}) from (${x1 + dx}, ${y1})?`, `Berapa jauh (${x1}, ${y1}) dari (${x1 + dx}, ${y1})?`, `(${x1}, ${y1}) 和 (${x1 + dx}, ${y1}) 相距多远？`), dx, [`Same y → ${x1 + dx} − (${x1}) = ${dx}`]);
      }
      const [a, b] = pick(r, triples);
      const sx = pick(r, [1, -1]);
      const sy = pick(r, [1, -1]);
      return numberQ(T(`Distance between (${x1}, ${y1}) and (${x1 + sx * a}, ${y1 + sy * b}) = ?`, `Jarak antara (${x1}, ${y1}) dan (${x1 + sx * a}, ${y1 + sy * b}) = ?`, `(${x1}, ${y1}) 与 (${x1 + sx * a}, ${y1 + sy * b}) 的距离 = ?`), Math.hypot(a, b), [`√(${a}² + ${b}²) = √${a * a + b * b}`, `= ${Math.hypot(a, b)}`]);
    },
  },
  {
    id: "midpoint",
    category: "coordinate",
    title: T("Midpoint", "Titik Tengah", "中点"),
    levels: [2, 3],
    explain: T("The midpoint is the average of the x's and the average of the y's.", "Titik tengah ialah purata x dan purata y.", "中点就是两个 x 的平均数和两个 y 的平均数。"),
    formulas: ["M = ((x₁ + x₂)/2, (y₁ + y₂)/2)"],
    examples: [{ q: "(2, 3) and (8, 7)", steps: ["((2+8)/2, (3+7)/2)", "= (5, 5)"] }],
    generate(_level, r) {
      const x1 = int(r, -8, 8);
      const x2 = x1 + 2 * int(r, -6, 6);
      const y1 = int(r, -8, 8);
      const y2 = y1 + 2 * int(r, -6, 6);
      const askX = r() < 0.5;
      const axis = askX ? "x" : "y";
      return numberQ(T(`Midpoint of (${x1}, ${y1}) and (${x2}, ${y2}). The ${axis}-coordinate = ?`, `Titik tengah (${x1}, ${y1}) dan (${x2}, ${y2}). Koordinat-${axis} = ?`, `(${x1}, ${y1}) 与 (${x2}, ${y2}) 的中点，${axis} 坐标 = ?`), askX ? (x1 + x2) / 2 : (y1 + y2) / 2, [askX ? `(${x1} + ${x2}) ÷ 2 = ${(x1 + x2) / 2}` : `(${y1} + ${y2}) ÷ 2 = ${(y1 + y2) / 2}`]);
    },
  },
  {
    id: "gradient",
    category: "coordinate",
    title: T("Gradient & Straight Lines", "Kecerunan & Garis Lurus", "斜率与直线"),
    levels: [2, 3],
    explain: T(
      "Gradient m = rise ÷ run. In y = mx + c, m is the gradient and c is where the line crosses the y-axis.",
      "Kecerunan m = naik ÷ larian. Dalam y = mx + c, m ialah kecerunan dan c ialah pintasan-y.",
      "斜率 m = 竖直变化 ÷ 水平变化。在 y = mx + c 中，m 是斜率，c 是直线与 y 轴的交点。",
    ),
    formulas: ["m = (y₂ − y₁) / (x₂ − x₁)", "y = mx + c", "Parallel lines: same m", "Perpendicular: m₁ × m₂ = −1"],
    examples: [{ q: "Gradient (1, 2) → (3, 8)", steps: ["(8 − 2)/(3 − 1)", "= 6/2 = 3"] }],
    generate(level, r) {
      const m = nzInt(r, -5, 5);
      const c = int(r, -9, 9);
      const x1 = int(r, -4, 3);
      const x2 = x1 + int(r, 1, 4);
      const line = `y = ${m}x ${c < 0 ? "−" : "+"} ${Math.abs(c)}`;
      if (level === 2) {
        return r() < 0.5
          ? numberQ(T(`Gradient of the line through (${x1}, ${m * x1 + c}) and (${x2}, ${m * x2 + c}) = ?`, `Kecerunan garis melalui (${x1}, ${m * x1 + c}) dan (${x2}, ${m * x2 + c}) = ?`, `过 (${x1}, ${m * x1 + c}) 和 (${x2}, ${m * x2 + c}) 的直线斜率 = ?`), m, [`(${m * x2 + c} − ${m * x1 + c}) ÷ (${x2} − ${x1})`, `= ${m}`])
          : numberQ(T(`${line}. Find y when x = ${x2}`, `${line}. Cari y apabila x = ${x2}`, `${line}，x = ${x2} 时 y = ?`), m * x2 + c, [`${m}(${x2}) ${c < 0 ? "−" : "+"} ${Math.abs(c)} = ${m * x2 + c}`]);
      }
      if (r() < 0.5) return numberQ(T(`A line with gradient ${m} passes through (${x1}, ${m * x1 + c}). Find its y-intercept c.`, `Garis berkecerunan ${m} melalui (${x1}, ${m * x1 + c}). Cari pintasan-y, c.`, `斜率为 ${m} 的直线经过 (${x1}, ${m * x1 + c})，求 y 截距 c。`), c, [`${m * x1 + c} = ${m}(${x1}) + c`, `c = ${c}`]);
      return fractionQ(T(`Gradient of a line perpendicular to ${line} = ? (fraction)`, `Kecerunan garis berserenjang dengan ${line} = ? (pecahan)`, `与 ${line} 垂直的直线斜率 = ?（分数）`), -1, m, [`m₁ × m₂ = −1`, `m₂ = −1/${m} = ${fracText(-1, m)}`]);
    },
  },

  // ─── 12 TRIGONOMETRY ───
  {
    id: "pythagoras",
    category: "trigonometry",
    title: T("Pythagoras' Theorem", "Teorem Pythagoras", "勾股定理"),
    levels: [2, 3],
    explain: T(
      "In a right-angled triangle, the longest side (hypotenuse) squared equals the sum of the other two sides squared.",
      "Dalam segi tiga bersudut tegak, kuasa dua sisi terpanjang (hipotenus) sama dengan hasil tambah kuasa dua dua sisi lain.",
      "直角三角形中，最长边（斜边）的平方等于另外两边的平方和。",
    ),
    formulas: ["c² = a² + b²", "a = √(c² − b²)"],
    examples: [{ q: "Legs 6 and 8", steps: ["6² + 8² = 100", "c = 10"] }],
    generate(level, r) {
      const [a, b, c] = pick(r, triples);
      const k = level === 3 ? int(r, 1, 3) : 1;
      if (r() < 0.5) return numberQ(T(`A right triangle has shorter sides ${a * k} cm and ${b * k} cm. Hypotenuse = ? cm`, `Segi tiga bersudut tegak dengan sisi ${a * k} cm dan ${b * k} cm. Hipotenus = ? cm`, `直角三角形两条直角边 ${a * k} cm 和 ${b * k} cm，斜边 = ? cm`), c * k, [`${a * k}² + ${b * k}² = ${(c * k) ** 2}`, `√${(c * k) ** 2} = ${c * k}`]);
      return numberQ(T(`A ${c * k} m ladder leans on a wall. Its foot is ${a * k} m from the wall. How high up the wall does it reach (m)?`, `Tangga ${c * k} m bersandar pada dinding. Kakinya ${a * k} m dari dinding. Berapa tinggi ia mencapai dinding (m)?`, `一把 ${c * k} m 长的梯子靠在墙上，梯脚离墙 ${a * k} m，梯子顶端有多高（m）？`), b * k, [`${c * k}² − ${a * k}² = ${(b * k) ** 2}`, `√${(b * k) ** 2} = ${b * k}`]);
    },
  },
  {
    id: "trig-ratios",
    category: "trigonometry",
    title: T("SOH-CAH-TOA", "SOH-CAH-TOA (Nisbah Trigonometri)", "三角比（SOH-CAH-TOA）"),
    levels: [3, 4],
    explain: T(
      "In a right triangle: sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent. Remember SOH-CAH-TOA.",
      "Dalam segi tiga bersudut tegak: sin = bertentangan/hipotenus, kos = bersebelahan/hipotenus, tan = bertentangan/bersebelahan. Ingat SOH-CAH-TOA.",
      "直角三角形中：sin = 对边/斜边，cos = 邻边/斜边，tan = 对边/邻边。记住 SOH-CAH-TOA。",
    ),
    formulas: ["sin θ = O/H", "cos θ = A/H", "tan θ = O/A", "sin²θ + cos²θ = 1"],
    examples: [
      { q: "H = 10, θ = 30°, opposite?", steps: ["O = 10 × sin 30°", "= 10 × 0.5 = 5"] },
      { q: "O = 3, A = 4, θ?", steps: ["tan θ = 3/4", "θ = 36.87°"] },
    ],
    generate(level, r) {
      const [a, b, c] = pick(r, triples);
      const kind = pick(r, level === 3 ? ["ratio", "side", "angle"] : ["side", "angle", "identity"]);
      if (kind === "ratio") {
        const fn = pick(r, ["sin", "cos", "tan"]);
        const [n, d] = fn === "sin" ? [a, c] : fn === "cos" ? [b, c] : [a, b];
        const rule = fn === "sin" ? "O/H" : fn === "cos" ? "A/H" : "O/A";
        return fractionQ(T(`A right triangle has opposite = ${a}, adjacent = ${b}, hypotenuse = ${c}. ${fn} θ = ? (fraction)`, `Segi tiga bersudut tegak: bertentangan = ${a}, bersebelahan = ${b}, hipotenus = ${c}. ${fn} θ = ? (pecahan)`, `直角三角形对边 ${a}、邻边 ${b}、斜边 ${c}。${fn} θ = ?（分数）`), n, d, [`${fn} = ${rule}`, `= ${fracText(n, d)}`]);
      }
      if (kind === "side") {
        const theta = pick(r, [25, 30, 35, 40, 50, 55, 60]);
        const hyp = int(r, 5, 25);
        return numberQ(addText(T(`Hypotenuse = ${hyp} cm, angle θ = ${theta}°. Find the side opposite θ (cm)`, `Hipotenus = ${hyp} cm, sudut θ = ${theta}°. Cari sisi bertentangan θ (cm)`, `斜边 ${hyp} cm，角 θ = ${theta}°，求 θ 的对边（cm）`), ROUND2), hyp * Math.sin(rad(theta)), [`O = ${hyp} × sin ${theta}°`, `= ${round2(hyp * Math.sin(rad(theta)))}`]);
      }
      if (kind === "angle") return numberQ(addText(T(`Opposite = ${a}, adjacent = ${b}. Find angle θ in degrees`, `Bertentangan = ${a}, bersebelahan = ${b}. Cari sudut θ (darjah)`, `对边 ${a}，邻边 ${b}，求角 θ（度）`), ROUND2), deg(Math.atan(a / b)), [`tan θ = ${a}/${b}`, `θ = tan⁻¹(${round2(a / b)}) = ${round2(deg(Math.atan(a / b)))}°`]);
      return fractionQ(T(`sin θ = ${a}/${c} and θ is acute. cos θ = ? (fraction)`, `sin θ = ${a}/${c} dan θ ialah sudut tirus. kos θ = ? (pecahan)`, `sin θ = ${a}/${c}，θ 为锐角，cos θ = ?（分数）`), b, c, [`cos²θ = 1 − (${a}/${c})² = ${c * c - a * a}/${c * c}`, `cos θ = ${fracText(b, c)}`]);
    },
  },
  {
    id: "special-angles",
    category: "trigonometry",
    title: T("Special Angles & Sine/Cosine Rule", "Sudut Khas & Petua Sinus/Kosinus", "特殊角与正弦/余弦定理"),
    levels: [3, 4],
    explain: T(
      "Learn sin/cos/tan of 0°, 30°, 45°, 60°, 90°. For triangles without a right angle use the sine rule and cosine rule.",
      "Hafal sin/kos/tan bagi 0°, 30°, 45°, 60°, 90°. Bagi segi tiga tanpa sudut tegak, guna petua sinus dan petua kosinus.",
      "记住 0°、30°、45°、60°、90° 的 sin/cos/tan。没有直角的三角形用正弦定理和余弦定理。",
    ),
    formulas: ["sin 30° = ½, cos 60° = ½, tan 45° = 1", "a/sin A = b/sin B", "a² = b² + c² − 2bc cos A"],
    examples: [{ q: "b = 5, c = 8, A = 60°, a?", steps: ["a² = 25 + 64 − 80 × 0.5 = 49", "a = 7"] }],
    generate(level, r) {
      if (level === 3) {
        const items: [string, string][] = [["sin 30°", "1/2"], ["cos 60°", "1/2"], ["tan 45°", "1"], ["sin 90°", "1"], ["cos 0°", "1"], ["sin 0°", "0"], ["cos 90°", "0"], ["tan 0°", "0"]];
        const [q, a] = pick(r, items);
        return choiceQ(r, S(`${q} = ?`), a, ["1/2", "1", "0", "√3/2", "√2/2"].filter((x) => x !== a), [`${q} = ${a}`]);
      }
      const cases: [number, number, number, number][] = [[5, 8, 60, 7], [3, 8, 60, 7], [5, 3, 120, 7], [8, 15, 60, 13], [16, 10, 60, 14]];
      const [b, c, A, a] = pick(r, cases);
      const middle = round2(2 * b * c * Math.cos(rad(A)));
      return numberQ(T(`Triangle with b = ${b}, c = ${c} and angle A = ${A}°. Find a.`, `Segi tiga dengan b = ${b}, c = ${c} dan sudut A = ${A}°. Cari a.`, `三角形 b = ${b}、c = ${c}、∠A = ${A}°，求 a。`), a, [`a² = ${b}² + ${c}² − 2(${b})(${c})cos ${A}°`, `= ${b * b + c * c} − (${middle}) = ${a * a}`, `a = ${a}`]);
    },
  },
];
