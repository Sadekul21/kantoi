import type { Text } from "@/i18n/config";
import type { LabMission } from "./types";

const t = (en: string, ms: string, zh: string): Text => ({ en, ms, zh });

// AI NEXUS · Explorer · Level 0 — a k-NN spam filter. Features are [pressure, links & money asks, known sender], each 0–10.
// All brands are fictional; links use made-up domains.
export const spamFilter: LabMission = {
  id: "spam-filter-robot",
  zone: "ai",
  stage: 0,
  level: 0,
  emoji: "📨",
  title: t("Build a Spam Filter Robot", "Bina Robot Penapis Spam", "打造垃圾信息过滤机器人"),
  story: t(
    "Students at Universiti Harapan keep getting scam messages. Prof. Mei Lin wants a robot that reads a message's signals and warns them. It learns only from examples you label — so you are its teacher.",
    "Pelajar Universiti Harapan asyik menerima mesej scam. Prof. Mei Lin mahu robot yang membaca isyarat mesej dan memberi amaran. Ia belajar hanya daripada contoh yang anda labelkan — jadi anda gurunya.",
    "哈拉潘大学的学生不断收到诈骗信息。Mei Lin 教授想要一个能读懂信息信号并发出警告的机器人。它只从你标注的例子中学习——所以你就是它的老师。",
  ),
  objectives: [
    t("Read 12 messages and label each one Real or Scam", "Baca 12 mesej dan labelkan setiap satu Sebenar atau Scam", "阅读 12 条信息，把每条标为真实或诈骗"),
    t("Train a k-nearest-neighbours model on three signals", "Latih model k-jiran terdekat menggunakan tiga isyarat", "用三个信号训练 k 近邻模型"),
    t("Reach at least 80% accuracy on 6 messages it has never seen", "Capai sekurang-kurangnya 80% ketepatan pada 6 mesej yang belum pernah dilihat", "在 6 条从未见过的信息上达到至少 80% 的准确率"),
  ],
  minutes: 10,
  learn: {
    points: [
      t("A computer can't 'feel' that a message is suspicious. We turn the message into numbers called features.", "Komputer tidak boleh 'rasa' mesej itu mencurigakan. Kita tukar mesej kepada nombor yang dipanggil ciri.", "电脑无法“感觉”信息可疑。我们把信息变成叫做特征的数字。"),
      t("Our three features: Pressure (URGENT, !!!, deadlines), Links & money (a link, a fee, bank details) and Known sender (someone you really know).", "Tiga ciri kita: Tekanan (SEGERA, !!!, tarikh akhir), Pautan & wang (pautan, yuran, butiran bank) dan Pengirim dikenali (orang yang anda betul-betul kenal).", "我们的三个特征：压力（紧急、！！！、截止时间）、链接和钱（链接、费用、银行资料）以及熟悉的发件人（你真正认识的人）。"),
      t("The robot compares a new message with the most similar labelled ones and copies the majority. Your labels decide everything.", "Robot membandingkan mesej baharu dengan mesej berlabel yang paling serupa dan menyalin majoriti. Label anda menentukan segalanya.", "机器人把新信息和最相似的已标注信息比较，按多数决定。你的标签决定一切。"),
    ],
    example: {
      label: t("Turning one message into features", "Menukar satu mesej kepada ciri", "把一条信息变成特征"),
      body: '"URGENT!!! Your account is BLOCKED. Verify: bankxyz-secure.top"\n\npressure      9   (URGENT, !!!, BLOCKED)\nlinks & money 9   (a strange link)\nknown sender  1   (not a real bank number)\n→ nearest examples are scams → Scam',
      note: t("The words differ every time, but the pattern of signals stays the same — that is what the robot learns.", "Perkataan berbeza setiap kali, tetapi corak isyarat kekal sama — itulah yang robot pelajari.", "每次用词都不同，但信号的模式不变——这就是机器人学到的东西。"),
    },
  },
  prerequisites: [],
  difficulty: 1,
  xp: 110,
  points: 12,
  validator: "knn",
  steps: [
    {
      title: t("Teach the filter", "Ajar penapis", "教会过滤器"),
      goal: t("Label every message, choose k, train, and get 80%+ on the new messages.", "Labelkan setiap mesej, pilih k, latih, dan dapatkan 80%+ pada mesej baharu.", "标注每条信息、选择 k、训练，并在新信息上达到 80% 以上。"),
      game: {
        type: "knn",
        theme: {
          a: { icon: "✅", name: t("Real", "Sebenar", "真实") },
          b: { icon: "🚩", name: t("Scam", "Scam", "诈骗") },
          feats: [t("Pressure", "Tekanan", "压力"), t("Links & money", "Pautan & wang", "链接和钱"), t("Known sender", "Pengirim dikenali", "熟悉的发件人")],
          help: t(
            "Read each message. Tag it A (✅ real) or B (🚩 scam). The bars show the three signals the robot sees.",
            "Baca setiap mesej. Tandakan A (✅ sebenar) atau B (🚩 scam). Bar menunjukkan tiga isyarat yang robot nampak.",
            "阅读每条信息，标为 A（✅ 真实）或 B（🚩 诈骗）。条形图显示机器人看到的三个信号。",
          ),
        },
        train: [
          { id: "m1", f: [1, 1, 9], truth: "A", text: t("Mum: Dinner at 7 tonight, don't be late.", "Mak: Makan malam pukul 7 malam ini, jangan lambat.", "妈妈：今晚 7 点吃饭，别迟到。") },
          { id: "m2", f: [2, 3, 8], truth: "A", text: t("Universiti Harapan: Your exam timetable is now on the student portal.", "Universiti Harapan: Jadual peperiksaan anda kini di portal pelajar.", "哈拉潘大学：你的考试时间表已上传到学生门户。") },
          { id: "m3", f: [1, 0, 9], truth: "A", text: t("Aina: Can you send me the notes from today's class?", "Aina: Boleh hantar nota kelas hari ini?", "Aina：可以把今天上课的笔记发给我吗？") },
          { id: "m4", f: [3, 2, 7], truth: "A", text: t("KedaiKu: Order #4471 has shipped. Track it in the KedaiKu app.", "KedaiKu: Pesanan #4471 telah dihantar. Jejak dalam aplikasi KedaiKu.", "KedaiKu：订单 #4471 已发货，请在 KedaiKu 应用中追踪。") },
          { id: "m5", f: [2, 1, 6], truth: "A", text: t("Coach Hafiz: Futsal practice moved to Thursday 5 pm.", "Jurulatih Hafiz: Latihan futsal dipindah ke Khamis 5 petang.", "Hafiz 教练：五人足球训练改到星期四下午 5 点。") },
          { id: "m6", f: [4, 3, 8], truth: "A", text: t("Bank XYZ: You spent RM45.90 at NasiKu Delivery. Not you? Call the number on your card.", "Bank XYZ: Anda belanja RM45.90 di NasiKu Delivery. Bukan anda? Hubungi nombor di kad anda.", "Bank XYZ：你在 NasiKu Delivery 消费了 RM45.90。不是你？请拨打卡背面的号码。") },
          { id: "m7", f: [9, 9, 1], truth: "B", text: t("URGENT!!! Your Bank XYZ account is BLOCKED. Verify now: bankxyz-secure.top", "SEGERA!!! Akaun Bank XYZ anda DISEKAT. Sahkan sekarang: bankxyz-secure.top", "紧急！！！你的 Bank XYZ 账户已被冻结。立即验证：bankxyz-secure.top") },
          { id: "m8", f: [8, 7, 2], truth: "B", text: t("Congratulations! You won RM5,000 from Teh Tarik Go. Pay a RM50 fee to claim.", "Tahniah! Anda menang RM5,000 daripada Teh Tarik Go. Bayar yuran RM50 untuk tuntut.", "恭喜！你在 Teh Tarik Go 赢得 RM5,000。支付 RM50 手续费即可领取。") },
          { id: "m9", f: [7, 9, 1], truth: "B", text: t("QuickParcel MY: parcel on hold. Pay RM2.50 at qparcel-my.help within 1 hour.", "QuickParcel MY: bungkusan ditahan. Bayar RM2.50 di qparcel-my.help dalam 1 jam.", "QuickParcel MY：包裹被扣留。请在 1 小时内到 qparcel-my.help 支付 RM2.50。") },
          { id: "m10", f: [9, 6, 3], truth: "B", text: t("Part-time job! Earn RM800/day from home. WhatsApp now, limited slots!!", "Kerja sambilan! Dapat RM800/hari dari rumah. WhatsApp sekarang, tempat terhad!!", "兼职！在家每天赚 RM800。马上 WhatsApp，名额有限！！") },
          { id: "m11", f: [6, 8, 2], truth: "B", text: t("Your mailbox is full. Log in here to keep receiving email: mail-upgrade.link", "Peti mel anda penuh. Log masuk di sini untuk terus terima e-mel: mail-upgrade.link", "你的邮箱已满。在这里登录才能继续收邮件：mail-upgrade.link") },
          { id: "m12", f: [8, 8, 0], truth: "B", text: t("Tax refund RM1,250 waiting! Enter your bank details at refund-my.co today.", "Bayaran balik cukai RM1,250 menunggu! Masukkan butiran bank di refund-my.co hari ini.", "退税 RM1,250 待领取！今天在 refund-my.co 填写银行资料。") },
        ],
        test: [
          { id: "n1", f: [2, 2, 8], label: "A", text: t("Library: The book you reserved is ready for pickup.", "Perpustakaan: Buku yang anda tempah sedia untuk diambil.", "图书馆：你预约的书可以取了。") },
          { id: "n2", f: [5, 4, 6], label: "A", text: t("KedaiKu: Flash sale tomorrow 10 am — open the app to see deals.", "KedaiKu: Jualan kilat esok 10 pagi — buka aplikasi untuk tawaran.", "KedaiKu：明天上午 10 点限时特卖——打开应用查看。") },
          { id: "n3", f: [1, 1, 7], label: "A", text: t("Dad: I'm outside the college gate.", "Ayah: Ayah di luar pagar kolej.", "爸爸：我在学院门口。") },
          { id: "n4", f: [9, 8, 1], label: "B", text: t("FINAL WARNING: your number will be cut off today. Click to stop: tel-my.top", "AMARAN AKHIR: nombor anda akan dipotong hari ini. Klik untuk hentikan: tel-my.top", "最后警告：你的号码今天将被停用。点击阻止：tel-my.top") },
          { id: "n5", f: [6, 7, 3], label: "B", text: t("Hi dear, I sent you RM300 by mistake, please return it to this account.", "Hai, saya tersilap hantar RM300, tolong pulangkan ke akaun ini.", "亲爱的，我误转了 RM300 给你，请退回到这个账户。") },
          { id: "n6", f: [7, 9, 2], label: "B", text: t("NasiKu Delivery: free meal voucher! Enter your card number to activate.", "NasiKu Delivery: baucar makan percuma! Masukkan nombor kad untuk aktifkan.", "NasiKu Delivery：免费餐券！输入你的卡号即可激活。") },
        ],
        noisy: ["m2", "m6", "m9"],
        pass: 80,
      },
      hints: [
        t("Ask three questions: Is it rushing me? Does it want me to click or pay? Do I really know the sender?", "Tanya tiga soalan: Adakah ia mendesak saya? Adakah ia mahu saya klik atau bayar? Adakah saya betul-betul kenal pengirim?", "问三个问题：它在催我吗？它要我点击或付钱吗？我真的认识发件人吗？"),
        t("A message about money is not always a scam — Bank XYZ telling you to call the number on your card is real.", "Mesej tentang wang tidak semestinya scam — Bank XYZ menyuruh anda hubungi nombor di kad adalah sebenar.", "提到钱的信息不一定是诈骗——Bank XYZ 让你拨打卡背面的号码就是真的。"),
        t("Messages #1–#6 are real, #7–#12 are scams. Then keep k = 5 and press Train.", "Mesej #1–#6 sebenar, #7–#12 scam. Kemudian kekalkan k = 5 dan tekan Latih.", "第 1–6 条是真实的，第 7–12 条是诈骗。然后保持 k = 5 并按训练。"),
      ],
    },
  ],
  quiz: [
    {
      prompt: t("Why does the robot need YOU to label the examples?", "Mengapa robot perlukan ANDA untuk melabel contoh?", "为什么机器人需要你来标注例子？"),
      options: [t("It learns the pattern only from labelled examples", "Ia belajar corak hanya daripada contoh berlabel", "它只能从带标签的例子中学习规律"), t("Robots can read human feelings", "Robot boleh membaca perasaan manusia", "机器人能读懂人的感受"), t("Labels make the computer faster", "Label menjadikan komputer lebih laju", "标签让电脑更快")],
      answer: 0,
      why: t("Supervised learning copies the answers you give it. Wrong labels teach wrong patterns.", "Pembelajaran berselia meniru jawapan yang anda beri. Label salah mengajar corak yang salah.", "监督学习会照搬你给的答案。标签错了，学到的规律也错。"),
    },
    {
      prompt: t("Which signal is the strongest scam warning?", "Isyarat mana amaran scam paling kuat?", "哪个信号是最强的诈骗警告？"),
      options: [t("A stranger rushing you to click a link or pay", "Orang asing mendesak anda klik pautan atau bayar", "陌生人催你点击链接或付钱"), t("A message from a classmate", "Mesej daripada rakan sekelas", "同学发来的信息"), t("A message that says 'thank you'", "Mesej yang berkata 'terima kasih'", "一条写着“谢谢”的信息")],
      answer: 0,
      why: t("Pressure + a link or payment + an unknown sender together is the classic scam pattern.", "Tekanan + pautan atau bayaran + pengirim tidak dikenali bersama ialah corak scam klasik.", "压力 + 链接或付款 + 陌生发件人同时出现，就是典型的诈骗模式。"),
    },
    {
      prompt: t("The filter marks a real message from your lecturer as scam. What is this called?", "Penapis menanda mesej sebenar daripada pensyarah anda sebagai scam. Apakah ini dipanggil?", "过滤器把老师发来的真实信息标为诈骗。这叫什么？"),
      options: [t("A false positive", "Positif palsu", "误报（假阳性）"), t("A perfect prediction", "Ramalan sempurna", "完美预测"), t("A firewall", "Tembok api", "防火墙")],
      answer: 0,
      why: t("It raised an alarm that wasn't real. Good filters balance missed scams against false alarms.", "Ia memberi amaran yang tidak benar. Penapis yang baik mengimbangi scam terlepas dengan amaran palsu.", "它发出了不真实的警报。好的过滤器要在漏掉诈骗和误报之间取得平衡。"),
    },
  ],
};
