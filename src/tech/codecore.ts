import type { Text } from "@/i18n/config";
import type { Mission } from "./types";

// 💻 CODE CORE — computer science from first program to professional engineering.
// Robot levels run in KANTOI's own tiny language (see engines.ts), never real eval().

const t = (en: string, ms: string, zh: string): Text => ({ en, ms, zh });

export const codeMissions: Mission[] = [
  // ─────────────── EXPLORER (school) ───────────────
  {
    id: "bot-boot-camp",
    district: "code",
    tier: 0,
    emoji: "🤖",
    ticket: "CC-101",
    title: t("Bot Boot Camp", "Kem Latihan Bot", "机器人新兵营"),
    brief: t(
      "The new delivery bot at Code Core only understands exact commands. Program it to reach the exit — one step at a time.",
      "Bot penghantar baharu di Teras Kod hanya faham arahan yang tepat. Programkan ia sampai ke pintu keluar — satu langkah demi satu.",
      "代码核心的新送货机器人只听得懂精确的指令。给它编程，一步一步走到出口。",
    ),
    learn: {
      points: [
        t("A program is a list of instructions. The computer runs them top to bottom, exactly as written.", "Program ialah senarai arahan. Komputer menjalankannya dari atas ke bawah, tepat seperti ditulis.", "程序就是一串指令。电脑从上到下、一字不差地执行。"),
        t("Order matters: turn first then move is different from move then turn.", "Susunan penting: pusing dahulu kemudian bergerak berbeza dengan bergerak kemudian pusing.", "顺序很重要：先转再走，和先走再转是不同的。"),
        t("A bug is a mistake in the program. Run, watch, fix — that's how every programmer works.", "Pepijat (bug) ialah kesilapan dalam program. Jalankan, perhati, baiki — begitulah semua pengaturcara bekerja.", "Bug 就是程序里的错误。运行、观察、修改——所有程序员都这样工作。"),
      ],
      example: { label: t("turnRight() turns on the spot — it does not move", "turnRight() berpusing di tempat — ia tidak bergerak", "turnRight() 原地转向，不会前进"), body: "move()       // one step forward\nturnRight()  // face down\nmove()       // one step down" },
    },
    tasks: [
      { kind: "robot", mode: "blocks", grid: ["#######", "#S...G#", "#######"], commands: ["move"], prompt: t("Get the bot to the exit door.", "Bawa bot ke pintu keluar.", "让机器人走到出口门。"), hint: t("Count the floor tiles between the bot and the door. One move() = one tile.", "Kira jubin antara bot dan pintu. Satu move() = satu jubin.", "数一数机器人和门之间有几格。一个 move() = 一格。") },
      { kind: "robot", mode: "blocks", grid: ["#######", "#S..###", "###.###", "###..G#", "#######"], commands: ["move", "turnLeft", "turnRight"], prompt: t("Now the path turns. The bot starts facing right.", "Kini laluan berpusing. Bot mula menghadap ke kanan.", "现在路会转弯。机器人一开始面向右边。"), hint: t("Two steps right, then turnRight() to face down. After two steps down, turnLeft() faces right again.", "Dua langkah ke kanan, kemudian turnRight() untuk menghadap ke bawah. Selepas dua langkah ke bawah, turnLeft() menghadap kanan semula.", "先往右走两步，再 turnRight() 面向下。往下走两步后，turnLeft() 又面向右。") },
      { kind: "robot", mode: "blocks", grid: ["#######", "#S.*..#", "#####.#", "#G....#", "#######"], commands: ["move", "turnLeft", "turnRight", "collect"], prompt: t("Pick up the data chip on the way, then reach the exit.", "Kutip cip data dalam perjalanan, kemudian sampai ke pintu keluar.", "路上捡起数据芯片，再走到出口。"), hint: t("collect() only works when the bot stands ON the chip. Facing down then turnRight() makes it face left.", "collect() hanya berfungsi apabila bot berdiri DI ATAS cip. Menghadap bawah, kemudian turnRight() menjadikannya menghadap kiri.", "机器人必须站在芯片上 collect() 才有用。面向下时 turnRight() 会变成面向左。") },
    ],
    boss: [
      { kind: "choice", prompt: t("The bot faces right. You run turnLeft() twice. Which way does it face now?", "Bot menghadap kanan. Anda jalankan turnLeft() dua kali. Ke arah mana ia menghadap?", "机器人面向右。执行两次 turnLeft() 后，它面向哪边？"), options: [t("Left", "Kiri", "左"), t("Up", "Atas", "上"), t("Down", "Bawah", "下")], answer: 0, why: t("Two quarter-turns = half a turn, so right becomes left.", "Dua suku pusingan = separuh pusingan, jadi kanan menjadi kiri.", "两次四分之一圈 = 半圈，所以右变成左。") },
      { kind: "choice", prompt: t("Your bot crashed into a wall on line 4. The best first step is…", "Bot anda melanggar dinding pada baris 4. Langkah pertama terbaik ialah…", "机器人在第 4 行撞墙了。最好的第一步是…"), options: [t("Delete the whole program", "Padam seluruh program", "删掉整个程序"), t("Look at lines 1–4 and check where the bot really was", "Lihat baris 1–4 dan semak di mana bot sebenarnya berada", "看第 1–4 行，检查机器人当时到底在哪"), t("Press RUN again and hope", "Tekan JALANKAN lagi dan berharap", "再按一次运行碰运气")], answer: 1, why: t("Debugging = trace what the program actually did, step by step, until you find the wrong line.", "Nyahpepijat = jejaki apa yang program sebenarnya lakukan, langkah demi langkah, sehingga jumpa baris yang salah.", "调试就是一步一步追踪程序实际做了什么，直到找到错的那一行。") },
      { kind: "input", prompt: t("A bot starts at tile 0 facing right and runs move(), move(), turnLeft(), turnLeft(), move(). Which tile is it on?", "Bot bermula di jubin 0 menghadap kanan dan jalankan move(), move(), turnLeft(), turnLeft(), move(). Di jubin mana ia berada?", "机器人从第 0 格面向右出发，执行 move()、move()、turnLeft()、turnLeft()、move()。它在第几格？"), answer: "1", why: t("Two steps to tile 2, turn around, one step back to tile 1.", "Dua langkah ke jubin 2, pusing balik, satu langkah ke jubin 1.", "走两步到第 2 格，掉头，退一步到第 1 格。") },
    ],
  },
  {
    id: "loop-factory",
    district: "code",
    tier: 0,
    emoji: "🔁",
    ticket: "CC-102",
    title: t("Loop Factory", "Kilang Gelung", "循环工厂"),
    brief: t(
      "The factory manager says your bot program is too long and slow to update. Use loops to do the same job in far fewer lines.",
      "Pengurus kilang kata program bot anda terlalu panjang dan sukar dikemas kini. Guna gelung untuk buat kerja yang sama dengan lebih sedikit baris.",
      "工厂经理说你的机器人程序太长，改起来很麻烦。用循环以更少的行数完成同样的工作。",
    ),
    learn: {
      points: [
        t("A loop repeats a block of code. repeat(3) { … } runs everything inside the braces 3 times.", "Gelung mengulang satu blok kod. repeat(3) { … } menjalankan semua di dalam kurungan sebanyak 3 kali.", "循环会重复一段代码。repeat(3) { … } 会把大括号里的内容执行 3 次。"),
        t("Look for a pattern: if the same steps appear again and again, they belong inside a loop.", "Cari corak: jika langkah yang sama muncul berulang kali, ia patut berada dalam gelung.", "找规律：同样的步骤一再出现，就该放进循环。"),
        t("Every { must be closed with }. Code between them is the loop body.", "Setiap { mesti ditutup dengan }. Kod di antaranya ialah badan gelung.", "每个 { 都要用 } 关闭，中间的代码就是循环体。"),
      ],
      example: { label: t("13 lines become 6", "13 baris menjadi 6", "13 行变成 6 行"), body: "move()\nrepeat(3) {\n  turnRight()\n  move()\n  turnLeft()\n  move()\n}" },
    },
    tasks: [
      { kind: "robot", mode: "blocks", grid: ["#######", "#S.####", "##..###", "###..##", "####.G#", "#######"], commands: ["move", "turnLeft", "turnRight", "repeat"], maxLines: 6, prompt: t("Climb down the staircase using at most 6 lines.", "Turuni tangga dengan paling banyak 6 baris.", "最多用 6 行走下楼梯。"), hint: t("After the first move(), the pattern 'turnRight, move, turnLeft, move' repeats 3 times.", "Selepas move() pertama, corak 'turnRight, move, turnLeft, move' berulang 3 kali.", "第一个 move() 之后，“turnRight、move、turnLeft、move”重复 3 次。") },
      { kind: "robot", mode: "blocks", grid: ["###########", "#S*.*.*.*G#", "###########"], commands: ["move", "collect", "repeat"], maxLines: 4, prompt: t("Collect all 4 chips and reach the exit in 4 lines.", "Kutip kesemua 4 cip dan sampai ke pintu keluar dalam 4 baris.", "用 4 行收集全部 4 个芯片并到达出口。"), hint: t("One round = move, collect, move. How many rounds until the door?", "Satu pusingan = move, collect, move. Berapa pusingan sehingga ke pintu?", "一轮 = move、collect、move。到门口要几轮？") },
    ],
    boss: [
      { kind: "input", prompt: t("How many times does 'Hi' print?", "Berapa kali 'Hi' dicetak?", "“Hi”会打印几次？"), code: "repeat(3) {\n  repeat(4) {\n    print(\"Hi\")\n  }\n}", answer: "12", why: t("Nested loops multiply: 3 × 4 = 12.", "Gelung bersarang mendarab: 3 × 4 = 12.", "嵌套循环相乘：3 × 4 = 12。") },
      { kind: "choice", prompt: t("Why do programmers prefer loops over copy-paste?", "Mengapa pengaturcara lebih suka gelung berbanding salin-tampal?", "为什么程序员喜欢用循环而不是复制粘贴？"), options: [t("Loops make the computer faster", "Gelung menjadikan komputer lebih laju", "循环让电脑更快"), t("A change only needs to be made in one place", "Perubahan hanya perlu dibuat di satu tempat", "修改只需要改一个地方"), t("Copy-paste is not allowed", "Salin-tampal tidak dibenarkan", "不允许复制粘贴")], answer: 1, why: t("Shorter code with one source of truth is easier to read and fix (the DRY rule: Don't Repeat Yourself).", "Kod lebih pendek dengan satu sumber kebenaran lebih mudah dibaca dan dibaiki (prinsip DRY: Don't Repeat Yourself).", "代码更短、只有一处真相，更容易阅读和修改（DRY 原则：不要重复自己）。") },
      { kind: "input", prompt: t("A bot runs repeat(5) { move(); move(); turnRight() }. How many move steps does it take in total?", "Bot jalankan repeat(5) { move(); move(); turnRight() }. Berapa langkah move kesemuanya?", "机器人执行 repeat(5) { move(); move(); turnRight() }。总共走了几步 move？"), answer: "10", why: t("2 moves per round × 5 rounds = 10.", "2 move setiap pusingan × 5 pusingan = 10.", "每轮 2 步 × 5 轮 = 10。") },
    ],
  },
  {
    id: "binary-lights",
    district: "code",
    tier: 0,
    emoji: "💡",
    ticket: "CC-103",
    title: t("Binary Lights", "Lampu Binari", "二进制灯"),
    brief: t(
      "The Code Core sign is broken: it can only show numbers with 8 light bulbs. Learn how computers count with just 0 and 1 to fix it.",
      "Papan tanda Teras Kod rosak: ia hanya boleh tunjuk nombor dengan 8 mentol. Belajar cara komputer mengira dengan 0 dan 1 untuk membaikinya.",
      "代码核心的招牌坏了：只能用 8 个灯泡显示数字。学会电脑如何只用 0 和 1 计数，把它修好。",
    ),
    learn: {
      points: [
        t("Computers store everything as bits: 1 = ON, 0 = OFF. 8 bits make 1 byte.", "Komputer menyimpan semuanya sebagai bit: 1 = HIDUP, 0 = MATI. 8 bit = 1 bait (byte).", "电脑把一切存成比特：1 = 开，0 = 关。8 个比特 = 1 个字节。"),
        t("Each bulb has a value that doubles from right to left: 1, 2, 4, 8, 16, 32, 64, 128.", "Setiap mentol ada nilai yang berganda dari kanan ke kiri: 1, 2, 4, 8, 16, 32, 64, 128.", "每个灯泡的值从右到左翻倍：1、2、4、8、16、32、64、128。"),
        t("Add the values of the bulbs that are ON. 00001101 = 8 + 4 + 1 = 13.", "Jumlahkan nilai mentol yang HIDUP. 00001101 = 8 + 4 + 1 = 13.", "把亮着的灯泡值加起来。00001101 = 8 + 4 + 1 = 13。"),
      ],
      example: { label: t("Making 13", "Membina 13", "拼出 13"), body: "128 64 32 16  8  4  2  1\n  0  0  0  0  1  1  0  1   = 13" },
    },
    tasks: [
      { kind: "bits", prompt: t("Light the bulbs to show each number.", "Nyalakan mentol untuk menunjukkan setiap nombor.", "点亮灯泡显示每个数字。"), targets: [5, 12, 100, 255], why: t("Start from the biggest value that fits, then fill the rest. 255 = all 8 bulbs ON — the biggest number one byte can hold.", "Mula dengan nilai terbesar yang muat, kemudian isi bakinya. 255 = kesemua 8 mentol HIDUP — nombor terbesar yang muat dalam satu bait.", "从放得下的最大值开始，再补剩下的。255 = 8 个灯全亮，是一个字节能存的最大数。") },
      { kind: "input", prompt: t("What decimal number is binary 1010?", "Apakah nombor perpuluhan bagi binari 1010?", "二进制 1010 是十进制的几？"), answer: "10", why: t("1010 = 8 + 0 + 2 + 0 = 10.", "1010 = 8 + 0 + 2 + 0 = 10.", "1010 = 8 + 0 + 2 + 0 = 10。") },
    ],
    boss: [
      { kind: "input", prompt: t("How many different values can 8 bits store (0 to the biggest)?", "Berapa banyak nilai berbeza boleh disimpan oleh 8 bit (0 hingga terbesar)?", "8 个比特能存多少个不同的值（从 0 到最大）？"), answer: "256", why: t("2⁸ = 256 values: 0 to 255.", "2⁸ = 256 nilai: 0 hingga 255.", "2⁸ = 256 个值：0 到 255。") },
      { kind: "input", prompt: t("Binary 11111 equals which decimal number?", "Binari 11111 sama dengan nombor perpuluhan berapa?", "二进制 11111 等于十进制几？"), answer: "31", why: t("16 + 8 + 4 + 2 + 1 = 31.", "16 + 8 + 4 + 2 + 1 = 31.", "16 + 8 + 4 + 2 + 1 = 31。") },
      { kind: "choice", prompt: t("Adding one more bit to a number…", "Menambah satu bit lagi pada nombor…", "给数字多加一个比特…"), options: [t("adds 1 to the biggest value", "menambah 1 kepada nilai terbesar", "最大值加 1"), t("doubles how many values you can store", "menggandakan bilangan nilai yang boleh disimpan", "可存储的值数量翻倍"), t("changes nothing", "tidak mengubah apa-apa", "没有变化")], answer: 1, why: t("Each extra bit doubles the possibilities: 8 bits = 256, 9 bits = 512.", "Setiap bit tambahan menggandakan kemungkinan: 8 bit = 256, 9 bit = 512.", "每多一个比特，可能性翻倍：8 比特 = 256，9 比特 = 512。") },
    ],
  },
  {
    id: "logic-gate-lab",
    district: "code",
    tier: 0,
    emoji: "🔌",
    ticket: "CC-104",
    title: t("Logic Gate Lab", "Makmal Get Logik", "逻辑门实验室"),
    brief: t(
      "Deep inside every chip are tiny switches called logic gates. The lab's security lamps are wired with gates — switch the inputs to control them.",
      "Di dalam setiap cip ada suis kecil dipanggil get logik. Lampu keselamatan makmal disambung dengan get — tukar input untuk mengawalnya.",
      "每颗芯片里都有叫逻辑门的小开关。实验室的安全灯就是用逻辑门接起来的——切换输入来控制它们。",
    ),
    learn: {
      points: [
        t("AND outputs 1 only if ALL inputs are 1. OR outputs 1 if ANY input is 1.", "AND memberi 1 hanya jika SEMUA input 1. OR memberi 1 jika MANA-MANA input 1.", "AND：所有输入都是 1 才输出 1。OR：任何一个输入是 1 就输出 1。"),
        t("NOT flips the value: 1 → 0, 0 → 1. XOR outputs 1 when the inputs are DIFFERENT.", "NOT menterbalikkan nilai: 1 → 0, 0 → 1. XOR memberi 1 apabila input BERBEZA.", "NOT 把值反过来：1 → 0，0 → 1。XOR：输入不同时输出 1。"),
        t("NAND = NOT AND. Fun fact: every computer can be built from NAND gates alone.", "NAND = NOT AND. Fakta menarik: setiap komputer boleh dibina daripada get NAND sahaja.", "NAND = NOT AND。冷知识：任何电脑都可以只用 NAND 门搭出来。"),
      ],
      example: { label: t("AND truth table", "Jadual kebenaran AND", "AND 真值表"), body: "A B | A AND B\n0 0 |   0\n0 1 |   0\n1 0 |   0\n1 1 |   1" },
    },
    tasks: [
      {
        kind: "gates",
        prompt: t("Switch the inputs to make each lamp do what it says.", "Tukar input supaya setiap lampu berfungsi seperti yang diminta.", "切换输入，让每盏灯达到要求。"),
        rounds: [
          { inputs: ["A", "B"], out: { op: "AND", in: ["A", "B"] }, lamp: 1 },
          { inputs: ["A", "B"], out: { op: "OR", in: ["A", { op: "NOT", in: ["B"] }] }, lamp: 0 },
          { inputs: ["A", "B", "C"], out: { op: "AND", in: [{ op: "XOR", in: ["A", "B"] }, { op: "NOT", in: ["C"] }] }, lamp: 1 },
          { inputs: ["A", "B"], out: { op: "NAND", in: ["A", "B"] }, lamp: 0 },
        ],
        why: t("You just used the same reasoning chip designers use. Billions of these gates switching per second = your phone.", "Anda baru gunakan cara fikir yang sama dengan pereka cip. Berbilion get bertukar setiap saat = telefon anda.", "你刚刚用的就是芯片设计师的思路。每秒数十亿次开关的逻辑门，就是你的手机。"),
      },
    ],
    boss: [
      { kind: "choice", prompt: t("A door opens when you have a card AND know the PIN. Which gate is that?", "Pintu terbuka apabila anda ada kad DAN tahu PIN. Get apakah itu?", "有卡并且知道密码时门才会开。这是哪种门？"), options: ["AND", "OR", "XOR"], answer: 0, why: t("Both conditions must be true → AND.", "Kedua-dua syarat mesti benar → AND.", "两个条件都要成立 → AND。") },
      { kind: "input", prompt: t("What is the output of NOT(1 OR 0)? Type 0 or 1.", "Apakah output NOT(1 OR 0)? Taip 0 atau 1.", "NOT(1 OR 0) 的输出是什么？输入 0 或 1。"), answer: "0", why: t("1 OR 0 = 1, and NOT 1 = 0.", "1 OR 0 = 1, dan NOT 1 = 0.", "1 OR 0 = 1，NOT 1 = 0。") },
      { kind: "input", prompt: t("1 XOR 1 = ? Type 0 or 1.", "1 XOR 1 = ? Taip 0 atau 1.", "1 XOR 1 = ？输入 0 或 1。"), answer: "0", why: t("XOR is 1 only when inputs differ. Both are 1, so 0.", "XOR ialah 1 hanya apabila input berbeza. Kedua-duanya 1, jadi 0.", "XOR 只有输入不同才是 1。两个都是 1，所以是 0。") },
    ],
  },

  // ─────────────── BUILDER (college) ───────────────
  {
    id: "smart-bot",
    district: "code",
    tier: 1,
    emoji: "🧠",
    ticket: "CC-201",
    title: t("Smart Bot: while & if", "Bot Pintar: while & if", "聪明机器人：while 与 if"),
    brief: t(
      "Warehouse corridors change length every night and chips land in random places. Hard-coded steps won't work — write a bot that decides for itself.",
      "Koridor gudang berubah panjang setiap malam dan cip jatuh di tempat rawak. Langkah tetap tidak akan berfungsi — tulis bot yang membuat keputusan sendiri.",
      "仓库走廊每晚长度都会变，芯片也随机掉落。写死的步骤没用——写一个会自己做决定的机器人。",
    ),
    learn: {
      points: [
        t("while (condition) { … } keeps repeating as long as the condition is true — you don't need to know the count.", "while (syarat) { … } terus berulang selagi syarat benar — anda tak perlu tahu bilangannya.", "while (条件) { … } 只要条件成立就一直重复——不用知道次数。"),
        t("if (condition) { … } else { … } chooses one path. ! means NOT: !atGoal() = not at the goal yet.", "if (syarat) { … } else { … } memilih satu laluan. ! bermaksud NOT: !atGoal() = belum sampai.", "if (条件) { … } else { … } 二选一。! 表示“不”：!atGoal() = 还没到终点。"),
        t("Sensors you can use: atGoal(), chipHere(), pathAhead(), wallAhead().", "Sensor yang boleh digunakan: atGoal(), chipHere(), pathAhead(), wallAhead().", "可用的传感器：atGoal()、chipHere()、pathAhead()、wallAhead()。"),
      ],
      example: { label: t("Walk any corridor, grab chips", "Lalui mana-mana koridor, ambil cip", "走任意走廊，捡芯片"), body: "while (!atGoal()) {\n  move()\n  if (chipHere()) {\n    collect()\n  }\n}" },
    },
    tasks: [
      { kind: "robot", mode: "text", grid: ["##############", "#S..........G#", "##############"], commands: ["move", "while"], maxLines: 2, prompt: t("Reach the exit in 2 lines — without counting the tiles.", "Sampai ke pintu keluar dalam 2 baris — tanpa mengira jubin.", "用 2 行到达出口——不用数格子。"), hint: t("while (!atGoal()) { move() } — the bot keeps stepping until it is on the door.", "while (!atGoal()) { move() } — bot terus melangkah sehingga berada di pintu.", "while (!atGoal()) { move() }——机器人一直走，直到站在门上。") },
      { kind: "robot", mode: "text", grid: ["##############", "#S.*..**.*..G#", "##############"], commands: ["move", "collect", "while", "if"], maxLines: 4, prompt: t("Chips are scattered. Collect every one in 4 lines.", "Cip bertaburan. Kutip semuanya dalam 4 baris.", "芯片散落各处。用 4 行全部收集。"), hint: t("Inside the while loop: move(), then if (chipHere()) { collect() }.", "Di dalam gelung while: move(), kemudian if (chipHere()) { collect() }.", "在 while 循环里：move()，然后 if (chipHere()) { collect() }。") },
      { kind: "robot", mode: "text", grid: ["#########", "#S.....##", "######.##", "#G.....##", "#########"], commands: ["move", "turnRight", "while", "if"], maxLines: 5, prompt: t("A winding corridor. Write one smart loop (max 5 lines) that turns at walls.", "Koridor berliku. Tulis satu gelung pintar (maks 5 baris) yang berpusing di dinding.", "弯曲的走廊。写一个聪明的循环（最多 5 行），遇墙就转。"), hint: t("while (!atGoal()) { if (wallAhead()) { turnRight() } else { move() } }", "while (!atGoal()) { if (wallAhead()) { turnRight() } else { move() } }", "while (!atGoal()) { if (wallAhead()) { turnRight() } else { move() } }") },
    ],
    boss: [
      { kind: "choice", prompt: t("What happens with: while (pathAhead()) { turnRight() } in an open room?", "Apa berlaku dengan: while (pathAhead()) { turnRight() } dalam bilik terbuka?", "在空旷的房间里执行 while (pathAhead()) { turnRight() } 会怎样？"), options: [t("The bot walks forward", "Bot berjalan ke hadapan", "机器人往前走"), t("An infinite loop — it spins forever", "Gelung tak terhingga — ia berpusing selama-lamanya", "无限循环——一直原地转"), t("The program stops at once", "Program berhenti serta-merta", "程序立刻结束")], answer: 1, why: t("Turning never changes 'path ahead' in an open room, so the condition stays true forever.", "Berpusing tidak mengubah 'laluan di hadapan' dalam bilik terbuka, jadi syarat kekal benar.", "在空旷房间里转向不会改变“前方有路”，条件永远成立。") },
      { kind: "input", prompt: t("What does this print?", "Apakah output kod ini?", "这段代码打印什么？"), code: "x = 7\nif x > 10:\n    print(\"big\")\nelif x > 5:\n    print(\"medium\")\nelse:\n    print(\"small\")", answer: "medium", why: t("7 is not > 10, but it is > 5, so the elif branch runs.", "7 tidak > 10, tetapi > 5, jadi cabang elif berjalan.", "7 不大于 10，但大于 5，所以执行 elif 分支。") },
      { kind: "input", prompt: t("How many times does the loop body run?", "Berapa kali badan gelung berjalan?", "循环体执行几次？"), code: "n = 1\nwhile n < 20:\n    n = n * 2", answer: "5", why: t("n goes 1 → 2 → 4 → 8 → 16 → 32. Five doublings, then 32 < 20 is false.", "n menjadi 1 → 2 → 4 → 8 → 16 → 32. Lima kali gandaan, kemudian 32 < 20 palsu.", "n 变化：1 → 2 → 4 → 8 → 16 → 32。翻倍 5 次后 32 < 20 不成立。") },
    ],
  },
  {
    id: "debug-desk",
    district: "code",
    tier: 1,
    emoji: "🐛",
    ticket: "CC-202",
    title: t("Debug Desk", "Meja Nyahpepijat", "调试台"),
    brief: t(
      "A lecturer's Python script gives every student the wrong average and nobody passes. Trace the variables, find the bugs and ship the fix.",
      "Skrip Python pensyarah memberi purata yang salah kepada setiap pelajar dan tiada siapa lulus. Jejaki pemboleh ubah, cari pepijat dan hantar pembaikan.",
      "讲师的 Python 脚本给每个学生算错平均分，结果没人及格。追踪变量、找出 bug、提交修复。",
    ),
    learn: {
      points: [
        t("A variable is a named box. x = x + 5 means: take the old value, add 5, store it back.", "Pemboleh ubah ialah kotak bernama. x = x + 5 bermaksud: ambil nilai lama, tambah 5, simpan semula.", "变量是有名字的盒子。x = x + 5 的意思是：取旧值加 5，再存回去。"),
        t("= assigns a value, == compares two values. Mixing them up is a classic bug.", "= memberi nilai, == membandingkan dua nilai. Mencampurkannya ialah pepijat klasik.", "= 是赋值，== 是比较。把两者搞混是经典 bug。"),
        t("range(a, b) starts at a and stops BEFORE b. Lists start at index 0.", "range(a, b) bermula di a dan berhenti SEBELUM b. Senarai bermula pada indeks 0.", "range(a, b) 从 a 开始，在 b 之前停止。列表下标从 0 开始。"),
      ],
      example: { label: t("Trace table", "Jadual jejak", "追踪表"), body: "score = 10        # score: 10\nscore = score + 5 # score: 15\nscore = score * 2 # score: 30" },
    },
    tasks: [
      { kind: "input", prompt: t("Trace it: what is printed?", "Jejaki: apakah yang dicetak?", "追踪一下：会打印什么？"), code: "a = 4\nb = a * 3\na = b - a\nprint(a + b)", answer: "20", why: t("b = 12, then a = 12 − 4 = 8, so a + b = 8 + 12 = 20.", "b = 12, kemudian a = 12 − 4 = 8, jadi a + b = 8 + 12 = 20.", "b = 12，然后 a = 12 − 4 = 8，所以 a + b = 8 + 12 = 20。") },
      {
        kind: "spot",
        view: "code",
        header: "grades.py",
        prompt: t("Tap the 3 bugs in this function.", "Tekan 3 pepijat dalam fungsi ini.", "点出这个函数里的 3 个 bug。"),
        lines: [
          [{ text: "def average(marks):" }],
          [{ text: "    total = 0" }],
          [{ text: "    for i in " }, { text: "range(1, len(marks))", flag: t("Starts at index 1, so the first mark is skipped. Use range(len(marks)) or loop over marks directly.", "Bermula pada indeks 1, jadi markah pertama terlepas. Guna range(len(marks)) atau gelung terus pada marks.", "从下标 1 开始，漏掉了第一个分数。应该用 range(len(marks)) 或直接遍历 marks。") }, { text: ":" }],
          [{ text: "        total = total + marks[i]" }],
          [{ text: "    avg = total / len(marks)" }],
          [{ text: "    " }, { text: "if avg = 50:", flag: t("= is assignment (a syntax error here). Passing should be avg >= 50.", "= ialah pemberian nilai (ralat sintaks di sini). Lulus sepatutnya avg >= 50.", "= 是赋值（这里会报语法错误）。及格应该是 avg >= 50。") }],
          [{ text: "        print(\"Pass\")" }],
          [{ text: "    " }, { text: "print(avg)", flag: t("The function prints but never returns, so the caller gets None. Use return avg.", "Fungsi mencetak tetapi tidak memulangkan nilai, jadi pemanggil dapat None. Guna return avg.", "函数只打印不返回，调用者拿到的是 None。应该用 return avg。") }],
        ],
      },
      {
        kind: "fill",
        prompt: t("Ship the fixed version.", "Hantar versi yang telah dibaiki.", "提交修好的版本。"),
        lines: [
          ["def average(marks):"],
          ["    total = ", { options: ["0", "1", "marks"], answer: "0" }],
          ["    for m in ", { options: ["marks", "range(1, marks)", "len(marks)"], answer: "marks" }, ":"],
          ["        total = total + m"],
          ["    return total ", { options: ["/", "*", "//"], answer: "/" }, " len(marks)"],
        ],
        why: t("Looping over the list itself avoids index mistakes, and / gives the true average (// would round down).", "Gelung terus pada senarai mengelak kesilapan indeks, dan / memberi purata sebenar (// akan membundarkan ke bawah).", "直接遍历列表避免下标错误；/ 得到真正的平均数（// 会向下取整）。"),
      },
    ],
    boss: [
      { kind: "input", prompt: t("What is the LAST number printed?", "Apakah nombor TERAKHIR yang dicetak?", "最后打印的数字是什么？"), code: "for i in range(3):\n    print(i)", answer: "2", why: t("range(3) gives 0, 1, 2 — it stops before 3.", "range(3) memberi 0, 1, 2 — ia berhenti sebelum 3.", "range(3) 产生 0、1、2——在 3 之前停止。") },
      { kind: "choice", prompt: t("In Python, what is \"5\" + \"3\"?", "Dalam Python, apakah \"5\" + \"3\"?", "在 Python 中，\"5\" + \"3\" 是什么？"), options: ["8", "\"53\"", t("An error", "Ralat", "报错")], answer: 1, why: t("They are strings (text), so + joins them: \"53\". Convert with int() to add numbers.", "Ia rentetan (teks), jadi + mencantumkannya: \"53\". Tukar dengan int() untuk menambah nombor.", "它们是字符串，+ 会拼接成 \"53\"。要相加数字需先用 int() 转换。") },
      { kind: "input", prompt: t("What is 17 // 5 in Python?", "Apakah 17 // 5 dalam Python?", "Python 中 17 // 5 等于多少？"), answer: "3", why: t("// is floor division: 17 ÷ 5 = 3.4, rounded down to 3.", "// ialah pembahagian lantai: 17 ÷ 5 = 3.4, dibundarkan ke bawah menjadi 3.", "// 是整除：17 ÷ 5 = 3.4，向下取整为 3。") },
    ],
  },
  {
    id: "sorting-machine",
    district: "code",
    tier: 1,
    emoji: "📶",
    ticket: "CC-203",
    title: t("Sorting Machine", "Mesin Isihan", "排序机器"),
    brief: t(
      "The league leaderboard is a mess. Before you trust a library, sort the scores by hand to understand how a sorting algorithm really works.",
      "Papan pendahulu liga bercelaru. Sebelum mempercayai pustaka, susun markah dengan tangan untuk faham cara algoritma isihan berfungsi.",
      "联赛排行榜一团糟。在依赖现成函数库之前，亲手排一次分数，理解排序算法是怎么运作的。",
    ),
    learn: {
      points: [
        t("An algorithm is a step-by-step recipe that always works. Sorting is the most studied one in CS.", "Algoritma ialah resipi langkah demi langkah yang sentiasa berfungsi. Isihan ialah yang paling banyak dikaji dalam sains komputer.", "算法是一套总能成功的步骤。排序是计算机科学里研究最多的算法。"),
        t("Bubble sort: compare neighbours, swap if the left one is bigger. After each pass the biggest 'bubbles' to the end.", "Isihan buih: banding jiran, tukar jika kiri lebih besar. Selepas setiap pusingan yang terbesar 'membuih' ke hujung.", "冒泡排序：比较相邻两个，左边大就交换。每一轮后最大的会“冒泡”到最后。"),
        t("Bubble sort is simple but slow (≈ n² steps). Merge sort splits, sorts halves and merges: ≈ n log n — much faster for big lists.", "Isihan buih mudah tetapi perlahan (≈ n² langkah). Isihan cantum membahagi, mengisih separuh dan mencantum: ≈ n log n — jauh lebih laju untuk senarai besar.", "冒泡排序简单但慢（约 n² 步）。归并排序先拆分、排好两半再合并：约 n log n，大列表快得多。"),
      ],
    },
    tasks: [
      { kind: "swap", prompt: t("Sort the scores from small to big using neighbour swaps.", "Susun markah dari kecil ke besar dengan menukar jiran.", "通过交换相邻数字，把分数从小到大排好。"), values: [42, 17, 88, 5, 63, 29], why: t("The minimum number of neighbour swaps equals the number of out-of-order pairs (inversions). That's exactly the work bubble sort does.", "Bilangan minimum tukaran jiran sama dengan bilangan pasangan yang tidak tersusun (inversi). Itulah kerja isihan buih.", "最少的相邻交换次数等于逆序对的数量。这正是冒泡排序要做的工作。") },
      { kind: "order", prompt: t("Put one pass of bubble sort in order.", "Susun satu pusingan isihan buih.", "把冒泡排序的一轮步骤排好顺序。"), steps: [t("Start at the first two items", "Mula pada dua item pertama", "从前两个元素开始"), t("Compare the pair", "Bandingkan pasangan itu", "比较这一对"), t("Swap them if the left is bigger", "Tukar jika yang kiri lebih besar", "左边大就交换"), t("Move one position to the right", "Gerak satu kedudukan ke kanan", "往右移一位"), t("Repeat until the end — the biggest is now last", "Ulang sehingga hujung — yang terbesar kini di akhir", "重复到最后——最大的现在排在末尾")], why: t("Repeat the whole pass until no swaps happen and the list is sorted.", "Ulang seluruh pusingan sehingga tiada tukaran dan senarai tersusun.", "重复整轮，直到不再交换，列表就排好了。") },
    ],
    boss: [
      { kind: "input", prompt: t("Worst case: how many comparisons does bubble sort make on 5 items? (n × (n − 1) ÷ 2)", "Kes terburuk: berapa perbandingan isihan buih untuk 5 item? (n × (n − 1) ÷ 2)", "最坏情况：冒泡排序对 5 个元素要比较多少次？（n × (n − 1) ÷ 2）"), answer: "10", why: t("5 × 4 ÷ 2 = 10.", "5 × 4 ÷ 2 = 10.", "5 × 4 ÷ 2 = 10。") },
      { kind: "choice", prompt: t("You must sort 10 million transactions. Which is the better choice?", "Anda perlu menyusun 10 juta transaksi. Pilihan mana lebih baik?", "要给 1000 万笔交易排序，哪个更好？"), options: [t("Bubble sort", "Isihan buih", "冒泡排序"), t("Merge sort", "Isihan cantum", "归并排序"), t("Sort by hand", "Susun dengan tangan", "手工排序")], answer: 1, why: t("n log n grows far slower than n². For 10 million items that's seconds instead of days.", "n log n bertambah jauh lebih perlahan daripada n². Untuk 10 juta item, beberapa saat dan bukan berhari-hari.", "n log n 的增长远慢于 n²。1000 万条数据只要几秒，而不是几天。") },
      { kind: "choice", prompt: t("After the FIRST pass of bubble sort on [4, 1, 3, 2], what is guaranteed?", "Selepas pusingan PERTAMA isihan buih pada [4, 1, 3, 2], apa yang pasti?", "对 [4, 1, 3, 2] 做完第一轮冒泡排序后，什么是确定的？"), options: [t("The list is fully sorted", "Senarai tersusun sepenuhnya", "列表完全排好"), t("4 is in the last position", "4 berada di kedudukan terakhir", "4 在最后一位"), t("1 is in the first position", "1 berada di kedudukan pertama", "1 在第一位")], answer: 1, why: t("The biggest value always bubbles to the end in pass one: [1, 3, 2, 4].", "Nilai terbesar sentiasa membuih ke hujung dalam pusingan pertama: [1, 3, 2, 4].", "第一轮最大的值一定会冒泡到末尾：[1, 3, 2, 4]。") },
    ],
  },
  {
    id: "how-the-web-works",
    district: "code",
    tier: 1,
    emoji: "🌐",
    ticket: "CC-204",
    title: t("How the Web Works", "Cara Web Berfungsi", "网页是怎么运作的"),
    brief: t(
      "Students say the KANTOI site is 'slow' and some pages show 404. Follow a request from the browser to the server and back to find out what's happening.",
      "Pelajar kata laman KANTOI 'lambat' dan ada halaman tunjuk 404. Ikuti permintaan dari pelayar ke pelayan dan kembali untuk mengetahui apa yang berlaku.",
      "学生说 KANTOI 网站“很慢”，有些页面显示 404。跟着一个请求从浏览器到服务器再回来，看看发生了什么。",
    ),
    learn: {
      points: [
        t("DNS is the internet's phone book: it turns kantoi.example into an IP address.", "DNS ialah buku telefon internet: ia menukar kantoi.example kepada alamat IP.", "DNS 是互联网的电话簿：把 kantoi.example 变成 IP 地址。"),
        t("Your browser sends an HTTP request (GET, POST…) and the server answers with a status code and content.", "Pelayar menghantar permintaan HTTP (GET, POST…) dan pelayan menjawab dengan kod status dan kandungan.", "浏览器发送 HTTP 请求（GET、POST…），服务器回复状态码和内容。"),
        t("Status codes: 2xx success, 3xx redirect, 4xx your request is wrong, 5xx the server broke.", "Kod status: 2xx berjaya, 3xx ubah hala, 4xx permintaan anda salah, 5xx pelayan rosak.", "状态码：2xx 成功，3xx 重定向，4xx 请求有问题，5xx 服务器出错。"),
      ],
      example: { label: t("A real request", "Permintaan sebenar", "一个真实的请求"), body: "GET /en/scams HTTP/1.1\nHost: kantoi.example\n\nHTTP/1.1 200 OK\nContent-Type: text/html" },
    },
    tasks: [
      { kind: "order", prompt: t("Order what happens when you open a website.", "Susun apa yang berlaku apabila anda membuka laman web.", "把打开网站时发生的事情排好顺序。"), steps: [t("You type the address and press Enter", "Anda taip alamat dan tekan Enter", "你输入网址并按回车"), t("DNS finds the server's IP address", "DNS mencari alamat IP pelayan", "DNS 找到服务器的 IP 地址"), t("Browser connects to the server (TCP)", "Pelayar menyambung ke pelayan (TCP)", "浏览器连接服务器（TCP）"), t("TLS handshake sets up encryption (HTTPS)", "Jabat tangan TLS menyediakan penyulitan (HTTPS)", "TLS 握手建立加密（HTTPS）"), t("Browser sends an HTTP GET request", "Pelayar menghantar permintaan HTTP GET", "浏览器发送 HTTP GET 请求"), t("Server replies with a status code and HTML", "Pelayan membalas dengan kod status dan HTML", "服务器返回状态码和 HTML"), t("Browser renders the page", "Pelayar memaparkan halaman", "浏览器渲染页面")], why: t("Each step can be slow — DNS, a far-away server or a huge page. Engineers measure each one to find the bottleneck.", "Setiap langkah boleh perlahan — DNS, pelayan jauh atau halaman besar. Jurutera mengukur setiap satu untuk mencari punca.", "每一步都可能慢——DNS、远方服务器或超大页面。工程师会逐一测量找瓶颈。") },
      {
        kind: "sort",
        prompt: t("Sort each status code into what it means.", "Asingkan setiap kod status mengikut maksudnya.", "把每个状态码归到对应含义。"),
        buckets: [
          { id: "ok", label: t("2xx Success", "2xx Berjaya", "2xx 成功") },
          { id: "redir", label: t("3xx Redirect", "3xx Ubah hala", "3xx 重定向") },
          { id: "client", label: t("4xx Client error", "4xx Ralat klien", "4xx 客户端错误") },
          { id: "server", label: t("5xx Server error", "5xx Ralat pelayan", "5xx 服务器错误") },
        ],
        items: [
          { text: "200 OK", bucket: "ok" },
          { text: "201 Created", bucket: "ok" },
          { text: "301 Moved Permanently", bucket: "redir" },
          { text: "404 Not Found", bucket: "client" },
          { text: "403 Forbidden", bucket: "client" },
          { text: "500 Internal Server Error", bucket: "server" },
          { text: "503 Service Unavailable", bucket: "server" },
        ],
      },
    ],
    boss: [
      { kind: "input", prompt: t("Which port number does HTTPS use by default?", "Nombor port apakah yang digunakan HTTPS secara lalai?", "HTTPS 默认使用哪个端口号？"), answer: "443", why: t("HTTP uses 80, HTTPS uses 443.", "HTTP guna 80, HTTPS guna 443.", "HTTP 用 80，HTTPS 用 443。") },
      { kind: "choice", prompt: t("A page works for you but users see 'DNS_PROBE_FINISHED_NXDOMAIN'. The problem is most likely…", "Halaman berfungsi untuk anda tetapi pengguna nampak 'DNS_PROBE_FINISHED_NXDOMAIN'. Masalah paling mungkin…", "页面你能打开，但用户看到“DNS_PROBE_FINISHED_NXDOMAIN”。最可能的问题是…"), options: [t("The domain name can't be found", "Nama domain tidak dapat dijumpai", "域名找不到"), t("The HTML has a typo", "HTML ada kesilapan ejaan", "HTML 有错字"), t("The database is full", "Pangkalan data penuh", "数据库满了")], answer: 0, why: t("NXDOMAIN = 'no such domain' — DNS could not turn the name into an IP.", "NXDOMAIN = 'tiada domain sebegitu' — DNS tidak dapat menukar nama kepada IP.", "NXDOMAIN = “没有这个域名”——DNS 无法把名字转成 IP。") },
      { kind: "choice", prompt: t("Your API returns 500 after a deploy. Who should fix it first?", "API anda memulangkan 500 selepas deploy. Siapa patut membaikinya dahulu?", "部署后 API 返回 500。应该先由谁修？"), options: [t("The users — they typed the wrong URL", "Pengguna — mereka taip URL salah", "用户——他们输错了网址"), t("The developers — the server code or config broke", "Pembangun — kod atau konfigurasi pelayan rosak", "开发者——服务器代码或配置出错"), t("Nobody — 500 means success", "Tiada siapa — 500 bermaksud berjaya", "不用管——500 表示成功")], answer: 1, why: t("5xx means the server failed. Check logs and roll back the deploy if needed.", "5xx bermaksud pelayan gagal. Semak log dan undur deploy jika perlu.", "5xx 表示服务器失败。查看日志，必要时回滚部署。") },
    ],
  },

  // ─────────────── PRO (university & work) ───────────────
  {
    id: "big-o-race",
    district: "code",
    tier: 2,
    emoji: "⏱️",
    ticket: "CC-301",
    title: t("Big-O Race", "Perlumbaan Big-O", "大 O 竞速"),
    brief: t(
      "In a tech interview you're asked: 'Your search works for 100 users — will it work for 10 million?' Show you can measure algorithms like a senior engineer.",
      "Dalam temu duga teknologi anda ditanya: 'Carian anda berfungsi untuk 100 pengguna — adakah ia berfungsi untuk 10 juta?' Tunjukkan anda boleh mengukur algoritma seperti jurutera kanan.",
      "技术面试时被问：“你的搜索 100 个用户能用——1000 万个用户还行吗？”展示你能像资深工程师一样衡量算法。",
    ),
    learn: {
      points: [
        t("Big-O describes how the work grows as input size n grows — not the exact seconds.", "Big-O menerangkan bagaimana kerja bertambah apabila saiz input n bertambah — bukan saat sebenar.", "大 O 描述输入规模 n 变大时工作量怎么增长——不是具体秒数。"),
        t("O(1) constant · O(log n) halves each step · O(n) looks at everything once · O(n²) compares every pair.", "O(1) malar · O(log n) separuh setiap langkah · O(n) lihat semua sekali · O(n²) banding setiap pasangan.", "O(1) 常数 · O(log n) 每步减半 · O(n) 每个看一次 · O(n²) 两两比较。"),
        t("Binary search on a SORTED list cuts the search area in half each time: 1,000,000 items → about 20 checks.", "Carian binari pada senarai TERSUSUN memotong kawasan carian separuh setiap kali: 1,000,000 item → kira-kira 20 semakan.", "在有序列表上二分查找，每次把范围减半：100 万个元素 → 大约 20 次。"),
      ],
      example: { label: t("n = 1,000,000", "n = 1,000,000", "n = 1,000,000"), body: "O(1)       1\nO(log n)   ~20\nO(n)       1,000,000\nO(n²)      1,000,000,000,000" },
    },
    tasks: [
      {
        kind: "sort",
        prompt: t("Sort each operation by its time complexity.", "Asingkan setiap operasi mengikut kerumitan masa.", "按时间复杂度给每个操作分类。"),
        buckets: [
          { id: "1", label: t("O(1)", "O(1)", "O(1)") },
          { id: "log", label: t("O(log n)", "O(log n)", "O(log n)") },
          { id: "n", label: t("O(n)", "O(n)", "O(n)") },
          { id: "n2", label: t("O(n²)", "O(n²)", "O(n²)") },
        ],
        items: [
          { text: t("Read item #5 of an array", "Baca item #5 dalam tatasusunan", "读取数组第 5 个元素"), bucket: "1" },
          { text: t("Look up a key in a hash map (average)", "Cari kunci dalam peta cincang (purata)", "在哈希表中查找键（平均）"), bucket: "1" },
          { text: t("Binary search in a sorted list", "Carian binari dalam senarai tersusun", "在有序列表中二分查找"), bucket: "log" },
          { text: t("Find the highest score in an unsorted list", "Cari markah tertinggi dalam senarai tidak tersusun", "在无序列表中找最高分"), bucket: "n" },
          { text: t("Check every pair of users for duplicates", "Semak setiap pasangan pengguna untuk pendua", "两两检查用户是否重复"), bucket: "n2" },
          { text: t("Bubble sort (worst case)", "Isihan buih (kes terburuk)", "冒泡排序（最坏情况）"), bucket: "n2" },
        ],
      },
      { kind: "search", prompt: t("Binary search: find the student ID in the sorted lockers in 4 peeks or fewer.", "Carian binari: cari ID pelajar dalam loker tersusun dengan 4 intaian atau kurang.", "二分查找：在有序储物柜中用 4 次以内找到学号。"), values: [3, 8, 12, 19, 23, 31, 37, 42, 48, 55, 61, 67, 74, 80, 86, 93], target: 67, maxPeeks: 4, why: t("Always peek in the middle of what's left. 16 lockers → 8 → 4 → 2 → 1: at most 4 peeks, because log₂16 = 4.", "Sentiasa intai di tengah baki. 16 loker → 8 → 4 → 2 → 1: paling banyak 4 intaian, kerana log₂16 = 4.", "每次都看剩下范围的中间。16 → 8 → 4 → 2 → 1：最多 4 次，因为 log₂16 = 4。") },
    ],
    boss: [
      { kind: "input", prompt: t("At most how many checks does binary search need for 1,000,000 sorted items?", "Paling banyak berapa semakan diperlukan carian binari untuk 1,000,000 item tersusun?", "二分查找 1,000,000 个有序元素最多需要几次检查？"), answer: "20", why: t("2²⁰ ≈ 1,048,576 ≥ 1,000,000, so 20 halvings are enough.", "2²⁰ ≈ 1,048,576 ≥ 1,000,000, jadi 20 kali separuh sudah cukup.", "2²⁰ ≈ 1,048,576 ≥ 1,000,000，所以减半 20 次就够了。") },
      { kind: "choice", prompt: t("What is the time complexity?", "Apakah kerumitan masanya?", "时间复杂度是多少？"), code: "for a in users:\n    for b in users:\n        if a.email == b.email: ...", options: ["O(n)", "O(n log n)", "O(n²)"], answer: 2, why: t("A loop inside a loop over the same list = n × n.", "Gelung di dalam gelung atas senarai yang sama = n × n.", "同一列表的双重循环 = n × n。") },
      { kind: "choice", prompt: t("How would you make that duplicate check O(n)?", "Bagaimana menjadikan semakan pendua itu O(n)?", "怎样把查重变成 O(n)？"), options: [t("Use a hash set of emails seen so far", "Guna set cincang bagi e-mel yang telah dilihat", "用哈希集合记录见过的邮箱"), t("Run the nested loop twice", "Jalankan gelung bersarang dua kali", "把双重循环跑两遍"), t("Buy a faster server", "Beli pelayan lebih laju", "买更快的服务器")], answer: 0, why: t("Each email is checked against the set in O(1) on average, so one pass over n users is O(n).", "Setiap e-mel disemak terhadap set dalam O(1) secara purata, jadi satu laluan atas n pengguna ialah O(n).", "每个邮箱平均 O(1) 查集合，遍历一次 n 个用户就是 O(n)。") },
    ],
  },
  {
    id: "data-structures-desk",
    district: "code",
    tier: 2,
    emoji: "🗂️",
    ticket: "CC-302",
    title: t("Data Structures Desk", "Meja Struktur Data", "数据结构工作台"),
    brief: t(
      "The product team wants undo, a fair support queue and instant student lookup. Pick the right data structure for each — wrong choices make apps slow and buggy.",
      "Pasukan produk mahu fungsi buat asal, barisan sokongan yang adil dan carian pelajar segera. Pilih struktur data yang betul — pilihan salah menjadikan aplikasi perlahan dan bermasalah.",
      "产品团队想要撤销功能、公平的客服排队和即时学生查询。为每个需求选对数据结构——选错会让应用又慢又多 bug。",
    ),
    learn: {
      points: [
        t("Stack = last in, first out (LIFO), like a pile of plates. push() adds on top, pop() takes from the top.", "Tindanan (stack) = masuk terakhir, keluar dahulu (LIFO), seperti timbunan pinggan. push() tambah di atas, pop() ambil dari atas.", "栈 = 后进先出（LIFO），像一叠盘子。push() 放到顶上，pop() 从顶上拿。"),
        t("Queue = first in, first out (FIFO), like a line at the counter.", "Baris gilir (queue) = masuk dahulu, keluar dahulu (FIFO), seperti barisan di kaunter.", "队列 = 先进先出（FIFO），像柜台前排队。"),
        t("Hash map = key → value with near-instant lookup. Tree = parent/child hierarchy, like folders.", "Peta cincang = kunci → nilai dengan carian hampir segera. Pokok = hierarki induk/anak, seperti folder.", "哈希表 = 键 → 值，几乎瞬间查找。树 = 父子层级，像文件夹。"),
      ],
    },
    tasks: [
      {
        kind: "sort",
        prompt: t("Which data structure fits each feature?", "Struktur data mana sesuai untuk setiap ciri?", "每个功能适合哪种数据结构？"),
        buckets: [
          { id: "stack", label: t("Stack", "Tindanan", "栈") },
          { id: "queue", label: t("Queue", "Baris gilir", "队列") },
          { id: "map", label: t("Hash map", "Peta cincang", "哈希表") },
          { id: "tree", label: t("Tree", "Pokok", "树") },
        ],
        items: [
          { text: t("Undo button in an editor", "Butang buat asal dalam editor", "编辑器的撤销按钮"), bucket: "stack" },
          { text: t("Browser back button", "Butang kembali pelayar", "浏览器后退按钮"), bucket: "stack" },
          { text: t("Print jobs waiting for the printer", "Kerja cetak menunggu pencetak", "等待打印的任务"), bucket: "queue" },
          { text: t("Customer support tickets, first come first served", "Tiket sokongan pelanggan, siapa cepat dia dapat", "客服工单，先到先处理"), bucket: "queue" },
          { text: t("Find a student by matric number instantly", "Cari pelajar mengikut nombor matrik dengan segera", "按学号即时查找学生"), bucket: "map" },
          { text: t("Folders inside folders on your laptop", "Folder di dalam folder pada komputer riba", "电脑里文件夹套文件夹"), bucket: "tree" },
          { text: t("A company org chart", "Carta organisasi syarikat", "公司组织架构图"), bucket: "tree" },
        ],
      },
      { kind: "input", prompt: t("Start with an empty stack. What is on top at the end?", "Mula dengan tindanan kosong. Apa di atas pada akhirnya?", "从空栈开始，最后栈顶是什么？"), code: "push(3)\npush(7)\npop()\npush(5)\npush(9)\npop()", answer: "5", why: t("[3] → [3,7] → [3] → [3,5] → [3,5,9] → [3,5]. Top = 5.", "[3] → [3,7] → [3] → [3,5] → [3,5,9] → [3,5]. Atas = 5.", "[3] → [3,7] → [3] → [3,5] → [3,5,9] → [3,5]。栈顶 = 5。") },
    ],
    boss: [
      { kind: "choice", prompt: t("Customers join a queue in the order A, B, C. Who is served first?", "Pelanggan menyertai barisan mengikut A, B, C. Siapa dilayan dahulu?", "顾客按 A、B、C 排队，谁先被服务？"), options: ["A", "B", "C"], answer: 0, why: t("Queue = FIFO, so the first to join (A) leaves first.", "Baris gilir = FIFO, jadi yang pertama masuk (A) keluar dahulu.", "队列先进先出，最先来的 A 最先离开。") },
      { kind: "choice", prompt: t("Search suggestions as you type 'kan…' (kancil, kantoi, kanan) are best stored in a…", "Cadangan carian semasa menaip 'kan…' (kancil, kantoi, kanan) paling sesuai disimpan dalam…", "输入“kan…”时的搜索联想（kancil、kantoi、kanan）最适合用哪种结构存？"), options: [t("Trie (prefix tree)", "Trie (pokok awalan)", "字典树（前缀树）"), t("Queue", "Baris gilir", "队列"), t("Stack", "Tindanan", "栈")], answer: 0, why: t("A trie shares common prefixes, so all words starting with 'kan' sit under one branch.", "Trie berkongsi awalan yang sama, jadi semua perkataan bermula 'kan' berada di bawah satu cabang.", "字典树共享前缀，所有以“kan”开头的词都在同一个分支下。") },
      { kind: "choice", prompt: t("Average time to look up a key in a hash map?", "Purata masa untuk mencari kunci dalam peta cincang?", "在哈希表中查找一个键的平均时间？"), options: ["O(1)", "O(log n)", "O(n)"], answer: 0, why: t("The hash tells you where to look directly — constant time on average.", "Cincangan memberitahu terus di mana untuk mencari — masa malar secara purata.", "哈希值直接告诉你去哪找——平均常数时间。") },
    ],
  },
  {
    id: "git-code-review",
    district: "code",
    tier: 2,
    emoji: "🔀",
    ticket: "CC-303",
    title: t("Git & Code Review", "Git & Semakan Kod", "Git 与代码审查"),
    brief: t(
      "Your first week as a junior developer: fix a login bug on a branch, open a pull request, and review a teammate's code before it reaches production.",
      "Minggu pertama sebagai pembangun junior: baiki pepijat log masuk pada cabang, buka pull request, dan semak kod rakan sepasukan sebelum ia sampai ke produksi.",
      "当初级开发者的第一周：在分支上修登录 bug、开 Pull Request，并在代码上线前审查同事的代码。",
    ),
    learn: {
      points: [
        t("Git tracks every change. Work on a branch so main always stays working.", "Git menjejak setiap perubahan. Bekerja pada cabang supaya main sentiasa berfungsi.", "Git 记录每一次修改。在分支上工作，让 main 一直保持可用。"),
        t("add → commit → push saves your work; a pull request (PR) asks the team to review and merge it.", "add → commit → push menyimpan kerja anda; pull request (PR) meminta pasukan menyemak dan menggabungkannya.", "add → commit → push 保存你的工作；Pull Request (PR) 请团队审查并合并。"),
        t("Code review catches secrets in code, security holes and unclear logic before users do.", "Semakan kod mengesan rahsia dalam kod, lubang keselamatan dan logik kabur sebelum pengguna menemuinya.", "代码审查能在用户发现前抓出代码里的密钥、安全漏洞和含糊的逻辑。"),
      ],
      example: { label: t("A typical workflow", "Aliran kerja biasa", "常见流程"), body: "git checkout -b fix-login\ngit add .\ngit commit -m \"Fix login redirect\"\ngit push origin fix-login" },
    },
    tasks: [
      { kind: "order", prompt: t("Order the professional Git workflow.", "Susun aliran kerja Git profesional.", "把专业的 Git 流程排好顺序。"), steps: [t("Create a branch: git checkout -b fix-login", "Cipta cabang: git checkout -b fix-login", "创建分支：git checkout -b fix-login"), t("Edit the code and test it", "Ubah kod dan uji", "修改代码并测试"), t("Stage changes: git add", "Sediakan perubahan: git add", "暂存修改：git add"), t("Save a snapshot: git commit -m", "Simpan petikan: git commit -m", "保存快照：git commit -m"), t("Upload: git push", "Muat naik: git push", "上传：git push"), t("Open a pull request", "Buka pull request", "开 Pull Request"), t("Teammate reviews, tests pass", "Rakan menyemak, ujian lulus", "同事审查，测试通过"), t("Merge into main", "Gabung ke main", "合并到 main")], why: t("This is how almost every software company ships code safely.", "Beginilah hampir setiap syarikat perisian menghantar kod dengan selamat.", "几乎每家软件公司都是这样安全地发布代码。") },
      {
        kind: "spot",
        view: "code",
        header: "PR #42 · routes/user.js",
        prompt: t("Review this PR: tap the 4 problems.", "Semak PR ini: tekan 4 masalah.", "审查这个 PR：点出 4 个问题。"),
        lines: [
          [{ text: "const " }, { text: "API_KEY = \"sk_live_9f8a7b6c5d\"", flag: t("A secret key hard-coded in the code ends up in Git history. Load it from an environment variable.", "Kunci rahsia dalam kod akan masuk sejarah Git. Muatkan daripada pemboleh ubah persekitaran.", "密钥写死在代码里会进入 Git 历史，应从环境变量读取。") }, { text: ";" }],
          [{ text: "app.get(\"/user\", async (req, res) => {" }],
          [{ text: "  const user = await db.findById(req.query.id);" }],
          [{ text: "  " }, { text: "res.json({ name: user.name, password: user.password })", flag: t("Never send passwords (even hashed) to the browser.", "Jangan sekali-kali hantar kata laluan (walaupun dicincang) ke pelayar.", "绝不能把密码（即使是哈希）发给浏览器。") }, { text: ";" }],
          [{ text: "});" }],
          [{ text: "// " }, { text: "no check if user exists", flag: t("If the user is not found, user.name crashes the server. Return 404 instead.", "Jika pengguna tiada, user.name akan merosakkan pelayan. Pulangkan 404.", "找不到用户时 user.name 会让服务器崩溃，应返回 404。") }],
          [{ text: "setTimeout(retrySync, " }, { text: "86400000", flag: t("Magic number. Write const ONE_DAY_MS = 24 * 60 * 60 * 1000 so readers understand it.", "Nombor ajaib. Tulis const ONE_DAY_MS = 24 * 60 * 60 * 1000 supaya pembaca faham.", "魔法数字。写成 const ONE_DAY_MS = 24 * 60 * 60 * 1000 让人看得懂。") }, { text: ");" }],
        ],
      },
      {
        kind: "fill",
        prompt: t("Complete the commands.", "Lengkapkan arahan.", "补全命令。"),
        lines: [
          ["git ", { options: ["checkout", "commit", "merge"], answer: "checkout" }, " -b fix-login"],
          ["git ", { options: ["add", "push", "pull"], answer: "add" }, " src/login.ts"],
          ["git commit ", { options: ["-m", "-b", "-x"], answer: "-m" }, " \"Fix login redirect\""],
          ["git ", { options: ["push", "clone", "init"], answer: "push" }, " origin fix-login"],
        ],
        why: t("checkout -b creates and switches to a branch, -m adds the commit message, push uploads the branch.", "checkout -b mencipta dan bertukar ke cabang, -m menambah mesej commit, push memuat naik cabang.", "checkout -b 创建并切换分支，-m 添加提交说明，push 上传分支。"),
      },
    ],
    boss: [
      { kind: "choice", prompt: t("Git says 'CONFLICT' while merging. What does it mean?", "Git kata 'CONFLICT' semasa menggabung. Apa maksudnya?", "合并时 Git 显示“CONFLICT”，是什么意思？"), options: [t("Two branches changed the same lines differently — a human must choose", "Dua cabang mengubah baris yang sama secara berbeza — manusia mesti memilih", "两个分支改了同样的行——需要人来决定"), t("The repository was deleted", "Repositori telah dipadam", "仓库被删除了"), t("Your internet is down", "Internet anda terputus", "网络断了")], answer: 0, why: t("Open the file, keep the right version between the <<<<<<< and >>>>>>> markers, then commit.", "Buka fail, simpan versi yang betul antara penanda <<<<<<< dan >>>>>>>, kemudian commit.", "打开文件，在 <<<<<<< 和 >>>>>>> 之间保留正确的版本，然后提交。") },
      { kind: "choice", prompt: t("Which file should be listed in .gitignore?", "Fail mana patut disenaraikan dalam .gitignore?", "哪个文件应该写进 .gitignore？"), options: [".env.local", "package.json", "README.md"], answer: 0, why: t(".env files hold secrets like API keys and must never be committed.", "Fail .env menyimpan rahsia seperti kunci API dan tidak boleh di-commit.", ".env 文件存放 API 密钥等机密，绝不能提交。") },
      { kind: "choice", prompt: t("What does git pull do?", "Apakah fungsi git pull?", "git pull 做什么？"), options: [t("Downloads and merges the latest changes from the remote", "Muat turun dan gabung perubahan terkini dari remote", "下载并合并远程最新修改"), t("Uploads your commits", "Muat naik commit anda", "上传你的提交"), t("Deletes your branch", "Padam cabang anda", "删除你的分支")], answer: 0, why: t("pull = fetch + merge. push is the upload direction.", "pull = fetch + merge. push ialah arah muat naik.", "pull = fetch + merge。push 才是上传。") },
    ],
  },
  {
    id: "api-builder",
    district: "code",
    tier: 2,
    emoji: "🔗",
    ticket: "CC-304",
    title: t("API Builder", "Pembina API", "API 构建师"),
    brief: t(
      "The mobile team needs a REST API for student records. Design the endpoints, pick the right methods and status codes, and protect it from misuse.",
      "Pasukan mudah alih perlukan REST API untuk rekod pelajar. Reka titik akhir, pilih kaedah dan kod status yang betul, dan lindunginya daripada salah guna.",
      "移动端团队需要一个学生记录的 REST API。设计接口、选对方法和状态码，并防止被滥用。",
    ),
    learn: {
      points: [
        t("REST uses nouns for URLs (/students/42) and HTTP methods for actions.", "REST guna kata nama untuk URL (/students/42) dan kaedah HTTP untuk tindakan.", "REST 用名词作网址（/students/42），用 HTTP 方法表示动作。"),
        t("GET reads · POST creates · PUT/PATCH updates · DELETE removes. GET must never change data.", "GET membaca · POST mencipta · PUT/PATCH mengemas kini · DELETE membuang. GET tidak boleh mengubah data.", "GET 读取 · POST 创建 · PUT/PATCH 更新 · DELETE 删除。GET 绝不能修改数据。"),
        t("401 = who are you? (not logged in) · 403 = I know you, but you're not allowed · 429 = too many requests.", "401 = siapa anda? (belum log masuk) · 403 = saya kenal anda, tetapi tidak dibenarkan · 429 = terlalu banyak permintaan.", "401 = 你是谁？（未登录）· 403 = 认识你但你没权限 · 429 = 请求太多。"),
      ],
      example: { label: t("Request and response", "Permintaan dan respons", "请求与响应"), body: "POST /students\n{ \"name\": \"Aina\", \"course\": \"CS\" }\n\n201 Created\n{ \"id\": 42, \"name\": \"Aina\" }" },
    },
    tasks: [
      {
        kind: "fill",
        prompt: t("Choose the method and status code for each endpoint.", "Pilih kaedah dan kod status untuk setiap titik akhir.", "为每个接口选择方法和状态码。"),
        lines: [
          [{ options: ["GET", "POST", "DELETE"], answer: "GET" }, " /students            → list all  → 200"],
          [{ options: ["POST", "GET", "PUT"], answer: "POST" }, " /students           → create    → ", { options: ["201", "200", "404"], answer: "201" }],
          [{ options: ["PUT", "POST", "GET"], answer: "PUT" }, " /students/42         → update    → 200"],
          [{ options: ["DELETE", "GET", "PATCH"], answer: "DELETE" }, " /students/42      → remove    → ", { options: ["204", "500", "301"], answer: "204" }],
        ],
        why: t("201 Created tells the client a new record exists; 204 No Content means 'done, nothing to send back'.", "201 Created memberitahu klien rekod baharu wujud; 204 No Content bermaksud 'selesai, tiada apa untuk dihantar'.", "201 Created 表示新记录已创建；204 No Content 表示“完成了，没有内容返回”。"),
      },
      {
        kind: "sort",
        prompt: t("Which status code should the API return?", "Kod status mana patut dipulangkan API?", "API 应该返回哪个状态码？"),
        buckets: [
          { id: "400", label: t("400 Bad Request", "400 Bad Request", "400 Bad Request") },
          { id: "401", label: t("401 Unauthorized", "401 Unauthorized", "401 Unauthorized") },
          { id: "403", label: t("403 Forbidden", "403 Forbidden", "403 Forbidden") },
          { id: "429", label: t("429 Too Many Requests", "429 Too Many Requests", "429 Too Many Requests") },
        ],
        items: [
          { text: t("Email field is missing in the JSON", "Medan e-mel tiada dalam JSON", "JSON 里缺少 email 字段"), bucket: "400" },
          { text: t("No login token sent", "Tiada token log masuk dihantar", "没有发送登录令牌"), bucket: "401" },
          { text: t("A student tries to delete another student's record", "Pelajar cuba memadam rekod pelajar lain", "学生试图删除别人的记录"), bucket: "403" },
          { text: t("A script sends 500 requests in 10 seconds", "Skrip menghantar 500 permintaan dalam 10 saat", "脚本 10 秒内发了 500 个请求"), bucket: "429" },
        ],
      },
    ],
    boss: [
      { kind: "choice", prompt: t("Which method should NEVER change data on the server?", "Kaedah mana TIDAK BOLEH mengubah data di pelayan?", "哪个方法绝不应该修改服务器上的数据？"), options: ["GET", "POST", "DELETE"], answer: 0, why: t("GET is 'safe': browsers, caches and crawlers call it freely.", "GET 'selamat': pelayar, cache dan perangkak memanggilnya dengan bebas.", "GET 是“安全”方法：浏览器、缓存和爬虫都会随意调用。") },
      { kind: "choice", prompt: t("The API checks the token but forgets to check WHO owns /students/42. This bug is called…", "API menyemak token tetapi lupa menyemak SIAPA pemilik /students/42. Pepijat ini dipanggil…", "API 检查了令牌，却忘了检查 /students/42 属于谁。这种漏洞叫…"), options: [t("Broken access control (IDOR)", "Kawalan akses rosak (IDOR)", "访问控制失效（IDOR）"), t("A typo", "Kesilapan ejaan", "拼写错误"), t("Slow DNS", "DNS perlahan", "DNS 慢")], answer: 0, why: t("Broken access control is #1 in the OWASP Top 10. Always check the user is allowed to touch that record.", "Kawalan akses rosak ialah #1 dalam OWASP Top 10. Sentiasa semak pengguna dibenarkan menyentuh rekod itu.", "访问控制失效是 OWASP Top 10 第一名。务必检查用户是否有权操作该记录。") },
      { kind: "input", prompt: t("Status code for 'resource not found'?", "Kod status untuk 'sumber tidak dijumpai'?", "“资源未找到”的状态码是？"), answer: "404", why: t("404 Not Found.", "404 Not Found.", "404 Not Found。") },
    ],
  },
];
