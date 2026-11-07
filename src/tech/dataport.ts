import type { Text } from "@/i18n/config";
import type { Mission } from "./types";

// 📊 DATA PORT — data literacy to data science. All shops, companies and numbers are made up.

const t = (en: string, ms: string, zh: string): Text => ({ en, ms, zh });

export const dataMissions: Mission[] = [
  // ─────────────── EXPLORER (school) ───────────────
  {
    id: "data-detective",
    district: "data",
    tier: 0,
    emoji: "🔎",
    ticket: "DP-101",
    title: t("Data Detective", "Detektif Data", "数据侦探"),
    brief: t(
      "Mak Cik Siti's pasar malam stall wants to go digital. Her notebook is full of numbers, names and dates — sort them so a computer can understand.",
      "Gerai pasar malam Mak Cik Siti mahu jadi digital. Bukunya penuh nombor, nama dan tarikh — asingkan supaya komputer boleh faham.",
      "Siti 阿姨的夜市摊位要数字化。她的笔记本写满数字、名字和日期——把它们分类，让电脑看得懂。",
    ),
    learn: {
      points: [
        t("Data comes in types. Numerical = you can do maths with it (price, quantity).", "Data ada jenis. Berangka = boleh dikira (harga, kuantiti).", "数据有类型。数值型 = 可以做计算（价格、数量）。"),
        t("Categorical = labels or groups (flavour, state, colour). A phone number is a label too — you never add phone numbers!", "Kategori = label atau kumpulan (perisa, negeri, warna). Nombor telefon juga label — anda tak tambah nombor telefon!", "类别型 = 标签或分组（口味、州属、颜色）。电话号码也是标签——没人会把电话号码相加！"),
        t("Date/time is its own type, so computers can sort by day and find trends.", "Tarikh/masa ialah jenis tersendiri, supaya komputer boleh susun mengikut hari dan cari trend.", "日期/时间是单独的类型，电脑才能按日期排序、找出趋势。"),
      ],
    },
    tasks: [
      {
        kind: "sort",
        prompt: t("What type of data is each item?", "Apakah jenis data setiap item?", "每一项是什么类型的数据？"),
        buckets: [
          { id: "num", label: t("Numerical", "Berangka", "数值型") },
          { id: "cat", label: t("Categorical", "Kategori", "类别型") },
          { id: "date", label: t("Date / time", "Tarikh / masa", "日期/时间") },
        ],
        items: [
          { text: "RM3.50", bucket: "num" },
          { text: t("Flavour: pandan", "Perisa: pandan", "口味：班兰"), bucket: "cat" },
          { text: "12/11/2026", bucket: "date" },
          { text: t("42 kuih sold", "42 kuih terjual", "卖出 42 块糕点"), bucket: "num" },
          { text: t("Phone: 012-345 6789", "Telefon: 012-345 6789", "电话：012-345 6789"), bucket: "cat", why: t("You never do maths with phone numbers — they're labels.", "Anda tak kira nombor telefon — ia label.", "电话号码不用来计算——它们是标签。") },
          { text: t("State: Penang", "Negeri: Pulau Pinang", "州属：槟城"), bucket: "cat" },
          { text: "7:45 pm", bucket: "date" },
        ],
      },
    ],
    boss: [
      { kind: "choice", prompt: t("Which of these makes sense to AVERAGE?", "Yang mana masuk akal untuk dicari PURATA?", "以下哪个适合求“平均数”？"), options: [t("Daily sales in RM", "Jualan harian dalam RM", "每日销售额（RM）"), t("Customer phone numbers", "Nombor telefon pelanggan", "顾客电话号码"), t("Kuih flavours", "Perisa kuih", "糕点口味")], answer: 0, why: t("Only numerical data can be averaged.", "Hanya data berangka boleh dipuratakan.", "只有数值型数据才能求平均。") },
      { kind: "choice", prompt: t("'Postcode 50450' should be stored as…", "'Poskod 50450' patut disimpan sebagai…", "“邮编 50450”应该存成…"), options: [t("A category / text label", "Kategori / label teks", "类别/文字标签"), t("A number to add up", "Nombor untuk ditambah", "要相加的数字")], answer: 0, why: t("Postcodes are codes, not quantities (and some start with 0).", "Poskod ialah kod, bukan kuantiti (ada yang bermula dengan 0).", "邮编是代码不是数量（有些还以 0 开头）。") },
    ],
  },
  {
    id: "chart-chooser",
    district: "data",
    tier: 0,
    emoji: "📈",
    ticket: "DP-102",
    title: t("Chart Chooser", "Pemilih Carta", "图表选择师"),
    brief: t(
      "The school's sports day results need a poster. Pick the right chart for each story — and catch the chart that's trying to trick people.",
      "Keputusan hari sukan sekolah perlu poster. Pilih carta yang betul untuk setiap cerita — dan tangkap carta yang cuba menipu.",
      "学校运动会成绩要做海报。为每个故事选对图表——并抓出想骗人的那张。",
    ),
    learn: {
      points: [
        t("Bar chart: compare groups (houses, states). Line chart: change over time (months, years).", "Carta bar: banding kumpulan (rumah sukan, negeri). Carta garis: perubahan mengikut masa (bulan, tahun).", "柱状图：比较不同组（运动队、州属）。折线图：随时间变化（月份、年份）。"),
        t("Pie chart: parts of ONE whole that add to 100%. Scatter plot: is there a relationship between two numbers?", "Carta pai: bahagian daripada SATU keseluruhan berjumlah 100%. Plot serakan: ada hubungan antara dua nombor?", "饼图：“一个”整体的各部分，加起来 100%。散点图：两个数字之间有没有关系？"),
        t("Trick to watch: a y-axis that doesn't start at 0 can make a tiny change look huge.", "Helah perlu diawasi: paksi-y yang tidak bermula dari 0 boleh menjadikan perubahan kecil nampak besar.", "要提防的花招：y 轴不从 0 开始，会让微小变化看起来很大。"),
      ],
    },
    tasks: [
      {
        kind: "sort",
        prompt: t("Which chart fits each story best?", "Carta mana paling sesuai untuk setiap cerita?", "每个故事最适合哪种图表？"),
        buckets: [
          { id: "bar", label: t("Bar", "Bar", "柱状图") },
          { id: "line", label: t("Line", "Garis", "折线图") },
          { id: "pie", label: t("Pie", "Pai", "饼图") },
          { id: "scatter", label: t("Scatter", "Serakan", "散点图") },
        ],
        items: [
          { text: t("Medals won by each sports house", "Pingat dimenangi setiap rumah sukan", "各运动队赢得的奖牌数"), bucket: "bar" },
          { text: t("Your 100 m time every month this year", "Masa 100 m anda setiap bulan tahun ini", "今年每个月你的 100 米成绩"), bucket: "line" },
          { text: t("How the RM1,000 club budget is split", "Cara bajet kelab RM1,000 dibahagikan", "社团 RM1,000 预算怎么分配"), bucket: "pie" },
          { text: t("Hours of training vs. race time for 30 runners", "Jam latihan vs. masa larian bagi 30 pelari", "30 名跑者的训练时数与比赛成绩"), bucket: "scatter" },
          { text: t("Malaysia's population from 2000 to 2025", "Populasi Malaysia dari 2000 hingga 2025", "2000 至 2025 年马来西亚人口"), bucket: "line" },
        ],
      },
    ],
    boss: [
      { kind: "choice", prompt: t("A bar chart shows Brand A at 52% and Brand B at 48%, but the y-axis starts at 45%. A's bar looks twice as tall. The chart is…", "Carta bar tunjuk Jenama A 52% dan B 48%, tetapi paksi-y bermula pada 45%. Bar A nampak dua kali ganda. Carta ini…", "柱状图显示 A 品牌 52%、B 品牌 48%，但 y 轴从 45% 开始，A 的柱子看起来是两倍高。这张图…"), options: [t("Fair", "Adil", "公平"), t("Misleading — the real gap is only 4 points", "Mengelirukan — beza sebenar hanya 4 mata", "误导——实际只差 4 个百分点")], answer: 1, why: t("Cutting the axis exaggerates small differences.", "Memotong paksi membesar-besarkan perbezaan kecil.", "截断坐标轴会夸大小差异。") },
      { kind: "choice", prompt: t("Pie chart slices: 40%, 35%, 30%. What's wrong?", "Hirisan carta pai: 40%, 35%, 30%. Apa yang salah?", "饼图各块：40%、35%、30%。哪里不对？"), options: [t("They add up to 105%, not 100%", "Jumlahnya 105%, bukan 100%", "加起来是 105%，不是 100%"), t("Nothing", "Tiada apa-apa", "没问题")], answer: 0, why: t("Pie charts must show parts of one whole = 100%.", "Carta pai mesti tunjuk bahagian satu keseluruhan = 100%.", "饼图必须是一个整体的各部分 = 100%。") },
    ],
  },
  {
    id: "average-hunter",
    district: "data",
    tier: 0,
    emoji: "🧮",
    ticket: "DP-103",
    title: t("Average Hunter", "Pemburu Purata", "平均数猎人"),
    brief: t(
      "Five friends share their monthly pocket money, but one is a 'rich kid'. Find which average tells the honest story.",
      "Lima kawan berkongsi duit poket bulanan, tetapi seorang 'anak orang kaya'. Cari purata mana yang menceritakan kisah sebenar.",
      "五个朋友分享每月零用钱，但其中一个是“富二代”。找出哪种平均数说的是真话。",
    ),
    learn: {
      points: [
        t("Mean = add everything ÷ how many. Median = the middle value when sorted. Mode = the most common value.", "Min = tambah semua ÷ bilangan. Median = nilai tengah selepas disusun. Mod = nilai paling kerap.", "平均数 = 全部相加 ÷ 个数。中位数 = 排序后中间的数。众数 = 出现最多的数。"),
        t("One extreme value (an outlier) pulls the mean a lot but barely moves the median.", "Satu nilai ekstrem (outlier) menarik min dengan banyak tetapi hampir tidak mengubah median.", "一个极端值（离群值）会大幅拉动平均数，却几乎不影响中位数。"),
        t("That's why news reports use 'median household income' — the mean can be misleading.", "Sebab itu laporan berita guna 'pendapatan isi rumah penengah' — min boleh mengelirukan.", "所以新闻常用“家庭收入中位数”——平均数可能误导人。"),
      ],
      example: { label: t("Pocket money (RM)", "Duit poket (RM)", "零用钱（RM）"), body: "50, 60, 60, 70, 1000\nmean   = 1240 ÷ 5 = 248\nmedian = 60\nmode   = 60" },
    },
    tasks: [
      { kind: "input", prompt: t("Kuih sold this week: 20, 25, 30, 25, 50. What is the mean?", "Kuih terjual minggu ini: 20, 25, 30, 25, 50. Berapakah min?", "本周卖出的糕点：20、25、30、25、50。平均数是多少？"), answer: "30", why: t("(20 + 25 + 30 + 25 + 50) ÷ 5 = 150 ÷ 5 = 30", "(20 + 25 + 30 + 25 + 50) ÷ 5 = 150 ÷ 5 = 30", "(20 + 25 + 30 + 25 + 50) ÷ 5 = 150 ÷ 5 = 30") },
      { kind: "input", prompt: t("Same data: 20, 25, 30, 25, 50. What is the median?", "Data sama: 20, 25, 30, 25, 50. Berapakah median?", "同一组数据：20、25、30、25、50。中位数是多少？"), answer: "25", why: t("Sorted: 20, 25, 25, 30, 50 → middle is 25.", "Disusun: 20, 25, 25, 30, 50 → tengah ialah 25.", "排序：20、25、25、30、50 → 中间是 25。") },
    ],
    boss: [
      { kind: "choice", prompt: t("House prices in a street: RM300k, 320k, 310k, 330k, RM5 million. Which number best describes a 'typical' house?", "Harga rumah di satu jalan: RM300k, 320k, 310k, 330k, RM5 juta. Nombor mana paling menggambarkan rumah 'biasa'?", "一条街的房价：RM30 万、32 万、31 万、33 万、RM500 万。哪个数最能代表“一般”的房子？"), options: [t("Median (RM320k)", "Median (RM320k)", "中位数（RM32 万）"), t("Mean (RM1.25 million)", "Min (RM1.25 juta)", "平均数（RM125 万）")], answer: 0, why: t("The mansion is an outlier that drags the mean far up.", "Rumah agam itu outlier yang menarik min jauh ke atas.", "那栋豪宅是离群值，把平均数大幅拉高。") },
      { kind: "input", prompt: t("Exam marks: 70, 80, 80, 90, 60. What is the mode?", "Markah peperiksaan: 70, 80, 80, 90, 60. Apakah mod?", "考试分数：70、80、80、90、60。众数是多少？"), answer: "80", why: t("80 appears twice — more than any other mark.", "80 muncul dua kali — lebih daripada markah lain.", "80 出现两次，比其他分数都多。") },
    ],
  },

  // ─────────────── BUILDER (college) ───────────────
  {
    id: "data-cleaning",
    district: "data",
    tier: 1,
    emoji: "🧽",
    ticket: "DP-201",
    title: t("Data Cleaning Crew", "Kru Pembersihan Data", "数据清洁队"),
    brief: t(
      "The student council exported the event sign-up sheet. Before any analysis, find the dirty rows — analysts say 80% of the job is cleaning.",
      "Majlis pelajar mengeksport senarai pendaftaran acara. Sebelum analisis, cari baris kotor — penganalisis kata 80% kerja ialah membersih.",
      "学生会导出了活动报名表。分析前先找出脏数据——分析师说 80% 的工作都是清洗数据。",
    ),
    learn: {
      points: [
        t("Dirty data types: duplicates, missing values, typos/inconsistent spelling, impossible values, wrong formats.", "Jenis data kotor: pendua, nilai hilang, salah ejaan/tidak konsisten, nilai mustahil, format salah.", "脏数据类型：重复、缺失值、错字/拼写不一、不可能的值、格式错误。"),
        t("Garbage in, garbage out: one bad row can break a chart or an AI model.", "Sampah masuk, sampah keluar: satu baris buruk boleh merosakkan carta atau model AI.", "垃圾进，垃圾出：一行坏数据就可能毁掉图表或 AI 模型。"),
      ],
    },
    tasks: [
      {
        kind: "spot",
        view: "table",
        header: "event_signups.csv",
        prompt: t("Tap the 5 dirty cells.", "Tekan 5 sel yang kotor.", "点出 5 个有问题的单元格。"),
        lines: [
          [{ text: "id" }, { text: "name" }, { text: "age" }, { text: "state" }, { text: "email" }],
          [{ text: "1" }, { text: "Aina" }, { text: "19" }, { text: "Selangor" }, { text: "aina@uni.edu.my" }],
          [{ text: "2" }, { text: "Wei Jie" }, { text: "230", flag: t("Impossible age — probably a typo for 23 or 20.", "Umur mustahil — mungkin salah taip untuk 23 atau 20.", "不可能的年龄——可能是 23 或 20 打错了。") }, { text: "Johor" }, { text: "weijie@uni.edu.my" }],
          [{ text: "3" }, { text: "Kavitha" }, { text: "21" }, { text: "Selangr", flag: t("Misspelled state — would count as a different group.", "Negeri salah eja — akan dikira kumpulan berbeza.", "州名拼错——会被当成另一个组。") }, { text: "kavitha@uni.edu.my" }],
          [{ text: "4" }, { text: "Aina" }, { text: "19" }, { text: "Selangor" }, { text: "aina@uni.edu.my", flag: t("Duplicate of row 1 — Aina signed up twice.", "Pendua baris 1 — Aina mendaftar dua kali.", "和第 1 行重复——Aina 报名了两次。") }],
          [{ text: "5" }, { text: "Daniel" }, { text: "", flag: t("Missing value — age is empty.", "Nilai hilang — umur kosong.", "缺失值——年龄是空的。") }, { text: "Sabah" }, { text: "daniel@uni.edu.my" }],
          [{ text: "6" }, { text: "Farah" }, { text: "20" }, { text: "Kedah" }, { text: "farah(at)uni.edu.my", flag: t("Wrong format — not a valid email.", "Format salah — bukan e-mel sah.", "格式错误——不是有效的邮箱。") }],
        ],
      },
    ],
    boss: [
      { kind: "choice", prompt: t("A survey's 'age' column is empty for 2 of 500 people. Best quick fix?", "Lajur 'umur' tinjauan kosong bagi 2 daripada 500 orang. Penyelesaian pantas terbaik?", "问卷“年龄”栏 500 人中有 2 人空着。最好的快速处理？"), options: [t("Delete the whole survey", "Padam seluruh tinjauan", "删掉整份问卷"), t("Drop or flag those 2 rows (or fill with the median) and note it", "Buang atau tandakan 2 baris itu (atau isi dengan median) dan catat", "删除或标记这 2 行（或用中位数填补）并记录"), t("Type random ages", "Taip umur rawak", "随便填年龄")], answer: 1, why: t("Small gaps can be dropped or filled carefully — but always document what you did.", "Jurang kecil boleh dibuang atau diisi dengan teliti — tetapi sentiasa catat apa yang dibuat.", "少量缺失可以删除或谨慎填补——但一定要记录你的处理。") },
      { kind: "input", prompt: t("After removing the duplicate row, how many unique people signed up in the table?", "Selepas buang baris pendua, berapa orang unik mendaftar dalam jadual?", "删掉重复行后，表里有多少个不同的人报名？"), answer: "5", why: t("6 rows − 1 duplicate (Aina) = 5 people.", "6 baris − 1 pendua (Aina) = 5 orang.", "6 行 − 1 行重复（Aina）= 5 人。") },
    ],
  },
  {
    id: "spreadsheet-pro",
    district: "data",
    tier: 1,
    emoji: "📗",
    ticket: "DP-202",
    title: t("Spreadsheet Pro", "Pakar Hamparan", "电子表格高手"),
    brief: t(
      "Your part-time job at a bubble tea shop: the boss wants weekly totals by Friday. Build the formulas once and let the sheet do the work.",
      "Kerja sambilan di kedai bubble tea: bos mahu jumlah mingguan sebelum Jumaat. Bina formula sekali dan biar hamparan buat kerja.",
      "你在奶茶店打工：老板要周五前看到每周总数。写一次公式，让表格自动算。",
    ),
    learn: {
      points: [
        t("=SUM(B2:B8) adds a range. =AVERAGE(B2:B8) finds the mean. =MAX / =MIN find the biggest and smallest.", "=SUM(B2:B8) menambah julat. =AVERAGE(B2:B8) mencari min. =MAX / =MIN mencari terbesar dan terkecil.", "=SUM(B2:B8) 对区域求和。=AVERAGE(B2:B8) 求平均。=MAX / =MIN 找最大和最小。"),
        t("=COUNTIF(C2:C8, \"Brown Sugar\") counts cells that match a condition.", "=COUNTIF(C2:C8, \"Brown Sugar\") mengira sel yang menepati syarat.", "=COUNTIF(C2:C8, \"Brown Sugar\") 统计符合条件的单元格。"),
        t("Every office job uses spreadsheets — formulas turn hours of work into seconds.", "Setiap kerja pejabat guna hamparan — formula menukar kerja berjam-jam kepada saat.", "每份办公室工作都用电子表格——公式把几小时的工作变成几秒。"),
      ],
      example: { label: t("Sales sheet", "Helaian jualan", "销售表"), body: "     A        B (cups)   C (bestseller)\n2   Mon       40         Brown Sugar\n3   Tue       35         Matcha\n4   Wed       50         Brown Sugar\n5   Thu       45         Taro\n6   Fri       80         Brown Sugar" },
    },
    tasks: [
      {
        kind: "fill",
        prompt: t("Complete the formulas for the sheet above.", "Lengkapkan formula untuk helaian di atas.", "为上面的表格补全公式。"),
        lines: [
          ["Total cups:      =", { options: ["SUM", "AVERAGE", "COUNT"], answer: "SUM" }, "(B2:B6)"],
          ["Average per day: =", { options: ["AVERAGE", "MAX", "SUM"], answer: "AVERAGE" }, "(B2:B6)"],
          ["Best day cups:   =", { options: ["MAX", "MIN", "MODE"], answer: "MAX" }, "(B2:B6)"],
          ["Brown Sugar days:=COUNTIF(", { options: ["C2:C6", "B2:B6", "A2:A6"], answer: "C2:C6" }, ", \"Brown Sugar\")"],
        ],
        why: t("SUM totals, AVERAGE finds the mean, MAX finds the best day, COUNTIF counts matching labels in column C.", "SUM menjumlah, AVERAGE mencari min, MAX mencari hari terbaik, COUNTIF mengira label sepadan dalam lajur C.", "SUM 求总和、AVERAGE 求平均、MAX 找最高、COUNTIF 统计 C 列里符合的标签。"),
      },
    ],
    boss: [
      { kind: "input", prompt: t("Using the sheet: what does =SUM(B2:B6) return?", "Guna helaian: apakah hasil =SUM(B2:B6)?", "根据表格：=SUM(B2:B6) 的结果是？"), answer: "250", why: t("40 + 35 + 50 + 45 + 80 = 250", "40 + 35 + 50 + 45 + 80 = 250", "40 + 35 + 50 + 45 + 80 = 250") },
      { kind: "input", prompt: t("And =COUNTIF(C2:C6, \"Brown Sugar\")?", "Dan =COUNTIF(C2:C6, \"Brown Sugar\")?", "那 =COUNTIF(C2:C6, \"Brown Sugar\") 呢？"), answer: "3", why: t("Mon, Wed and Fri.", "Isnin, Rabu dan Jumaat.", "周一、周三和周五。") },
      { kind: "input", prompt: t("And =AVERAGE(B2:B6)?", "Dan =AVERAGE(B2:B6)?", "那 =AVERAGE(B2:B6) 呢？"), answer: "50", why: t("250 ÷ 5 = 50 cups per day.", "250 ÷ 5 = 50 cawan sehari.", "250 ÷ 5 = 每天 50 杯。") },
    ],
  },
  {
    id: "correlation-check",
    district: "data",
    tier: 1,
    emoji: "🔀",
    ticket: "DP-203",
    title: t("Correlation ≠ Causation", "Korelasi ≠ Penyebab", "相关 ≠ 因果"),
    brief: t(
      "Viral posts claim things like 'students who drink coffee get better grades'. As the campus newspaper's data checker, decide what the data really proves.",
      "Hantaran tular mendakwa 'pelajar yang minum kopi dapat gred lebih baik'. Sebagai penyemak data akhbar kampus, tentukan apa yang data benar-benar buktikan.",
      "网上流传“喝咖啡的学生成绩更好”这类说法。作为校报的数据核查员，判断数据到底证明了什么。",
    ),
    learn: {
      points: [
        t("Correlation: two things move together. Causation: one thing actually makes the other happen.", "Korelasi: dua perkara bergerak bersama. Penyebab: satu perkara benar-benar menyebabkan yang lain.", "相关：两件事一起变化。因果：一件事真正导致另一件事。"),
        t("Often a hidden third factor (a confounder) drives both: ice cream sales and drownings both rise in hot weather.", "Selalunya faktor ketiga tersembunyi (pengeliru) mendorong kedua-duanya: jualan aiskrim dan kes lemas naik ketika cuaca panas.", "常常有隐藏的第三个因素（混杂因素）同时影响两者：天气热时冰淇淋销量和溺水事件都上升。"),
        t("Only a controlled experiment (like an A/B test) can really show cause.", "Hanya eksperimen terkawal (seperti ujian A/B) boleh benar-benar menunjukkan sebab.", "只有对照实验（例如 A/B 测试）才能真正证明因果。"),
      ],
    },
    tasks: [
      {
        kind: "sort",
        prompt: t("Does the evidence show cause, or only correlation?", "Adakah bukti menunjukkan penyebab, atau hanya korelasi?", "这些证据显示的是因果，还是只有相关？"),
        buckets: [
          { id: "cor", label: t("Only correlation", "Hanya korelasi", "只有相关") },
          { id: "cause", label: t("Shows causation", "Tunjuk penyebab", "显示因果") },
        ],
        items: [
          { text: t("Cities with more hospitals have more sick people.", "Bandar dengan lebih banyak hospital ada lebih ramai orang sakit.", "医院越多的城市病人越多。"), bucket: "cor", why: t("Bigger cities have both more people and more hospitals.", "Bandar besar ada lebih ramai orang dan lebih banyak hospital.", "大城市人多，医院也多。") },
          { text: t("Randomly chosen students given extra tutoring scored higher than a matched group without it.", "Pelajar dipilih rawak yang diberi tuisyen tambahan skor lebih tinggi daripada kumpulan setara tanpanya.", "随机选出的学生接受额外辅导后，成绩高于没有辅导的对照组。"), bucket: "cause", why: t("Random assignment + a control group = an experiment.", "Pembahagian rawak + kumpulan kawalan = eksperimen.", "随机分组 + 对照组 = 实验。") },
          { text: t("People who own more books earn more money.", "Orang yang memiliki lebih banyak buku mendapat lebih banyak wang.", "藏书多的人收入更高。"), bucket: "cor", why: t("Education or family background may drive both.", "Pendidikan atau latar belakang keluarga mungkin mendorong kedua-duanya.", "教育或家庭背景可能同时影响两者。") },
          { text: t("An app showed version B's button to a random half of users; B got 20% more sign-ups.", "Aplikasi tunjuk butang versi B kepada separuh pengguna rawak; B dapat 20% lebih pendaftaran.", "某 App 把 B 版按钮随机展示给一半用户，B 的注册量多了 20%。"), bucket: "cause", why: t("A proper A/B test isolates the button as the cause.", "Ujian A/B yang betul mengasingkan butang sebagai penyebab.", "规范的 A/B 测试能确认按钮就是原因。") },
          { text: t("Students who drink coffee get better grades.", "Pelajar yang minum kopi dapat gred lebih baik.", "喝咖啡的学生成绩更好。"), bucket: "cor", why: t("Maybe hard-working students study late and drink coffee.", "Mungkin pelajar rajin belajar lewat malam dan minum kopi.", "可能是用功的学生熬夜读书，顺便喝咖啡。") },
        ],
      },
    ],
    boss: [
      { kind: "choice", prompt: t("Ice cream sales and drowning cases rise together. The best explanation is…", "Jualan aiskrim dan kes lemas naik bersama. Penjelasan terbaik ialah…", "冰淇淋销量和溺水事件一起上升。最好的解释是…"), options: [t("Ice cream causes drowning", "Aiskrim menyebabkan lemas", "冰淇淋导致溺水"), t("Hot weather increases both", "Cuaca panas meningkatkan kedua-duanya", "天气热让两者都增加"), t("Drowning makes people buy ice cream", "Lemas menyebabkan orang beli aiskrim", "溺水让人买冰淇淋")], answer: 1, why: t("Temperature is the confounder.", "Suhu ialah pengeliru.", "气温是混杂因素。") },
      { kind: "choice", prompt: t("To prove a new study app improves grades, you should…", "Untuk buktikan aplikasi belajar baharu meningkatkan gred, anda patut…", "要证明新的学习 App 能提高成绩，你应该…"), options: [t("Ask users if they like it", "Tanya pengguna sama ada mereka suka", "问用户喜不喜欢"), t("Randomly give it to half the students and compare with the other half", "Beri secara rawak kepada separuh pelajar dan banding dengan separuh lagi", "随机给一半学生使用，再和另一半比较"), t("Count downloads", "Kira muat turun", "统计下载量")], answer: 1, why: t("A randomised controlled trial is the gold standard.", "Ujian terkawal rawak ialah piawaian emas.", "随机对照试验是黄金标准。") },
    ],
  },

  // ─────────────── PRO (university & work) ───────────────
  {
    id: "sql-analyst",
    district: "data",
    tier: 2,
    emoji: "🗄️",
    ticket: "DP-301",
    title: t("SQL Analyst", "Penganalisis SQL", "SQL 分析师"),
    brief: t(
      "First week as a data analyst at 'KedaiKu' (a made-up e-commerce company). The manager asks: 'Which state brought in the most revenue in November?' Write the query.",
      "Minggu pertama sebagai penganalisis data di 'KedaiKu' (syarikat e-dagang rekaan). Pengurus tanya: 'Negeri mana bawa hasil tertinggi pada November?' Tulis query.",
      "在“KedaiKu”（虚构电商）当数据分析师的第一周。经理问：“11 月哪个州收入最高？”写出查询语句。",
    ),
    learn: {
      points: [
        t("SQL asks a database questions. SELECT picks columns, FROM picks the table, WHERE filters rows.", "SQL bertanya soalan kepada pangkalan data. SELECT pilih lajur, FROM pilih jadual, WHERE menapis baris.", "SQL 用来向数据库提问。SELECT 选列，FROM 选表，WHERE 过滤行。"),
        t("GROUP BY makes one row per group; SUM/COUNT/AVG summarise each group; ORDER BY … DESC sorts biggest first.", "GROUP BY menghasilkan satu baris setiap kumpulan; SUM/COUNT/AVG meringkaskan; ORDER BY … DESC susun terbesar dahulu.", "GROUP BY 每组一行；SUM/COUNT/AVG 汇总每组；ORDER BY … DESC 从大到小排序。"),
        t("SQL is one of the most requested skills in data, finance and tech job ads.", "SQL antara kemahiran paling diminta dalam iklan kerja data, kewangan dan teknologi.", "SQL 是数据、金融和科技岗位招聘中最常要求的技能之一。"),
      ],
      example: { label: t("Table: orders", "Jadual: orders", "表：orders"), body: "id | state    | amount | month\n1  | Selangor | 120    | Nov\n2  | Johor    | 80     | Nov\n3  | Selangor | 60     | Nov\n4  | Penang   | 150    | Nov\n5  | Johor    | 90     | Oct" },
    },
    tasks: [
      {
        kind: "fill",
        prompt: t("Build the query: total November revenue per state, highest first.", "Bina query: jumlah hasil November bagi setiap negeri, tertinggi dahulu.", "写出查询：每个州 11 月的总收入，从高到低。"),
        lines: [
          ["SELECT state, ", { options: ["SUM(amount)", "COUNT(state)", "amount"], answer: "SUM(amount)" }, " AS revenue"],
          ["FROM ", { options: ["orders", "state", "revenue"], answer: "orders" }],
          [{ options: ["WHERE", "ORDER BY", "GROUP BY"], answer: "WHERE" }, " month = 'Nov'"],
          [{ options: ["GROUP BY", "WHERE", "SELECT"], answer: "GROUP BY" }, " state"],
          ["ORDER BY revenue ", { options: ["DESC", "ASC"], answer: "DESC" }, ";"],
        ],
        why: t("Filter November with WHERE, group by state, sum the amounts and sort descending.", "Tapis November dengan WHERE, kumpulkan ikut negeri, jumlahkan amaun dan susun menurun.", "用 WHERE 筛选 11 月，按州分组，求和后降序排列。"),
      },
    ],
    boss: [
      { kind: "input", prompt: t("Using the example table: Selangor's November revenue (RM)?", "Guna jadual contoh: hasil November Selangor (RM)?", "根据示例表：雪兰莪 11 月收入（RM）？"), answer: "180", why: t("120 + 60 = 180.", "120 + 60 = 180.", "120 + 60 = 180。") },
      { kind: "choice", prompt: t("Which state is the first row of your query's result?", "Negeri mana baris pertama hasil query anda?", "你的查询结果第一行是哪个州？"), options: ["Selangor (180)", "Penang (150)", "Johor (170)"], answer: 0, why: t("Selangor 180 > Penang 150 > Johor 80 (Johor's 90 was October, filtered out).", "Selangor 180 > Pulau Pinang 150 > Johor 80 (90 Johor ialah Oktober, ditapis).", "雪兰莪 180 > 槟城 150 > 柔佛 80（柔佛的 90 是 10 月，被过滤掉）。") },
      { kind: "choice", prompt: t("What does WHERE do that GROUP BY doesn't?", "Apa yang WHERE buat tetapi GROUP BY tidak?", "WHERE 能做而 GROUP BY 不能做的是？"), options: [t("Filters rows before grouping", "Menapis baris sebelum dikumpulkan", "在分组前过滤行"), t("Sorts the result", "Menyusun hasil", "排序结果"), t("Deletes the table", "Memadam jadual", "删除表")], answer: 0, why: t("WHERE removes rows first; GROUP BY then combines what's left.", "WHERE buang baris dahulu; GROUP BY kemudian menggabungkan yang tinggal.", "WHERE 先删掉行，GROUP BY 再把剩下的合并。") },
    ],
  },
  {
    id: "ab-test-decision",
    district: "data",
    tier: 2,
    emoji: "🧪",
    ticket: "DP-302",
    title: t("A/B Test: Make the Business Call", "Ujian A/B: Buat Keputusan Perniagaan", "A/B 测试：做出商业决策"),
    brief: t(
      "'Teh Tarik Go' (a made-up app) tested two checkout buttons. The CEO wants your recommendation in the 10am meeting: launch B or not?",
      "'Teh Tarik Go' (aplikasi rekaan) menguji dua butang bayaran. CEO mahu cadangan anda dalam mesyuarat 10 pagi: lancar B atau tidak?",
      "“Teh Tarik Go”（虚构 App）测试了两个结账按钮。CEO 要你在早上 10 点的会议上给建议：要不要上线 B？",
    ),
    learn: {
      points: [
        t("Conversion rate = buyers ÷ visitors × 100.", "Kadar penukaran = pembeli ÷ pelawat × 100.", "转化率 = 购买人数 ÷ 访问人数 × 100。"),
        t("Compare rates, not raw counts — the groups may be different sizes.", "Banding kadar, bukan kiraan mentah — saiz kumpulan mungkin berbeza.", "比较的是比率而不是原始数量——两组人数可能不同。"),
        t("Tiny samples can fool you; real teams check statistical significance and run the test long enough.", "Sampel kecil boleh menipu; pasukan sebenar menyemak signifikan statistik dan menjalankan ujian cukup lama.", "样本太小会骗人；真正的团队会检查统计显著性，并让测试跑够时间。"),
      ],
      example: { label: t("Results", "Keputusan", "结果"), body: "Version A: 4,000 visitors → 200 buyers\nVersion B: 3,000 visitors → 210 buyers" },
    },
    tasks: [
      { kind: "input", prompt: t("Conversion rate of A (in %)?", "Kadar penukaran A (dalam %)?", "A 的转化率（%）？"), answer: "5", unit: "%", why: t("200 ÷ 4,000 × 100 = 5%", "200 ÷ 4,000 × 100 = 5%", "200 ÷ 4,000 × 100 = 5%") },
      { kind: "input", prompt: t("Conversion rate of B (in %)?", "Kadar penukaran B (dalam %)?", "B 的转化率（%）？"), answer: "7", unit: "%", why: t("210 ÷ 3,000 × 100 = 7%", "210 ÷ 3,000 × 100 = 7%", "210 ÷ 3,000 × 100 = 7%") },
    ],
    boss: [
      { kind: "choice", prompt: t("Your recommendation to the CEO?", "Cadangan anda kepada CEO?", "你给 CEO 的建议？"), options: [t("Launch B — 7% vs 5% conversion on large samples", "Lancar B — penukaran 7% vs 5% pada sampel besar", "上线 B——在大样本上转化率 7% 对 5%"), t("Keep A — 200 vs 210 buyers is almost the same", "Kekalkan A — 200 vs 210 pembeli hampir sama", "保留 A——200 对 210 个买家差不多"), t("Pick randomly", "Pilih secara rawak", "随便选")], answer: 0, why: t("B converts 40% better relative to A, with thousands of visitors per group.", "B menukar 40% lebih baik berbanding A, dengan ribuan pelawat setiap kumpulan.", "B 的转化率相对 A 高 40%，且每组都有几千名访客。") },
      { kind: "choice", prompt: t("Another test: A 2/10 buyers, B 3/10 buyers. Should you launch B?", "Ujian lain: A 2/10 pembeli, B 3/10 pembeli. Patutkah lancar B?", "另一个测试：A 10 人中 2 人买，B 10 人中 3 人买。要上线 B 吗？"), options: [t("Yes, B is 50% better", "Ya, B 50% lebih baik", "要，B 好了 50%"), t("Not yet — the sample is far too small to trust", "Belum — sampel terlalu kecil untuk dipercayai", "还不行——样本太小，不可信")], answer: 1, why: t("One extra buyer could be pure luck. Collect more data.", "Seorang pembeli tambahan mungkin nasib semata-mata. Kumpul lebih data.", "多一个买家可能只是运气，需要更多数据。") },
      { kind: "input", prompt: t("Relative improvement of B over A in the first test (in %)? (7 vs 5)", "Peningkatan relatif B berbanding A dalam ujian pertama (dalam %)? (7 vs 5)", "第一个测试中 B 相对 A 提升了多少（%）？（7 对 5）"), answer: "40", why: t("(7 − 5) ÷ 5 × 100 = 40%", "(7 − 5) ÷ 5 × 100 = 40%", "(7 − 5) ÷ 5 × 100 = 40%") },
    ],
  },
  {
    id: "ml-pipeline",
    district: "data",
    tier: 2,
    emoji: "🤖",
    ticket: "DP-303",
    title: t("Machine Learning Pipeline", "Saluran Pembelajaran Mesin", "机器学习流程"),
    brief: t(
      "A bank (made-up) wants a model that flags scam transactions. Plan the pipeline, then judge whether the model is really good — or just looks good.",
      "Sebuah bank (rekaan) mahu model yang menanda transaksi scam. Rancang saluran, kemudian nilai sama ada model benar-benar bagus — atau hanya nampak bagus.",
      "一家（虚构的）银行想要一个能标记诈骗交易的模型。规划流程，再判断模型是真的好，还是只是看起来好。",
    ),
    learn: {
      points: [
        t("The pipeline: define the problem → collect data → clean → split into train/test → train → evaluate → deploy & monitor.", "Saluran: takrif masalah → kumpul data → bersihkan → bahagi latih/uji → latih → nilai → lancar & pantau.", "流程：定义问题 → 收集数据 → 清洗 → 划分训练/测试集 → 训练 → 评估 → 部署与监控。"),
        t("Overfitting: 99% on training data but 60% on new data = the model memorised instead of learning.", "Overfitting: 99% pada data latihan tetapi 60% pada data baharu = model menghafal, bukan belajar.", "过拟合：训练数据 99%、新数据 60% = 模型在死记硬背，而不是在学习。"),
        t("With rare events (1 scam in 1,000), accuracy lies: a model that always says 'not scam' is 99.9% accurate and useless. Use precision and recall.", "Untuk peristiwa jarang (1 scam dalam 1,000), ketepatan menipu: model yang sentiasa kata 'bukan scam' 99.9% tepat tetapi tidak berguna. Guna precision dan recall.", "罕见事件（1000 笔中 1 笔诈骗）时准确率会骗人：一个永远说“不是诈骗”的模型准确率 99.9% 却毫无用处。要看精确率和召回率。"),
      ],
    },
    tasks: [
      {
        kind: "order",
        prompt: t("Put the ML pipeline in order.", "Susun saluran ML mengikut turutan.", "把机器学习流程排好顺序。"),
        steps: [
          t("Define the problem: flag likely scam transactions", "Takrif masalah: tanda transaksi yang mungkin scam", "定义问题：标记可能的诈骗交易"),
          t("Collect past transactions with labels (scam / not scam)", "Kumpul transaksi lepas berlabel (scam / bukan scam)", "收集带标签的历史交易（诈骗/非诈骗）"),
          t("Clean the data and remove personal identifiers", "Bersihkan data dan buang pengenal peribadi", "清洗数据并去除个人身份信息"),
          t("Split into training and test sets", "Bahagi kepada set latihan dan ujian", "划分训练集和测试集"),
          t("Train the model on the training set", "Latih model pada set latihan", "用训练集训练模型"),
          t("Evaluate on the unseen test set", "Nilai pada set ujian yang belum dilihat", "在没见过的测试集上评估"),
          t("Deploy and keep monitoring for new scam patterns", "Lancar dan terus pantau corak scam baharu", "部署并持续监控新的诈骗模式"),
        ],
        why: t("You must split BEFORE training, and test on data the model has never seen.", "Anda mesti bahagi SEBELUM latihan, dan uji pada data yang model tak pernah lihat.", "必须在训练“之前”划分数据，并用模型没见过的数据测试。"),
      },
      {
        kind: "sort",
        prompt: t("Healthy model or problem?", "Model sihat atau bermasalah?", "模型健康还是有问题？"),
        buckets: [
          { id: "ok", label: t("Looks healthy", "Nampak sihat", "看起来健康") },
          { id: "bad", label: t("Problem!", "Bermasalah!", "有问题！") },
        ],
        items: [
          { text: t("Train accuracy 99%, test accuracy 61%", "Ketepatan latihan 99%, ujian 61%", "训练准确率 99%，测试准确率 61%"), bucket: "bad", why: t("Overfitting.", "Overfitting.", "过拟合。") },
          { text: t("Train 88%, test 86%", "Latihan 88%, ujian 86%", "训练 88%，测试 86%"), bucket: "ok", why: t("Similar scores — it generalises.", "Skor hampir sama — model boleh digeneralisasi.", "分数接近——能泛化。") },
          { text: t("99.9% accuracy, but it never flags a single scam", "Ketepatan 99.9%, tetapi tak pernah tanda satu scam pun", "准确率 99.9%，但一次诈骗也没标记"), bucket: "bad", why: t("Recall is 0 — accuracy is misleading on rare events.", "Recall 0 — ketepatan mengelirukan bagi peristiwa jarang.", "召回率为 0——罕见事件下准确率会误导。") },
          { text: t("The test set accidentally contains training rows", "Set ujian secara tidak sengaja mengandungi baris latihan", "测试集里不小心混入了训练数据"), bucket: "bad", why: t("Data leakage — the score is fake.", "Kebocoran data — skor itu palsu.", "数据泄漏——分数是假的。") },
        ],
      },
    ],
    boss: [
      { kind: "choice", prompt: t("Recall answers which question?", "Recall menjawab soalan apa?", "召回率回答的是哪个问题？"), options: [t("Of all real scams, how many did we catch?", "Daripada semua scam sebenar, berapa yang kita tangkap?", "所有真实诈骗中，我们抓到了多少？"), t("Of all flagged items, how many were really scams?", "Daripada semua yang ditanda, berapa yang benar-benar scam?", "所有被标记的里面，有多少真是诈骗？"), t("How fast is the model?", "Seberapa laju model?", "模型有多快？")], answer: 0, why: t("Recall = caught scams ÷ all real scams. The second option is precision.", "Recall = scam ditangkap ÷ semua scam sebenar. Pilihan kedua ialah precision.", "召回率 = 抓到的诈骗 ÷ 全部真实诈骗。第二项是精确率。") },
      { kind: "input", prompt: t("There were 50 real scams. The model caught 40. Recall (in %)?", "Ada 50 scam sebenar. Model tangkap 40. Recall (dalam %)?", "共有 50 笔真实诈骗，模型抓到 40 笔。召回率（%）？"), answer: "80", why: t("40 ÷ 50 × 100 = 80%", "40 ÷ 50 × 100 = 80%", "40 ÷ 50 × 100 = 80%") },
      { kind: "choice", prompt: t("Why remove names and IC numbers before training?", "Kenapa buang nama dan nombor IC sebelum latihan?", "为什么训练前要去掉姓名和身份证号码？"), options: [t("Privacy (PDPA) and to stop the model learning unfair shortcuts", "Privasi (PDPA) dan menghalang model mempelajari jalan pintas tidak adil", "保护隐私（个人资料保护法），并防止模型学到不公平的捷径"), t("To make the file smaller only", "Hanya untuk kecilkan fail", "只是为了让文件变小")], answer: 0, why: t("Responsible AI protects people's data and avoids bias.", "AI bertanggungjawab melindungi data orang dan mengelak bias.", "负责任的 AI 会保护个人数据并避免偏见。") },
    ],
  },
];
