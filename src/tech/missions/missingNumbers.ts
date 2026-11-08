import type { Text } from "@/i18n/config";
import type { CleanTable } from "../engine/dataClean";
import type { LabMission } from "./types";

const t = (en: string, ms: string, zh: string): Text => ({ en, ms, zh });

// 20 rows of made-up sales from a student bake sale. 8 problems are hidden inside.
const table: CleanTable = {
  name: "sales",
  columns: ["id", "name", "city", "age", "sales"],
  rows: [
    [1, "Aina", "Penang", 24, 420],
    [2, "Wei Jie", "Johor", 31, 300],
    [3, "Kavitha", "Johor", 28, 520],
    [4, "Daniel", "Sabah", 35, 300],
    [5, "Farah", "penang", 22, 400],
    [6, "Hafiz", "Kuala Lumpur", 40, 390],
    [7, "Kavitha", "Johor", 28, 520],
    [8, "Mei Ling", "Penang", 29, 480],
    [9, "Arjun", "KUALA LUMPUR", 33, 410],
    [10, "Siti", "Sabah", 27, 320],
    [11, "Jason", "Johor", 45, 510],
    [12, "Nurul", "Penang", 250, 900],
    [13, "Ravi", "Kuala Lumpur", 38, 360],
    [14, "Lina", "Penang", 26, null],
    [15, "Jason", "Johor", 45, 510],
    [16, "Ahmad", "Sabah", 30, 340],
    [17, "Chong", "Kuala Lumpur", null, 430],
    [18, "Priya", "Johor", 24, 320],
    [19, "Zul", "Penang", 31, -40],
    [20, "Grace", "Sabah", 36, 310],
  ],
  issues: [
    { row: 7, column: "name", rowLevel: true, action: "removeDuplicate", duplicateOf: 3, why: t("Row 7 is an exact copy of row 3. Counting it twice would inflate Johor's sales.", "Baris 7 salinan tepat baris 3. Mengiranya dua kali akan menggelembungkan jualan Johor.", "第 7 行和第 3 行完全一样。重复计算会虚增柔佛的销售额。") },
    { row: 15, column: "name", rowLevel: true, action: "removeDuplicate", duplicateOf: 11, why: t("Row 15 repeats row 11 — same person, same sale.", "Baris 15 mengulang baris 11 — orang dan jualan yang sama.", "第 15 行重复了第 11 行——同一个人、同一笔销售。") },
    { row: 5, column: "city", rowLevel: false, action: "fixFormat", fixed: "Penang", why: t("'penang' and 'Penang' are the same city. Different spelling splits one group into two.", "'penang' dan 'Penang' ialah bandar yang sama. Ejaan berbeza memecahkan satu kumpulan kepada dua.", "“penang”和“Penang”是同一个城市。拼写不同会把一组拆成两组。") },
    { row: 9, column: "city", rowLevel: false, action: "fixFormat", fixed: "Kuala Lumpur", why: t("'KUALA LUMPUR' should match 'Kuala Lumpur' so GROUP BY treats them as one city.", "'KUALA LUMPUR' patut sepadan dengan 'Kuala Lumpur' supaya GROUP BY menganggapnya satu bandar.", "“KUALA LUMPUR”要统一成“Kuala Lumpur”，GROUP BY 才会当成同一个城市。") },
    { row: 12, column: "age", rowLevel: true, action: "dropRow", why: t("Nobody is 250 years old. When a row has an impossible value we can't trust the rest of it either, so drop it.", "Tiada orang berumur 250 tahun. Apabila satu baris ada nilai mustahil, kita tidak boleh percaya bakinya, jadi buang baris itu.", "没人能活到 250 岁。一行里有不可能的值，其余数据也不可信，所以删掉整行。") },
    { row: 19, column: "sales", rowLevel: true, action: "dropRow", why: t("Sales can't be negative. We don't know the real number, so guessing would be worse than dropping the row.", "Jualan tidak boleh negatif. Kita tidak tahu nombor sebenar, jadi meneka lebih teruk daripada membuang baris.", "销售额不可能是负数。我们不知道真实数字，乱猜比删掉这一行更糟。") },
    { row: 14, column: "sales", rowLevel: false, action: "fillMedian", fixed: 390, why: t("A blank sale can be filled with the median (390). The median isn't pulled up or down by extreme values like the 900 in row 12.", "Jualan kosong boleh diisi dengan median (390). Median tidak ditarik oleh nilai ekstrem seperti 900 dalam baris 12.", "空白的销售额可以用中位数（390）填充。中位数不会被第 12 行 900 这样的极端值拉高或拉低。") },
    { row: 17, column: "age", rowLevel: false, action: "fillMedian", fixed: 30, why: t("Fill the missing age with the median age (30) of the clean rows — a typical, safe value.", "Isi umur yang tiada dengan median umur (30) baris yang bersih — nilai biasa dan selamat.", "用干净数据的年龄中位数（30）填补缺失年龄——一个典型又安全的值。") },
  ],
};

