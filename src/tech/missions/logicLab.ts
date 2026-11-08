import type { Text } from "@/i18n/config";
import type { LabMission } from "./types";

const t = (en: string, ms: string, zh: string): Text => ({ en, ms, zh });

// CODE CORE · Explorer · Level 1 — the lab robot must escape through three rooms.
export const logicLab: LabMission = {
  id: "escape-logic-lab",
  zone: "code",
  stage: 0,
  level: 1,
  emoji: "🔐",
  title: t("Escape the Logic Lab", "Lolos dari Makmal Logik", "逃离逻辑实验室"),
  story: t(
    "A power cut has locked the Logic Lab and its helper robot, BYTE, is trapped inside. BYTE can't think for itself — it only follows the code you write. Guide it through three rooms to the exit.",
    "Gangguan bekalan elektrik telah mengunci Makmal Logik dan robot pembantunya, BYTE, terperangkap di dalam. BYTE tidak boleh berfikir sendiri — ia hanya mengikut kod yang anda tulis. Bawa ia melalui tiga bilik ke pintu keluar.",
    "停电把逻辑实验室锁住了，助手机器人 BYTE 被困在里面。BYTE 不会自己思考——它只会执行你写的代码。带它穿过三个房间到达出口。",
  ),
  objectives: [
    t("Move the robot with exact commands", "Gerakkan robot dengan arahan tepat", "用精确的指令移动机器人"),
    t("Pick up the key and use if to open the door", "Ambil kunci dan guna if untuk membuka pintu", "拿到钥匙，用 if 打开门"),
    t("Use repeat and a variable to keep code short", "Guna repeat dan pemboleh ubah supaya kod pendek", "用 repeat 和变量让代码更短"),
  ],
  minutes: 12,
  learn: {
    points: [
      t("A program is a list of exact instructions. BYTE runs them top to bottom — it never guesses.", "Program ialah senarai arahan tepat. BYTE menjalankannya dari atas ke bawah — ia tidak pernah meneka.", "程序是一串精确的指令。BYTE 从上到下执行——它从不猜测。"),
      t("if (condition) { … } runs code only when the condition is true, e.g. if (hasKey == true).", "if (syarat) { … } menjalankan kod hanya apabila syarat benar, cth. if (hasKey == true).", "if (条件) { … } 只在条件成立时执行，例如 if (hasKey == true)。"),
      t("repeat(n) { … } repeats a pattern. A variable (let steps = 5) gives a number a name you can reuse.", "repeat(n) { … } mengulang corak. Pemboleh ubah (let steps = 5) memberi nama kepada nombor untuk diguna semula.", "repeat(n) { … } 会重复一个模式。变量（let steps = 5）给数字起个名字，方便重复使用。"),
    ],
    example: { label: t("Walk 3 right, then down only if the key is in your pocket", "Jalan 3 ke kanan, kemudian ke bawah hanya jika kunci ada", "向右走 3 步，只有拿到钥匙才往下走"), body: "let steps = 3\nrepeat(steps) {\n  moveRight()\n}\nif (hasKey == true) {\n  moveDown()\n}", note: t("The loop runs moveRight() 3 times. moveDown() runs only when hasKey is true.", "Gelung menjalankan moveRight() 3 kali. moveDown() hanya berjalan apabila hasKey benar.", "循环执行 moveRight() 3 次；只有 hasKey 为 true 时才执行 moveDown()。") },
  },
  prerequisites: ["bot-boot-camp"],
  difficulty: 1,
  xp: 120,
  points: 15,
  validator: "logic-lab",
  steps: [
    {
      title: t("Room 1 · First moves", "Bilik 1 · Langkah pertama", "第 1 间 · 第一步"),
      goal: t("Reach the green exit using moveRight(), moveDown() and friends.", "Sampai ke pintu keluar hijau menggunakan moveRight(), moveDown() dan lain-lain.", "用 moveRight()、moveDown() 等命令走到绿色出口。"),
      game: { type: "grid", grid: ["########", "#S...###", "####.###", "####...#", "######.#", "######.#", "######E#", "########"], starter: "// Room 1: guide BYTE to the exit\nmoveRight()\n" },
      hints: [
        t("Count the tiles: how many steps right before the path turns down?", "Kira jubin: berapa langkah ke kanan sebelum laluan berpusing ke bawah?", "数格子：往右走几步后路往下拐？"),
        t("The path is: 3 right, 2 down, 2 right, 3 down.", "Laluannya: 3 kanan, 2 bawah, 2 kanan, 3 bawah.", "路线是：右 3、下 2、右 2、下 3。"),
        t("Write one command per line, e.g. moveRight() three times, then moveDown() twice…", "Tulis satu arahan setiap baris, cth. moveRight() tiga kali, kemudian moveDown() dua kali…", "每行写一个命令，例如 moveRight() 写三次，再 moveDown() 写两次……"),
      ],
    },
    {
      title: t("Room 2 · The locked door", "Bilik 2 · Pintu berkunci", "第 2 间 · 锁着的门"),
      goal: t("Pick up the key, then use an if to open the door only when hasKey is true.", "Ambil kunci, kemudian guna if untuk membuka pintu hanya apabila hasKey benar.", "拿到钥匙，然后用 if，只在 hasKey 为 true 时开门。"),
      game: { type: "grid", grid: ["########", "#S..K..#", "#####.##", "#E..D..#", "########"], mustUse: ["if"], starter: "// Room 2: get the key first!\n" },
      hints: [
        t("Walk onto the 🔑 tile and call pickKey(). Then go round to the tile next to the 🚪.", "Berjalan ke jubin 🔑 dan panggil pickKey(). Kemudian pergi ke jubin di sebelah 🚪.", "走到 🔑 格上调用 pickKey()，再绕到 🚪 旁边的格子。"),
        t("openDoor() only works next to the door. Wrap it: if (hasKey == true) { openDoor() }", "openDoor() hanya berfungsi di sebelah pintu. Balutkannya: if (hasKey == true) { openDoor() }", "openDoor() 只能在门旁使用。这样写：if (hasKey == true) { openDoor() }"),
        t("Route: right ×3, pickKey(), right, down ×2, if → openDoor(), then left ×4.", "Laluan: kanan ×3, pickKey(), kanan, bawah ×2, if → openDoor(), kemudian kiri ×4.", "路线：右 ×3、pickKey()、右、下 ×2、if → openDoor()，再左 ×4。"),
      ],
    },
    {
      title: t("Room 3 · The long staircase", "Bilik 3 · Tangga panjang", "第 3 间 · 长楼梯"),
      goal: t("Reach the exit in 4 lines or fewer. A pattern repeats — use repeat and a variable.", "Sampai ke pintu keluar dalam 4 baris atau kurang. Ada corak berulang — guna repeat dan pemboleh ubah.", "最多用 4 行到达出口。有规律在重复——用 repeat 和变量。"),
      game: { type: "grid", grid: ["########", "#S.#####", "##..####", "###..###", "####..##", "#####..#", "######E#", "########"], maxLines: 4, mustUse: ["repeat"], starter: "// Room 3: find the pattern\nlet steps = 1\n" },
      hints: [
        t("Look at the stairs: right, down, right, down… The same two moves again and again.", "Lihat tangga: kanan, bawah, kanan, bawah… Dua langkah sama berulang-ulang.", "看楼梯：右、下、右、下……同样两步一直重复。"),
        t("Count the steps down to the exit. That number is how many times to repeat.", "Kira anak tangga ke pintu keluar. Nombor itu ialah bilangan ulangan.", "数一数到出口有几级台阶，就是要重复的次数。"),
        t("let steps = 5 then repeat(steps) { moveRight() moveDown() }", "let steps = 5 kemudian repeat(steps) { moveRight() moveDown() }", "let steps = 5，然后 repeat(steps) { moveRight() moveDown() }"),
      ],
    },
  ],
  quiz: [
    {
      prompt: t("BYTE starts at the top-left tile. Where does it end up?", "BYTE bermula di jubin kiri atas. Di mana ia berakhir?", "BYTE 从左上角出发，最后停在哪里？"),
      code: "repeat(3) {\n  moveRight()\n}\nmoveDown()",
      options: [t("3 tiles right and 1 tile down", "3 jubin ke kanan dan 1 jubin ke bawah", "向右 3 格、向下 1 格"), t("3 tiles right and 3 tiles down", "3 jubin ke kanan dan 3 jubin ke bawah", "向右 3 格、向下 3 格"), t("1 tile right and 1 tile down", "1 jubin ke kanan dan 1 jubin ke bawah", "向右 1 格、向下 1 格")],
      answer: 0,
      why: t("Only moveRight() is inside the loop, so it runs 3 times. moveDown() runs once, after the loop.", "Hanya moveRight() berada dalam gelung, jadi ia berjalan 3 kali. moveDown() berjalan sekali, selepas gelung.", "只有 moveRight() 在循环里，执行 3 次；moveDown() 在循环后只执行一次。"),
    },
    {
      prompt: t("The program stops with 'Door is locked' on line 6. What is the most likely fix?", "Program berhenti dengan 'Pintu berkunci' pada baris 6. Apakah pembaikan paling mungkin?", "程序在第 6 行停下并提示“门锁着”。最可能的修正是？"),
      options: [t("Pick up the key and call openDoor() before walking into the door", "Ambil kunci dan panggil openDoor() sebelum berjalan ke pintu", "先拿钥匙并调用 openDoor()，再走进门"), t("Add more moveLeft() commands", "Tambah lagi arahan moveLeft()", "多加几个 moveLeft()"), t("Delete line 6", "Padam baris 6", "删掉第 6 行")],
      answer: 0,
      why: t("A locked door blocks movement. You need the key, and openDoor() must run while standing next to it.", "Pintu berkunci menghalang pergerakan. Anda perlukan kunci, dan openDoor() mesti dijalankan semasa berdiri di sebelahnya.", "锁着的门挡住了路。你需要钥匙，并且要站在门旁执行 openDoor()。"),
    },
    {
      prompt: t("Which move runs?", "Gerakan mana yang berjalan?", "会执行哪个移动？"),
      code: "let x = 4\nif (x > 1 && x < 3) {\n  moveUp()\n} else {\n  moveDown()\n}",
      options: [t("moveUp()", "moveUp()", "moveUp()"), t("moveDown()", "moveDown()", "moveDown()"), t("Both", "Kedua-duanya", "两个都执行")],
      answer: 1,
      why: t("x > 1 is true but x < 3 is false. With && both must be true, so the else branch runs.", "x > 1 benar tetapi x < 3 palsu. Dengan && kedua-duanya mesti benar, jadi cabang else berjalan.", "x > 1 成立，但 x < 3 不成立。&& 要求两个都成立，所以执行 else。"),
    },
  ],
};
