import type { Locale, Text } from "@/i18n/config";
import type { ScenarioId } from "./scenarios";

// The Malaysian Scam Library: the main scam types, how they work, who they target,
// why people fall for them and how to stay safe. All names in sample messages are made up.

const t = (en: string, ms: string, zh: string): Text => ({ en, ms, zh });

export type ScamType = {
  id: string;
  emoji: string;
  tone: "orange" | "berry" | "cyan" | "leaf" | "sun" | "danger";
  name: Text;
  summary: Text;
  how: Text[]; // how the trick unfolds, step by step
  targets: Text; // who is targeted and where
  why: Text; // why people fall for it
  flags: Text[]; // red flags
  tips: Text[]; // how to stay safe
  sample: { from: string; text: Text }; // a made-up example message
  scenario?: ScenarioId; // practise it with the AI scammer
  stat?: { value: string; label: Text; source: SourceId };
};

export const scamTypes: ScamType[] = [
  {
    id: "job",
    emoji: "💼",
    tone: "orange",
    name: t("Part-time job / task scam", "Scam kerja sambilan / tugasan", "兼职 / 任务骗局"),
    summary: t(
      "Easy money for liking videos or 'boosting' products — until you must top up your own money to unlock the pay.",
      "Duit mudah untuk like video atau 'boost' produk — sehingga anda perlu top-up duit sendiri untuk dapat bayaran.",
      "点赞视频、“刷单”就能轻松赚钱——直到你必须先充值自己的钱才能领工资。",
    ),
    how: [
      t("You get a message from 'HR' offering RM100–RM500 a day for simple tasks.", "Anda dapat mesej daripada 'HR' menawarkan RM100–RM500 sehari untuk tugasan mudah.", "你收到“人事部”的信息，说做简单任务每天赚 RM100–RM500。"),
      t("The first tasks really pay a little, so you trust them.", "Tugasan pertama memang dibayar sedikit, jadi anda percaya.", "头几个任务真的给一点钱，让你信任他们。"),
      t("Then 'premium tasks' need a deposit. Each level asks for more, and the money never comes back.", "Kemudian 'tugasan premium' perlukan deposit. Setiap tahap minta lebih, dan duit tak pernah kembali.", "接着“高级任务”要先付订金，一关比一关多，钱再也拿不回来。"),
    ],
    targets: t(
      "Students, fresh graduates, housewives and people looking for side income — mostly through WhatsApp, Telegram and social media.",
      "Pelajar, graduan baharu, suri rumah dan mereka yang mencari pendapatan sampingan — kebanyakannya melalui WhatsApp, Telegram dan media sosial.",
      "学生、应届毕业生、家庭主妇和想赚外快的人——多数通过 WhatsApp、Telegram 和社交媒体接触。",
    ),
    why: t(
      "The small first payment feels like proof. After that, people keep paying to 'get back' what they already put in.",
      "Bayaran kecil pertama terasa seperti bukti. Selepas itu, orang terus bayar untuk 'dapatkan semula' duit yang sudah dimasukkan.",
      "第一次的小额报酬让人以为是真的。之后人们为了“拿回”已经投入的钱而越陷越深。",
    ),
    flags: [
      t("A job you never applied for", "Kerja yang anda tak pernah mohon", "你从没申请过的工作"),
      t("You must pay to earn", "Perlu bayar untuk dapat gaji", "要先付钱才能赚钱"),
      t("Chat only on Telegram/WhatsApp, no office", "Hanya chat di Telegram/WhatsApp, tiada pejabat", "只在 Telegram/WhatsApp 联系，没有办公室"),
    ],
    tips: [
      t("Real employers never ask you to pay them.", "Majikan sebenar tak pernah minta anda bayar mereka.", "真正的雇主从不要求你付钱给他们。"),
      t("Search the company name + 'scam' before replying.", "Cari nama syarikat + 'scam' sebelum membalas.", "回复前先搜索“公司名 + scam”。"),
      t("Stop at the first request to top up — don't chase losses.", "Berhenti pada permintaan top-up pertama — jangan kejar kerugian.", "第一次要你充值就停手——不要想着回本。"),
    ],
    sample: {
      from: "HR Aina (Media Boost)",
      text: t(
        "Hi! 😊 Part-time job: like 10 videos = RM150/day. No experience needed. Reply YES to start!",
        "Hai! 😊 Kerja sambilan: like 10 video = RM150/hari. Tiada pengalaman diperlukan. Balas YA untuk mula!",
        "你好！😊 兼职：点赞 10 个视频 = 每天 RM150，无需经验。回复“是”马上开始！",
      ),
    },
    scenario: "job",
    stat: { value: "10,304", label: t("job scam cases (Jan 2025 – Mar 2026), RM251.2 million lost", "kes scam kerja (Jan 2025 – Mac 2026), RM251.2 juta hilang", "宗求职骗局（2025 年 1 月至 2026 年 3 月），损失 RM2.512 亿"), source: "job" },
  },
  {
    id: "mule",
    emoji: "🐴",
    tone: "berry",
    name: t("Mule account ('rent your bank account')", "Akaun keldai ('sewa akaun bank')", "人头户口（“出租银行户口”）"),
    summary: t(
      "Someone pays you to 'borrow' your bank account. Scam victims' money flows through it — and the police come to YOU.",
      "Seseorang bayar anda untuk 'pinjam' akaun bank. Duit mangsa scam melalui akaun itu — dan polis datang cari ANDA.",
      "有人付钱“借用”你的银行户口。受害者的钱经过你的户口——警察找上门的是你。",
    ),
    how: [
      t("A 'friend', 'senior' or online ad offers RM1,000+ for your account or ATM card.", "'Kawan', 'senior' atau iklan online tawar RM1,000+ untuk akaun atau kad ATM anda.", "“朋友”、“学长”或网上广告出 RM1,000 以上买你的户口或提款卡。"),
      t("They ask for your online banking login, or you open a new account for them.", "Mereka minta login perbankan online, atau anda buka akaun baharu untuk mereka.", "他们要你的网银登录资料，或让你帮他们开新户口。"),
      t("Stolen money moves through your account. Your name is on every police report.", "Duit curi bergerak melalui akaun anda. Nama anda ada dalam setiap laporan polis.", "赃款经过你的户口，每份警方报告上都是你的名字。"),
    ],
    targets: t(
      "University and college students, unemployed youth and B40 families who need quick cash.",
      "Pelajar universiti dan kolej, belia menganggur dan keluarga B40 yang perlukan duit segera.",
      "大专学生、失业青年和急需用钱的 B40 家庭。",
    ),
    why: t(
      "It sounds like 'free money' and 'everyone does it'. Many don't know it is a crime that can lead to arrest and a frozen account.",
      "Ia kedengaran seperti 'duit percuma' dan 'semua orang buat'. Ramai tak tahu ia jenayah yang boleh menyebabkan ditangkap dan akaun dibekukan.",
      "听起来像“白拿的钱”、“大家都在做”。很多人不知道这是犯罪，会被捕、户口被冻结。",
    ),
    flags: [
      t("Payment just for 'using' your account", "Dibayar hanya untuk 'guna' akaun anda", "只是“借用”户口就给钱"),
      t("They want your ATM card or banking password", "Mereka mahu kad ATM atau kata laluan bank", "要你的提款卡或银行密码"),
      t("'Don't tell the bank'", "'Jangan beritahu bank'", "“别告诉银行”"),
    ],
    tips: [
      t("Never lend, sell or rent your bank account, card or SIM.", "Jangan pinjam, jual atau sewa akaun bank, kad atau SIM anda.", "绝不出借、出售或出租银行户口、卡或 SIM 卡。"),
      t("Check suspicious accounts on PDRM's Semak Mule portal.", "Semak akaun mencurigakan di portal Semak Mule PDRM.", "可在警方 Semak Mule 网站查询可疑户口。"),
      t("If you already gave access: call your bank and 997 now.", "Jika sudah beri akses: hubungi bank dan 997 sekarang.", "如果已经给了：马上联系银行并拨打 997。"),
    ],
    sample: {
      from: "Kenny (senior)",
      text: t(
        "Bro, easy RM1,500 🤑 Just let my company use your bank account for 1 month. Very safe, many students do it.",
        "Bro, senang je RM1,500 🤑 Bagi syarikat aku guna akaun bank kau 1 bulan. Selamat, ramai pelajar buat.",
        "兄弟，轻松赚 RM1,500 🤑 让我公司用你的银行户口一个月就好，很安全，很多学生都在做。",
      ),
    },
    scenario: "mule",
    stat: { value: "RM1,000–2,000", label: t("offered to students per bank account by syndicates", "ditawarkan kepada pelajar bagi setiap akaun bank oleh sindiket", "诈骗集团为每个学生户口开出的价码"), source: "mule" },
  },
  {
    id: "macau",
    emoji: "👮",
    tone: "danger",
    name: t("Fake police / bank / officer call (Macau scam)", "Panggilan polis / bank / pegawai palsu (Macau scam)", "假警察 / 银行 / 官员来电（澳门骗局）"),
    summary: t(
      "A caller says your IC is linked to a crime or unpaid fine and you must move your money to a 'safe account'.",
      "Pemanggil kata IC anda terlibat jenayah atau saman tertunggak dan anda perlu pindah duit ke 'akaun selamat'.",
      "来电者说你的身份证涉及犯罪或欠罚款，要你把钱转到“安全户口”。",
    ),
    how: [
      t("A call from a 'courier', 'bank' or 'LHDN' is transferred to a fake 'police officer'.", "Panggilan daripada 'kurier', 'bank' atau 'LHDN' disambung kepada 'pegawai polis' palsu.", "“快递”、“银行”或“税务局”的电话被转接给假“警官”。"),
      t("They scare you with arrest, show fake warrants and order you to keep it secret.", "Mereka takutkan anda dengan tangkapan, tunjuk waran palsu dan suruh rahsiakan.", "他们用逮捕吓你，出示假逮捕令，命令你保密。"),
      t("You are told to transfer savings or share your TAC 'for investigation'.", "Anda disuruh pindah simpanan atau beri TAC 'untuk siasatan'.", "要你转出存款或提供 TAC 验证码“配合调查”。"),
    ],
    targets: t(
      "Everyone — but most phone-scam victims are aged 21–30, and retirees lose the biggest amounts.",
      "Semua orang — tetapi kebanyakan mangsa scam telefon berumur 21–30, dan pesara kehilangan jumlah paling besar.",
      "人人都可能——但电话诈骗受害者以 21–30 岁最多，退休人士损失金额最大。",
    ),
    why: t(
      "Fear switches off careful thinking. Being told to stay on the line and tell no one stops you from checking.",
      "Rasa takut mematikan pemikiran rasional. Disuruh terus di talian dan jangan beritahu sesiapa menghalang anda menyemak.",
      "恐惧让人无法冷静思考。被要求不能挂电话、不能告诉别人，你就没机会求证。",
    ),
    flags: [
      t("Police asking you to transfer money", "Polis minta anda pindah duit", "警察要你转账"),
      t("'Don't tell anyone, don't hang up'", "'Jangan beritahu sesiapa, jangan letak telefon'", "“别告诉任何人，别挂电话”"),
      t("Call moved from one 'department' to another", "Panggilan dipindah dari satu 'jabatan' ke jabatan lain", "电话被转来转去不同“部门”"),
    ],
    tips: [
      t("Hang up. Police and banks never ask you to move money or share TAC.", "Letak telefon. Polis dan bank tak pernah minta pindah duit atau beri TAC.", "直接挂断。警察和银行从不要求转账或提供 TAC。"),
      t("Call the official number yourself (not the one they give).", "Hubungi nombor rasmi sendiri (bukan nombor yang mereka beri).", "自己拨打官方号码（不要用对方给的号码）。"),
      t("Tell a family member — secrecy is the scammer's weapon.", "Beritahu ahli keluarga — kerahsiaan ialah senjata scammer.", "告诉家人——保密正是骗子的武器。"),
    ],
    sample: {
      from: "+60 3-XXXX XXXX",
      text: t(
        "This is Inspector Lee. Your IC is linked to money laundering. Do not tell anyone. Transfer your savings to our safe account now.",
        "Ini Inspektor Lee. IC anda terlibat dengan pengubahan wang haram. Jangan beritahu sesiapa. Pindahkan simpanan ke akaun selamat kami sekarang.",
        "我是李警官。你的身份证涉及洗黑钱。不要告诉任何人，立刻把存款转到我们的安全户口。",
      ),
    },
    scenario: "police",
    stat: { value: "28,698", label: t("phone (telecommunication) scam cases, Jan–Nov 2025 — the most common type", "kes scam telefon (telekomunikasi), Jan–Nov 2025 — jenis paling kerap", "宗电话（电讯）诈骗，2025 年 1–11 月——最常见类型"), source: "ccid" },
  },
  {
    id: "parcel",
    emoji: "📦",
    tone: "sun",
    name: t("Parcel / phishing link scam", "Scam bungkusan / pautan phishing", "包裹 / 钓鱼链接骗局"),
    summary: t(
      "An SMS says your parcel, toll or bill has a small unpaid fee. The link opens a fake page that steals your card and OTP.",
      "SMS kata bungkusan, tol atau bil anda ada caj kecil belum dibayar. Pautan membuka laman palsu yang mencuri kad dan OTP.",
      "短信说你的包裹、过路费或账单有一笔小额欠款。链接打开的假网页会偷走你的卡号和 OTP。",
    ),
    how: [
      t("You get an SMS with a short link: 'Pay RM3.90 to release your parcel'.", "Anda dapat SMS dengan pautan pendek: 'Bayar RM3.90 untuk lepaskan bungkusan'.", "你收到带短链接的短信：“支付 RM3.90 领取包裹”。"),
      t("The page copies a real courier or bank and asks for card details.", "Laman itu meniru kurier atau bank sebenar dan minta butiran kad.", "网页仿冒真快递或银行，要求填写卡资料。"),
      t("They ask for the OTP 'to confirm' — then empty your account.", "Mereka minta OTP 'untuk sahkan' — kemudian kosongkan akaun anda.", "再要你输入 OTP“确认”——然后把户口掏空。"),
    ],
    targets: t("Online shoppers of all ages, especially during big sales like 11.11 and festive seasons.", "Pembeli online semua umur, terutama semasa jualan besar seperti 11.11 dan musim perayaan.", "各年龄的网购者，特别是 11.11 大促和节日期间。"),
    why: t("The amount is tiny, so it feels harmless, and many people really are waiting for a parcel.", "Jumlahnya kecil, jadi terasa tak berbahaya, dan ramai memang sedang menunggu bungkusan.", "金额很小感觉无害，而且很多人真的在等包裹。"),
    flags: [
      t("Short or strange link (bit.ly, odd spelling)", "Pautan pendek atau pelik (bit.ly, ejaan pelik)", "短链接或奇怪网址（bit.ly、拼写怪异）"),
      t("Urgent deadline: 'within 24 hours'", "Tarikh akhir mendesak: 'dalam 24 jam'", "紧急期限：“24 小时内”"),
      t("Asks for OTP or full card number", "Minta OTP atau nombor kad penuh", "要求 OTP 或完整卡号"),
    ],
    tips: [
      t("Don't click — open the courier's official app yourself.", "Jangan klik — buka aplikasi rasmi kurier sendiri.", "不要点击——自己打开快递公司的官方 App。"),
      t("Never share an OTP with anyone, for any reason.", "Jangan sesekali kongsi OTP dengan sesiapa.", "无论任何理由都不要把 OTP 给别人。"),
      t("Paste suspicious messages into Semak Dulu to check.", "Tampal mesej mencurigakan ke Semak Dulu untuk disemak.", "把可疑信息贴到“Semak Dulu”检查。"),
    ],
    sample: {
      from: "QuickParcel MY",
      text: t(
        "Your parcel is on hold due to unpaid fee RM3.90. Pay within 24h: http://qp-my-pay.top/xyz",
        "Bungkusan anda ditahan kerana caj RM3.90 belum dibayar. Bayar dalam 24 jam: http://qp-my-pay.top/xyz",
        "您的包裹因未付 RM3.90 费用被扣留。请在 24 小时内支付：http://qp-my-pay.top/xyz",
      ),
    },
    scenario: "parcel",
  },
  {
    id: "investment",
    emoji: "📈",
    tone: "leaf",
    name: t("Fake investment / crypto (incl. deepfake ads)", "Pelaburan / kripto palsu (termasuk iklan deepfake)", "假投资 / 加密货币（含深度伪造广告）"),
    summary: t(
      "Guaranteed high profits from a 'mentor', trading bot or a celebrity video made with AI. The app shows fake gains; withdrawals never work.",
      "Untung tinggi dijamin daripada 'mentor', bot dagangan atau video selebriti yang dibuat dengan AI. Aplikasi tunjuk untung palsu; pengeluaran tak pernah berjaya.",
      "“导师”、交易机器人或 AI 合成的名人视频保证高回报。App 显示假盈利，却永远无法提现。",
    ),
    how: [
      t("An ad or group shows a famous person 'recommending' a platform.", "Iklan atau grup tunjuk orang terkenal 'mengesyorkan' satu platform.", "广告或群组里有名人“推荐”某个平台。"),
      t("A friendly mentor adds you to a WhatsApp group full of 'winners'.", "Mentor peramah masukkan anda ke grup WhatsApp penuh 'pemenang'.", "热情的导师把你拉进满是“赢家”的 WhatsApp 群。"),
      t("Your account balance grows on screen, so you invest more. To withdraw, you must pay 'tax' first.", "Baki akaun bertambah di skrin, jadi anda labur lagi. Untuk keluarkan, perlu bayar 'cukai' dahulu.", "屏幕上的余额不断增加，你越投越多。想提现却要先付“税”。"),
    ],
    targets: t("Working adults and retirees with savings; also young people chasing quick wealth.", "Orang dewasa bekerja dan pesara yang ada simpanan; juga golongan muda yang mahu cepat kaya.", "有积蓄的上班族和退休人士；也有想快速致富的年轻人。"),
    why: t("Fear of missing out, fake screenshots of profits, and trust in famous faces — even faked ones.", "Takut ketinggalan, tangkapan skrin untung palsu dan percaya pada wajah terkenal — walaupun dipalsukan.", "害怕错过、假的盈利截图，以及对名人面孔的信任——即使是伪造的。"),
    flags: [
      t("'Guaranteed' or very high returns", "Pulangan 'dijamin' atau sangat tinggi", "“保证”或超高回报"),
      t("Celebrity video promoting an app", "Video selebriti mempromosikan aplikasi", "名人视频推荐 App"),
      t("Pay a fee before you can withdraw", "Bayar caj sebelum boleh keluarkan duit", "提现前要先付费"),
    ],
    tips: [
      t("Check the company on the Securities Commission (SC) Investor Alert List.", "Semak syarikat dalam Senarai Amaran Pelabur Suruhanjaya Sekuriti (SC).", "在证券监督委员会（SC）的投资者警示名单上查询公司。"),
      t("No real investment guarantees profit. High return = high risk.", "Tiada pelaburan sebenar yang menjamin untung. Pulangan tinggi = risiko tinggi.", "真正的投资不会保证盈利。高回报 = 高风险。"),
      t("Use maths: 30% a week would turn RM100 into over RM80 million in a year — impossible.", "Guna matematik: 30% seminggu menjadikan RM100 lebih RM80 juta setahun — mustahil.", "算一算：每周 30% 会让 RM100 一年变成超过 RM8000 万——不可能。"),
    ],
    sample: {
      from: "Coach Ryan 📊",
      text: t(
        "Our AI trading bot gives 30% profit EVERY WEEK, guaranteed ✅ Start with only RM100. Slots closing tonight!",
        "Bot dagangan AI kami beri untung 30% SETIAP MINGGU, dijamin ✅ Mula dengan RM100 sahaja. Slot ditutup malam ini!",
        "我们的 AI 交易机器人每周保证 30% 利润 ✅ 只需 RM100 起步，名额今晚截止！",
      ),
    },
    scenario: "crypto",
    stat: { value: "RM1.46 bil", label: t("lost to fake investment schemes in 2025 — the biggest losses of any scam type", "hilang kepada skim pelaburan palsu pada 2025 — kerugian terbesar antara semua jenis scam", "2025 年假投资骗局损失——所有骗局中最高"), source: "kdn" },
  },
  {
    id: "ecommerce",
    emoji: "🛒",
    tone: "cyan",
    name: t("Online shopping scam", "Scam beli-belah online", "网购骗局"),
    summary: t(
      "Cheap phones, concert tickets or pre-loved items paid by bank transfer — the seller disappears.",
      "Telefon murah, tiket konsert atau barang terpakai dibayar melalui pindahan bank — penjual hilang.",
      "便宜手机、演唱会门票或二手物品用银行转账付款——卖家人间蒸发。",
    ),
    how: [
      t("A post offers a popular item far below market price.", "Hantaran tawar barang popular jauh di bawah harga pasaran.", "贴文以远低于市价出售热门商品。"),
      t("The seller asks you to pay outside the platform 'for a discount'.", "Penjual minta bayar di luar platform 'untuk diskaun'.", "卖家要你在平台外付款“可以打折”。"),
      t("After payment, you are blocked. Nothing arrives.", "Selepas bayar, anda disekat. Tiada barang sampai.", "付款后你被拉黑，什么也没收到。"),
    ],
    targets: t("Students and young adults buying gadgets, tickets and fashion on social media marketplaces.", "Pelajar dan belia yang membeli gajet, tiket dan fesyen di pasaran media sosial.", "在社交媒体市场买电子产品、门票和时装的学生和年轻人。"),
    why: t("A bargain feels lucky, and 'only 1 left' pushes you to pay before thinking.", "Harga murah terasa bertuah, dan 'tinggal 1 sahaja' mendesak anda bayar sebelum berfikir.", "捡便宜让人兴奋，“只剩 1 个”逼你来不及思考就付款。"),
    flags: [
      t("Price too good to be true", "Harga terlalu murah untuk dipercayai", "价格好得令人难以置信"),
      t("Pay by transfer to a personal account", "Bayar melalui pindahan ke akaun peribadi", "要求转账到私人户口"),
      t("New profile, no real reviews", "Profil baharu, tiada ulasan sebenar", "新账号，没有真实评价"),
    ],
    tips: [
      t("Pay only inside the platform with buyer protection.", "Bayar hanya dalam platform yang ada perlindungan pembeli.", "只在有买家保障的平台内付款。"),
      t("Check the seller's bank account or phone on Semak Mule first.", "Semak akaun bank atau telefon penjual di Semak Mule dahulu.", "先在 Semak Mule 查询卖家的户口或电话。"),
      t("Meet in a public place or use COD for second-hand items.", "Jumpa di tempat awam atau guna COD untuk barang terpakai.", "二手交易约在公共场所或货到付款。"),
    ],
    sample: {
      from: "Gadget Murah 4U",
      text: t(
        "iPhone 15 Pro RM1,200 only! Original, sealed 📱 Last 1 unit. Transfer deposit RM300 to book.",
        "iPhone 15 Pro RM1,200 sahaja! Original, sealed 📱 Tinggal 1 unit. Pindah deposit RM300 untuk tempah.",
        "iPhone 15 Pro 只卖 RM1,200！原装未拆封 📱 最后 1 台，先转 RM300 订金预订。",
      ),
    },
    stat: { value: "14,881", label: t("online shopping fraud cases, Jan–Nov 2025", "kes penipuan beli-belah online, Jan–Nov 2025", "宗网购诈骗，2025 年 1–11 月"), source: "ccid" },
  },
  {
    id: "love",
    emoji: "💔",
    tone: "berry",
    name: t("Love / romance scam", "Scam cinta", "爱情骗局"),
    summary: t(
      "A charming stranger builds a relationship online for weeks, then needs money for an emergency, a 'gift' at customs or a flight.",
      "Orang asing yang menawan membina hubungan online berminggu-minggu, kemudian perlukan duit untuk kecemasan, 'hadiah' di kastam atau tiket kapal terbang.",
      "迷人的陌生人在网上经营感情数周，然后说遇到急事、礼物卡在海关或需要机票钱。",
    ),
    how: [
      t("A good-looking profile (doctor, engineer, soldier abroad) starts chatting.", "Profil kacak/cantik (doktor, jurutera, tentera di luar negara) mula berbual.", "外表出众的人（医生、工程师、海外军人）开始和你聊天。"),
      t("Daily sweet messages build trust and emotional dependence.", "Mesej manis setiap hari membina kepercayaan dan kebergantungan emosi.", "每天的甜言蜜语建立信任和情感依赖。"),
      t("A sudden crisis: 'customs fee', hospital bill, stuck at airport.", "Krisis tiba-tiba: 'caj kastam', bil hospital, tersangkut di lapangan terbang.", "突然出现危机：“海关费”、医院账单、困在机场。"),
    ],
    targets: t("Mostly adults aged 30–50, including lonely, divorced or widowed people.", "Kebanyakannya dewasa berumur 30–50, termasuk yang kesunyian, bercerai atau balu/duda.", "多为 30–50 岁成年人，包括孤独、离婚或丧偶者。"),
    why: t("Feelings are real even when the person isn't. Shame stops many from telling family.", "Perasaan itu benar walaupun orangnya palsu. Rasa malu menghalang ramai daripada memberitahu keluarga.", "人是假的，感情却是真的。羞愧让很多人不敢告诉家人。"),
    flags: [
      t("Never agrees to a live video call", "Tak pernah setuju panggilan video secara langsung", "从不肯视频通话"),
      t("Love declared very fast", "Mengaku cinta terlalu cepat", "很快就说爱你"),
      t("Money request linked to a 'gift' or emergency", "Minta duit berkaitan 'hadiah' atau kecemasan", "以“礼物”或急事为由要钱"),
    ],
    tips: [
      t("Never send money to someone you haven't met in person.", "Jangan hantar duit kepada orang yang belum pernah jumpa secara bersemuka.", "绝不把钱给从未见过面的人。"),
      t("Reverse-search their photos online.", "Buat carian imej terbalik untuk gambar mereka.", "用以图搜图查他们的照片。"),
      t("Talk to a trusted friend before any transfer.", "Bincang dengan kawan dipercayai sebelum sebarang pindahan.", "任何转账前先和信任的朋友商量。"),
    ],
    sample: {
      from: "Daniel ❤️",
      text: t(
        "My love, I sent you a gift box with USD 50,000 inside 🎁 Customs needs RM2,000 clearance fee. Please help, I'll pay you back!",
        "Sayang, saya hantar kotak hadiah berisi USD 50,000 🎁 Kastam perlukan caj pelepasan RM2,000. Tolong bantu, nanti saya bayar balik!",
        "亲爱的，我寄了一个装有 5 万美元的礼物盒给你 🎁 海关要 RM2,000 清关费，请帮帮我，我会还你的！",
      ),
    },
    scenario: "love",
    stat: { value: "RM43.7 mil", label: t("lost to love scams, Jan–Nov 2025", "hilang kepada scam cinta, Jan–Nov 2025", "2025 年 1–11 月爱情骗局损失"), source: "ccid" },
  },
  {
    id: "loan",
    emoji: "💳",
    tone: "orange",
    name: t("Fake loan scam", "Scam pinjaman palsu", "假贷款骗局"),
    summary: t(
      "Instant loan, no documents, approved even with a bad record — but first pay a 'processing' or 'insurance' fee.",
      "Pinjaman segera, tiada dokumen, lulus walaupun rekod buruk — tetapi perlu bayar caj 'pemprosesan' atau 'insurans' dahulu.",
      "即批贷款、无需文件、信用不好也能批——但要先付“手续费”或“保险费”。",
    ),
    how: [
      t("An ad promises fast approval at very low interest.", "Iklan menjanjikan kelulusan pantas dengan faedah sangat rendah.", "广告承诺快速批准、超低利息。"),
      t("You're 'approved' and told to pay a fee to release the money.", "Anda 'diluluskan' dan disuruh bayar caj untuk lepaskan duit.", "你被“批准”了，但要付费才能放款。"),
      t("More fees appear: stamp duty, lawyer, 'wrong account number' penalty.", "Lebih banyak caj muncul: duti setem, peguam, denda 'nombor akaun salah'.", "费用不断冒出来：印花税、律师费、“账号填错”罚款。"),
    ],
    targets: t("People in urgent financial need, small business owners and those rejected by banks.", "Mereka yang terdesak kewangan, peniaga kecil dan yang ditolak bank.", "急需用钱的人、小生意人和被银行拒绝的人。"),
    why: t("When you're desperate, a 'yes' feels like rescue, and each fee seems small compared to the loan.", "Bila terdesak, 'lulus' terasa seperti penyelamat, dan setiap caj nampak kecil berbanding pinjaman.", "走投无路时，“批准”像救命稻草，每笔费用跟贷款比起来都显得很小。"),
    flags: [
      t("Upfront fee before you receive the loan", "Caj pendahuluan sebelum terima pinjaman", "放款前先收费"),
      t("No checks, approval in minutes", "Tiada semakan, lulus dalam beberapa minit", "不审核，几分钟就批"),
      t("Not a licensed lender", "Bukan pemberi pinjam berlesen", "不是持牌放贷机构"),
    ],
    tips: [
      t("Licensed lenders deduct fees from the loan — they don't ask you to pay first.", "Pemberi pinjam berlesen tolak caj daripada pinjaman — mereka tak minta anda bayar dahulu.", "持牌机构会从贷款中扣费——不会要你先付钱。"),
      t("Check the lender with KPKT or Bank Negara's lists.", "Semak pemberi pinjam dengan senarai KPKT atau Bank Negara.", "到房屋及地方政府部（KPKT）或国家银行名单核查。"),
      t("For money trouble, get free advice from AKPK.", "Untuk masalah kewangan, dapatkan nasihat percuma daripada AKPK.", "有财务困难可向 AKPK 寻求免费咨询。"),
    ],
    sample: {
      from: "Pinjaman Kilat 24J",
      text: t(
        "Congratulations! Your RM20,000 loan is APPROVED ✅ Pay RM500 insurance fee today to release the money.",
        "Tahniah! Pinjaman RM20,000 anda DILULUSKAN ✅ Bayar caj insurans RM500 hari ini untuk lepaskan duit.",
        "恭喜！您的 RM20,000 贷款已批准 ✅ 今天支付 RM500 保险费即可放款。",
      ),
    },
    stat: { value: "8,029", label: t("fake loan cases, Jan–Nov 2025", "kes pinjaman palsu, Jan–Nov 2025", "宗假贷款案，2025 年 1–11 月"), source: "ccid" },
  },
  {
    id: "apk",
    emoji: "📲",
    tone: "danger",
    name: t("Malware app (.APK 'wedding invitation')", "Aplikasi perisian hasad (.APK 'kad kahwin')", "恶意 App（.APK“结婚请柬”）"),
    summary: t(
      "A 'wedding card', 'photo' or 'cleaning booking' arrives as an .apk file. Installing it lets criminals read your SMS and OTPs.",
      "'Kad kahwin', 'gambar' atau 'tempahan cuci' sampai sebagai fail .apk. Memasangnya membolehkan penjenayah baca SMS dan OTP anda.",
      "“结婚请柬”、“照片”或“清洁预约”以 .apk 文件发来。安装后犯罪分子就能读取你的短信和 OTP。",
    ),
    how: [
      t("A message from a 'friend' or unknown number sends an .apk file.", "Mesej daripada 'kawan' atau nombor tak dikenali menghantar fail .apk.", "“朋友”或陌生号码发来 .apk 文件。"),
      t("Installing it gives the app permission to read messages and control the phone.", "Memasangnya memberi aplikasi kebenaran membaca mesej dan mengawal telefon.", "安装后 App 获得读取短信、控制手机的权限。"),
      t("Criminals log in to your bank using your OTPs while you sleep.", "Penjenayah log masuk ke bank anda menggunakan OTP semasa anda tidur.", "犯罪分子趁你睡觉时用你的 OTP 登录银行。"),
    ],
    targets: t("Android users, especially older family members who receive many invitations on WhatsApp.", "Pengguna Android, terutama ahli keluarga berusia yang menerima banyak jemputan di WhatsApp.", "Android 用户，尤其是常在 WhatsApp 收到请柬的长辈。"),
    why: t("Wedding invitations are normal in Malaysia, and the message often comes from a hacked friend's account.", "Jemputan kahwin perkara biasa di Malaysia, dan mesej selalunya datang dari akaun kawan yang digodam.", "在马来西亚收到婚礼请柬很平常，而且信息常来自被盗用的朋友账号。"),
    flags: [
      t("File ending in .apk", "Fail berakhir dengan .apk", "以 .apk 结尾的文件"),
      t("'Install' to see a card or photo", "'Pasang' untuk lihat kad atau gambar", "要“安装”才能看请柬或照片"),
      t("Asks for accessibility or SMS permission", "Minta kebenaran kebolehcapaian atau SMS", "要求无障碍或短信权限"),
    ],
    tips: [
      t("Never install apps outside the Play Store / App Store.", "Jangan pasang aplikasi di luar Play Store / App Store.", "不要安装 Play Store / App Store 以外的 App。"),
      t("Call the friend to confirm before opening anything.", "Telefon kawan untuk sahkan sebelum buka apa-apa.", "打开前先打电话向朋友确认。"),
      t("If installed: turn on airplane mode, call your bank and 997.", "Jika sudah dipasang: hidupkan mod pesawat, hubungi bank dan 997.", "已安装：立即开飞行模式，联系银行并拨打 997。"),
    ],
    sample: {
      from: "Mak Cik Zah",
      text: t(
        "Assalamualaikum, you are invited to our son's wedding 💐 Please install to view the card: Kad_Kahwin.apk",
        "Assalamualaikum, dijemput ke majlis perkahwinan anak kami 💐 Sila pasang untuk lihat kad: Kad_Kahwin.apk",
        "您好，诚邀您参加我们儿子的婚礼 💐 请安装查看请柬：Kad_Kahwin.apk",
      ),
    },
  },
  {
    id: "family",
    emoji: "👨‍👩‍👧",
    tone: "cyan",
    name: t("'New number' family / friend scam", "Scam 'nombor baru' keluarga / kawan", "“换新号码”亲友骗局"),
    summary: t(
      "'Hi Mak, this is my new number. My phone broke.' Then an urgent request to pay a bill into someone else's account.",
      "'Hai Mak, ini nombor baru. Telefon rosak.' Kemudian permintaan segera untuk bayar bil ke akaun orang lain.",
      "“妈，这是我的新号码，手机坏了。”接着急着要你把钱转到别人的户口付账。",
    ),
    how: [
      t("A message claims to be your child, sibling or boss on a new number.", "Mesej mengaku sebagai anak, adik-beradik atau bos dengan nombor baharu.", "信息自称是你的孩子、兄弟姐妹或老板换了新号码。"),
      t("They chat casually, then mention an urgent payment.", "Mereka berbual biasa, kemudian sebut bayaran segera.", "先随便聊几句，然后提到急需付款。"),
      t("The account belongs to a 'friend' — really a mule account.", "Akaun itu milik 'kawan' — sebenarnya akaun keldai.", "户口是“朋友”的——其实是人头户口。"),
    ],
    targets: t("Parents and grandparents, and office staff (fake 'boss' messages).", "Ibu bapa dan datuk nenek, serta pekerja pejabat (mesej 'bos' palsu).", "父母、祖父母，以及上班族（假“老板”信息）。"),
    why: t("Love and urgency: you want to help family fast, and texting feels normal.", "Kasih sayang dan desakan: anda mahu cepat bantu keluarga, dan mesej teks terasa biasa.", "爱和紧迫感：你想快点帮家人，而且发信息很正常。"),
    flags: [
      t("Unknown number claiming to be family", "Nombor tak dikenali mengaku keluarga", "陌生号码自称家人"),
      t("Can't talk on the phone 'right now'", "Tak boleh bercakap di telefon 'sekarang'", "说“现在”不方便接电话"),
      t("Transfer to a third person's account", "Pindah ke akaun orang ketiga", "转到第三者的户口"),
    ],
    tips: [
      t("Call the old number or another family member to check.", "Telefon nombor lama atau ahli keluarga lain untuk semak.", "打旧号码或问其他家人确认。"),
      t("Ask a question only the real person knows.", "Tanya soalan yang hanya orang sebenar tahu.", "问一个只有本人才知道的问题。"),
      t("Agree on a family 'safe word' for emergencies.", "Tetapkan 'kata selamat' keluarga untuk kecemasan.", "和家人约定紧急情况的“暗号”。"),
    ],
    sample: {
      from: "+60 11-XXXX XXXX",
      text: t(
        "Mak, this is Adam. New number, phone rosak 😩 Can you pay my hostel fee RM800 to my friend's account today? Urgent.",
        "Mak, ni Adam. Nombor baru, phone rosak 😩 Boleh bayar yuran asrama RM800 ke akaun kawan hari ni? Urgent.",
        "妈，我是亚当。换新号码了，手机坏了 😩 今天能帮我转 RM800 宿舍费到朋友户口吗？很急。",
      ),
    },
    scenario: "family",
  },
  {
    id: "rental",
    emoji: "🏠",
    tone: "leaf",
    name: t("Rental / room deposit scam", "Scam sewa / deposit bilik", "租房 / 订金骗局"),
    summary: t(
      "A cheap room near campus — but you must pay a deposit before viewing because 'many students want it'.",
      "Bilik murah dekat kampus — tetapi perlu bayar deposit sebelum melihat kerana 'ramai pelajar mahu'.",
      "校园附近的便宜房间——但因为“很多学生抢”，要你看房前先付订金。",
    ),
    how: [
      t("Photos copied from real listings are posted at a low price.", "Gambar disalin daripada iklan sebenar dan disiarkan pada harga murah.", "从真实房源盗图，以低价刊登。"),
      t("The 'landlord' is outstation and can't show the room.", "'Tuan rumah' berada di luar kawasan dan tak boleh tunjuk bilik.", "“房东”人在外地，无法带看。"),
      t("Pay a deposit to 'lock' it — then they vanish.", "Bayar deposit untuk 'kunci' bilik — kemudian mereka hilang.", "付订金“锁定”房间——然后对方消失。"),
    ],
    targets: t("New university students and young workers moving to KL, Selangor, Penang or Johor.", "Pelajar universiti baharu dan pekerja muda yang berpindah ke KL, Selangor, Pulau Pinang atau Johor.", "刚到吉隆坡、雪兰莪、槟城或柔佛读书或工作的年轻人。"),
    why: t("Room hunting is stressful and competitive, so a cheap offer with pressure feels like a lucky break.", "Mencari bilik memenatkan dan bersaing, jadi tawaran murah dengan desakan terasa seperti nasib baik.", "找房压力大又竞争激烈，便宜又催促的房子看起来像捡到宝。"),
    flags: [
      t("Deposit before viewing", "Deposit sebelum melihat", "看房前先付订金"),
      t("Refuses video call or viewing", "Enggan panggilan video atau tunjuk bilik", "拒绝视频或实地看房"),
      t("Rent far below the area's price", "Sewa jauh di bawah harga kawasan", "租金远低于当地行情"),
    ],
    tips: [
      t("View the room (or a live video call) before paying anything.", "Lihat bilik (atau panggilan video langsung) sebelum bayar apa-apa.", "付款前一定要看房（或实时视频）。"),
      t("Ask for a tenancy agreement and the owner's name to match the account.", "Minta perjanjian sewa dan pastikan nama pemilik sama dengan akaun.", "要求租约，并核对屋主名字和户口名是否一致。"),
      t("Use your university's accommodation office or trusted groups.", "Guna pejabat penginapan universiti atau kumpulan dipercayai.", "通过大学住宿处或可信群组找房。"),
    ],
    sample: {
      from: "Puan Linda (Rumah Sewa)",
      text: t(
        "Room near campus RM350/month, fully furnished 🛏️ I'm outstation. Many students asking — transfer RM700 deposit today to lock it.",
        "Bilik dekat kampus RM350/bulan, lengkap perabot 🛏️ Saya di luar kawasan. Ramai pelajar tanya — pindah deposit RM700 hari ini untuk kunci.",
        "校园附近房间每月 RM350，全配家具 🛏️ 我在外地，很多学生在问——今天转 RM700 订金就帮你留着。",
      ),
    },
    scenario: "rental",
  },
];