// DATA PORT · Explorer · Level 3
export const missingNumbers: LabMission = {
  id: "missing-numbers",
  zone: "data",
  stage: 0,
  level: 3,
  emoji: "🕵️",
  title: t("The Missing Numbers Mystery", "Misteri Nombor Hilang", "消失的数字之谜"),
  story: t(
    "The school bake sale says Johor sold the most, but the treasurer thinks the spreadsheet is lying. Encik Ravi hands you the raw data: blanks, copies and some very strange numbers.",
    "Jualan kek sekolah kata Johor jual paling banyak, tetapi bendahari rasa hamparan itu menipu. Encik Ravi serahkan data mentah: kosong, salinan dan beberapa nombor yang sangat pelik.",
    "学校义卖说柔佛卖得最多，但财务觉得表格在说谎。Ravi 先生把原始数据交给你：有空白、有重复，还有一些很奇怪的数字。",
  ),
  objectives: [
    t("Find and fix all 8 problems in the data", "Cari dan baiki kesemua 8 masalah dalam data", "找出并修复数据中的全部 8 个问题"),
    t("Write SQL to compare every city's average sales", "Tulis SQL untuk membandingkan purata jualan setiap bandar", "写 SQL 比较每个城市的平均销售额"),
    t("Answer the case with evidence from your query", "Jawab kes dengan bukti daripada query anda", "用查询结果作为证据回答案件"),
  ],
  minutes: 15,
  learn: {
    points: [
      t("Dirty data gives confident but wrong answers. Clean first, analyse second.", "Data kotor memberi jawapan yakin tetapi salah. Bersihkan dahulu, analisis kemudian.", "脏数据会给出自信却错误的答案。先清洗，再分析。"),
      t("Common problems: duplicate rows, blanks, impossible values and the same thing spelled differently.", "Masalah biasa: baris pendua, kosong, nilai mustahil dan perkara sama dieja berbeza.", "常见问题：重复行、空白、不可能的值、同一事物不同写法。"),
      t("SQL answers questions: SELECT city, AVG(sales) FROM sales GROUP BY city gives one average per city.", "SQL menjawab soalan: SELECT city, AVG(sales) FROM sales GROUP BY city memberi satu purata setiap bandar.", "SQL 用来回答问题：SELECT city, AVG(sales) FROM sales GROUP BY city 会给出每个城市的平均值。"),
    ],
    example: { label: t("Why spelling matters", "Mengapa ejaan penting", "为什么拼写很重要"), body: "city      | sales\nPenang    | 420\npenang    | 400   ← counted as a different city!\nPENANG    | 480\n\nFix format → 3 rows of 'Penang' → AVG = 433.33", note: t("GROUP BY treats each spelling as a new group, so one city becomes three until you fix the format.", "GROUP BY menganggap setiap ejaan kumpulan baharu, jadi satu bandar menjadi tiga sehingga format dibetulkan.", "GROUP BY 把每种写法当成新组，不统一格式的话一个城市会变成三个。") },
  },
  prerequisites: ["data-detective"],
  difficulty: 2,
  xp: 130,
  points: 15,
  validator: "data-clean",
  steps: [
    {
      title: t("Clean the dataset", "Bersihkan set data", "清洗数据"),
      goal: t("Click suspicious cells and choose the right action. Fix all 8 problems.", "Klik sel yang mencurigakan dan pilih tindakan yang betul. Baiki kesemua 8 masalah.", "点击可疑单元格并选择正确操作。修复全部 8 个问题。"),
      game: { type: "clean", table },
      hints: [
        t("Look for 4 kinds of trouble: copied rows, blanks (—), impossible numbers and the same city spelled differently.", "Cari 4 jenis masalah: baris disalin, kosong (—), nombor mustahil dan bandar yang sama dieja berbeza.", "找 4 类问题：重复的行、空白（—）、不可能的数字、同一城市不同写法。"),
        t("Two rows are exact copies of earlier rows. Two numbers can't exist in real life (an age and a sale).", "Dua baris ialah salinan tepat baris sebelumnya. Dua nombor tidak mungkin wujud (umur dan jualan).", "有两行是前面行的完全复制。有两个数字现实中不可能存在（一个年龄、一个销售额）。"),
        t("Remove rows 7 and 15, drop rows 12 and 19, fix the city format in rows 5 and 9, fill the blanks in rows 14 and 17 with the median.", "Buang baris 7 dan 15, buang baris 12 dan 19, betulkan format bandar dalam baris 5 dan 9, isi kosong dalam baris 14 dan 17 dengan median.", "删除第 7、15 行（重复），删除第 12、19 行，修正第 5、9 行的城市格式，用中位数填补第 14、17 行的空白。"),
      ],
    },
    {
      title: t("Query the clean data", "Query data yang bersih", "查询干净的数据"),
      goal: t("Write a query that compares average sales for every city, then answer the case.", "Tulis query yang membandingkan purata jualan setiap bandar, kemudian jawab kes.", "写一个比较各城市平均销售额的查询，然后回答案件。"),
      game: {
        type: "sql",
        table,
        question: t("Which city had the highest average sales?", "Bandar mana mempunyai purata jualan tertinggi?", "哪个城市的平均销售额最高？"),
        groupColumn: "city",
        metric: "AVG(sales)",
        answer: "Penang",
        starter: "SELECT city, COUNT(*)\nFROM sales\nGROUP BY city",
      },
      hints: [
        t("You need one row per city, so keep GROUP BY city.", "Anda perlukan satu baris setiap bandar, jadi kekalkan GROUP BY city.", "每个城市一行，所以保留 GROUP BY city。"),
        t("Replace COUNT(*) with AVG(sales) to see each city's average.", "Gantikan COUNT(*) dengan AVG(sales) untuk melihat purata setiap bandar.", "把 COUNT(*) 换成 AVG(sales) 查看各城市平均值。"),
        t("SELECT city, AVG(sales) FROM sales GROUP BY city ORDER BY AVG(sales) DESC", "SELECT city, AVG(sales) FROM sales GROUP BY city ORDER BY AVG(sales) DESC", "SELECT city, AVG(sales) FROM sales GROUP BY city ORDER BY AVG(sales) DESC"),
      ],
    },
    {
      title: t("Chart and conclusion", "Carta dan kesimpulan", "图表与结论"),
      goal: t("Show the answer with the right chart and choose a conclusion the data really supports.", "Tunjukkan jawapan dengan carta yang betul dan pilih kesimpulan yang benar-benar disokong data.", "用合适的图表展示答案，并选择数据真正支持的结论。"),
      game: {
        type: "chart",
        table,
        question: t("How do the cities compare on average sales?", "Bagaimana bandar-bandar dibandingkan dari segi purata jualan?", "各城市的平均销售额相比如何？"),
        best: "bar",
        claims: [
          { text: t("Penang has the highest average sale (422.5), slightly above Johor (412.5). With only 3–5 sales per city, the gap is small.", "Pulau Pinang mempunyai purata jualan tertinggi (422.5), sedikit di atas Johor (412.5). Dengan hanya 3–5 jualan setiap bandar, jurangnya kecil.", "槟城平均销售额最高（422.5），略高于柔佛（412.5）。每个城市只有 3–5 笔销售，差距不大。"), correct: true, why: t("Right: it states what the data shows and admits the limitation (small sample).", "Betul: ia menyatakan apa yang ditunjukkan data dan mengakui hadnya (sampel kecil).", "正确：它说出数据显示的内容，也承认了局限（样本小）。") },
          { text: t("Penang sold the most items in total.", "Pulau Pinang menjual paling banyak item secara keseluruhan.", "槟城卖出的总数最多。"), correct: false, why: t("An average is not a total. A city with many small sales could have a bigger total.", "Purata bukan jumlah. Bandar dengan banyak jualan kecil mungkin mempunyai jumlah lebih besar.", "平均数不等于总数。销售笔数多但金额小的城市，总数可能更大。") },
          { text: t("Sales are rising across Malaysia over time.", "Jualan meningkat di seluruh Malaysia dari semasa ke semasa.", "全马来西亚的销售额正在随时间上升。"), correct: false, why: t("The data has no dates, so it can't show a trend over time.", "Data tiada tarikh, jadi ia tidak boleh menunjukkan trend mengikut masa.", "数据里没有日期，无法显示随时间的趋势。") },
        ],
      },
      hints: [
        t("One number per city, compared side by side — which chart does that?", "Satu nombor setiap bandar, dibandingkan sebelah-menyebelah — carta mana buat begitu?", "每个城市一个数字、并排比较——哪种图表适合？"),
        t("Check each claim: is it about averages, totals or time? Which one does this data contain?", "Semak setiap dakwaan: tentang purata, jumlah atau masa? Yang mana ada dalam data ini?", "检查每个结论：说的是平均数、总数还是时间？数据里有哪个？"),
        t("Bar chart + the claim that mentions the small sample.", "Carta bar + dakwaan yang menyebut sampel kecil.", "柱状图 + 提到样本小的那个结论。"),
      ],
    },
  ],
  quiz: [
    {
      prompt: t("Before cleaning, Johor looked like the winner. Why?", "Sebelum dibersihkan, Johor nampak seperti pemenang. Mengapa?", "清洗之前柔佛看起来是第一。为什么？"),
      options: [t("Duplicate rows counted Johor's big sales twice", "Baris pendua mengira jualan besar Johor dua kali", "重复的行把柔佛的大额销售算了两次"), t("Johor really sold the most", "Johor benar-benar jual paling banyak", "柔佛真的卖得最多"), t("SQL can't count Johor", "SQL tidak boleh mengira Johor", "SQL 数不了柔佛")],
      answer: 0,
      why: t("Rows 7 and 15 copied two high Johor sales. Dirty data gives confident but wrong answers.", "Baris 7 dan 15 menyalin dua jualan tinggi Johor. Data kotor memberi jawapan yakin tetapi salah.", "第 7、15 行复制了柔佛两笔高额销售。脏数据会给出自信却错误的答案。"),
    },
    {
      prompt: t("Ages: 20, 21, 22, 23, 99. Which value best fills a blank age?", "Umur: 20, 21, 22, 23, 99. Nilai mana paling sesuai mengisi umur yang kosong?", "年龄：20、21、22、23、99。用哪个值填补空白年龄最好？"),
      options: [t("The median: 22", "Median: 22", "中位数：22"), t("The mean: 37", "Min: 37", "平均数：37"), t("The maximum: 99", "Maksimum: 99", "最大值：99")],
      answer: 0,
      why: t("The single 99 drags the mean up to 37. The median (22) stays typical.", "Satu nilai 99 menarik min naik ke 37. Median (22) kekal biasa.", "一个 99 把平均数拉到 37。中位数（22）仍然有代表性。"),
    },
    {
      prompt: t("What does this query return?", "Apakah hasil query ini?", "这个查询返回什么？"),
      code: "SELECT COUNT(*) FROM sales\nWHERE city = 'Sabah';",
      options: [t("How many rows are from Sabah", "Bilangan baris dari Sabah", "来自沙巴的行数"), t("Total sales in Sabah", "Jumlah jualan di Sabah", "沙巴的总销售额"), t("The average age in Sabah", "Purata umur di Sabah", "沙巴的平均年龄")],
      answer: 0,
      why: t("COUNT(*) counts rows. Use SUM(sales) for the total and AVG(age) for the average age.", "COUNT(*) mengira baris. Guna SUM(sales) untuk jumlah dan AVG(age) untuk purata umur.", "COUNT(*) 数的是行数。总额用 SUM(sales)，平均年龄用 AVG(age)。"),
    },
  ],
};