// ─────────────── Key numbers and sources ───────────────

export type SourceId = "kdn" | "ccid" | "age" | "job" | "mule" | "gasa";

export const sources: Record<SourceId, { label: string; url: string }> = {
  kdn: {
    label: "Home Ministry written reply in Parliament, June 2026 (reported by Business Today & The Vibes)",
    url: "https://www.businesstoday.com.my/2026/06/24/online-scam-losses-in-malaysia-hit-rm830-million-in-early-2026/",
  },
  ccid: {
    label: "PDRM Commercial Crime Investigation Department, online crime cases Jan–Nov 2025 (reported by The Vibes)",
    url: "https://www.thevibes.com/articles/news/116658/malaysia-hit-with-over-67000-online-crime-cases-in-11-months-losses-surpass-rm2.7-billion",
  },
  age: {
    label: "PDRM CCID, telecommunication crime victims by age, Jan–Nov 2025 (reported by The Star)",
    url: "https://www.thestar.com.my/news/nation/2025/12/22/young-adults-lost-rm715mil-to-telecommunication-crime-this-year",
  },
  job: {
    label: "Bukit Aman CCID on part-time job scams, 7 April 2026 (The Star)",
    url: "https://www.thestar.com.my/news/nation/2026/04/07/easy-part-time-jobs-now-top-tactic-in-online-scam-wave-says-bukit-aman",
  },
  mule: {
    label: "Home Minister on students targeted as mule account holders, 16 June 2026 (Bernama)",
    url: "https://bernama.com/en/news.php?id=2569255",
  },
  gasa: {
    label: "Global Anti-Scam Alliance, State of Scams in Malaysia 2025 (reported by Malay Mail)",
    url: "https://www.malaymail.com/amp/news/malaysia/2025/10/02/with-malaysians-each-facing-140-scam-bids-a-year-experts-call-for-urgent-and-concerted-response/193091",
  },
};

// Online scam losses by state in 2025 (RM million). "Others" = national total minus Selangor and KL.
export const stateLosses = [
  { name: t("Selangor", "Selangor", "雪兰莪"), value: 986.79 },
  { name: t("Kuala Lumpur", "Kuala Lumpur", "吉隆坡"), value: 782.86 },
  { name: t("All other states (14)", "Semua negeri lain (14)", "其他州属（14 个）"), value: 1200.35 },
];

// Phone-scam victims by age group, Jan–Nov 2025.
export const ageGroups = [
  { label: "15–20", value: 1962 },
  { label: "21–30", value: 8789 },
  { label: "31–40", value: 6825 },
  { label: "41–50", value: 4977 },
  { label: "51–60", value: 3382 },
  { label: "60+", value: 2763 },
];

export const getScamType = (id: string) => scamTypes.find((s) => s.id === id);
export const scamName = (id: string, locale: Locale) => getScamType(id)?.name[locale] ?? id;
