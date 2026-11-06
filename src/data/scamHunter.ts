import type { Text } from "@/i18n/config";

// CASE 02 — Scam Hunter
// Each level is a chat on a pretend phone. Some parts of the messages
// are red flags (`flag` explains why). The player taps them, then decides.
// All names and companies are made up on purpose.

export type ScamAction = "reply" | "block" | "verify";

export type MessagePart = { text: Text; flag?: Text };

export type ScamLevel = {
  id: string;
  type: Text;
  sender: Text;
  senderNote: Text;
  app: "WhatsApp" | "SMS" | "Telegram";
  messages: MessagePart[][];
  correctActions: ScamAction[];
  explanation: Text;
};

export const actionLabels: Record<ScamAction, Text> = {
  reply: { en: "Reply & follow", ms: "Balas & ikut", zh: "回复并照做" },
  block: { en: "Block & delete", ms: "Sekat & padam", zh: "封锁并删除" },
  verify: { en: "Verify officially", ms: "Sahkan secara rasmi", zh: "向官方核实" },
};

export const scamLevels: ScamLevel[] = [
  {
    id: "job",
    type: { en: "Job scam", ms: "Scam kerja", zh: "求职诈骗" },
    sender: { en: "Aina — HR, ABC Media", ms: "Aina — HR, ABC Media", zh: "Aina — ABC Media 人事部" },
    senderNote: { en: "+855 number · not in contacts", ms: "Nombor +855 · tiada dalam kenalan", zh: "+855 号码 · 不在通讯录" },
    app: "WhatsApp",
    messages: [
      [
        { text: { en: "Hi! We have a part-time job for students. Just like TikTok videos and ", ms: "Hai! Kami ada kerja sambilan untuk pelajar. Hanya like video TikTok dan ", zh: "你好！我们有给学生的兼职，只要给 TikTok 视频点赞，就能" } },
        {
          text: { en: "earn RM300 a day!", ms: "dapat RM300 sehari!", zh: "一天赚 RM300！" },
          flag: { en: "Too much money for almost no work.", ms: "Terlalu banyak wang untuk kerja yang hampir tiada.", zh: "几乎不用做事却赚太多钱。" },
        },
      ],
      [
        { text: { en: "No interview needed. To start, please pay a ", ms: "Tak perlu temu duga. Untuk mula, sila bayar ", zh: "不用面试。开始前请先付" } },
        {
          text: { en: "RM50 registration fee", ms: "yuran pendaftaran RM50", zh: "RM50 注册费" },
          flag: { en: "Real employers never ask you to pay to get a job.", ms: "Majikan sebenar tidak akan minta bayaran untuk dapat kerja.", zh: "正规雇主不会要你付钱才能工作。" },
        },
        { text: { en: " first.", ms: " dahulu.", zh: "。" } },
      ],
      [
        {
          text: { en: "Only 3 places left, reply within 10 minutes!", ms: "Tinggal 3 tempat sahaja, balas dalam 10 minit!", zh: "只剩 3 个名额，10 分钟内回复！" },
          flag: { en: "Rushing you so you don't have time to think.", ms: "Mendesak supaya anda tiada masa berfikir.", zh: "催你，让你没时间思考。" },
        },
      ],
    ],
    correctActions: ["block", "verify"],
    explanation: {
      en: "This is a classic task scam. They start with small payments to win your trust, then ask for bigger 'deposits'. Never pay to get a job.",
      ms: "Ini scam tugasan yang biasa. Mereka mula dengan bayaran kecil untuk dapat kepercayaan, kemudian minta 'deposit' lebih besar. Jangan bayar untuk dapat kerja.",
      zh: "这是典型的任务诈骗。先给小钱博取信任，再要求更大的“押金”。永远不要为了工作付钱。",
    },
  },
  {
    id: "mule",
    type: { en: "Mule account", ms: "Akaun keldai", zh: "人头户诈骗" },
    sender: { en: "Kak Mira (Easy Money)", ms: "Kak Mira (Duit Mudah)", zh: "Mira 姐（轻松赚钱）" },
    senderNote: { en: "Telegram · joined 3 days ago", ms: "Telegram · sertai 3 hari lalu", zh: "Telegram · 3 天前加入" },
    app: "Telegram",
    messages: [
      [
        { text: { en: "Student need extra cash? ", ms: "Pelajar perlukan duit lebih? ", zh: "学生想多赚点钱吗？" } },
        {
          text: { en: "Rent us your bank account", ms: "Sewakan akaun bank anda kepada kami", zh: "把你的银行户口租给我们" },
          flag: { en: "Letting others use your account makes you part of a crime.", ms: "Membenarkan orang lain guna akaun anda menjadikan anda sebahagian daripada jenayah.", zh: "让别人使用你的户口，你就成了犯罪的一部分。" },
        },
        { text: { en: " and get RM500 every month.", ms: " dan dapat RM500 setiap bulan.", zh: "，每月拿 RM500。" } },
      ],
      [
        { text: { en: "Just send us your ", ms: "Hanya hantar ", zh: "只要把你的" } },
        {
          text: { en: "online banking ID, password and TAC", ms: "ID perbankan dalam talian, kata laluan dan TAC", zh: "网银账号、密码和 TAC 验证码" },
          flag: { en: "No one should ever ask for your password or TAC/OTP.", ms: "Tiada sesiapa patut minta kata laluan atau TAC/OTP anda.", zh: "任何人都不应该向你要密码或 TAC/OTP。" },
        },
        { text: { en: ". ", ms: " anda. ", zh: "发给我们。" } },
        {
          text: { en: "100% legal, don't worry!", ms: "100% sah, jangan risau!", zh: "100% 合法，别担心！" },
          flag: { en: "Saying 'legal' loudly is a sign it isn't.", ms: "Menegaskan 'sah' ialah tanda ia tidak sah.", zh: "一直强调“合法”，往往说明不合法。" },
        },
      ],
    ],
    correctActions: ["block", "verify"],
    explanation: {
      en: "Mule accounts are used to move stolen money. The account owner can be investigated and lose their bank account — even if they 'only rented' it.",
      ms: "Akaun keldai digunakan untuk memindahkan wang curi. Pemilik akaun boleh disiasat dan kehilangan akaun bank — walaupun 'hanya menyewakan'.",
      zh: "人头户被用来转移赃款。户口主人可能被调查、银行户口被冻结——即使他们“只是出租”。",
    },
  },
  {
    id: "rental",
    type: { en: "Rental scam", ms: "Scam sewa rumah", zh: "租房诈骗" },
    sender: { en: "Mr. Tan (room near campus)", ms: "Encik Tan (bilik dekat kampus)", zh: "陈先生（校园附近房间）" },
    senderNote: { en: "From a Facebook post", ms: "Daripada hantaran Facebook", zh: "来自 Facebook 贴文" },
    app: "WhatsApp",
    messages: [
      [
        { text: { en: "Master room 5 min from campus, fully furnished, ", ms: "Bilik utama 5 minit dari kampus, lengkap berperabot, ", zh: "离校园 5 分钟的主人房，家具齐全，" } },
        {
          text: { en: "only RM250 a month!", ms: "hanya RM250 sebulan!", zh: "每月只要 RM250！" },
          flag: { en: "Much cheaper than every other room nearby.", ms: "Jauh lebih murah daripada bilik lain di kawasan itu.", zh: "比附近其他房间便宜太多。" },
        },
      ],
      [
        {
          text: { en: "I'm overseas now, so no viewing.", ms: "Saya di luar negara sekarang, jadi tak boleh tengok bilik.", zh: "我现在在国外，所以不能看房。" },
          flag: { en: "Never pay for a room you or a friend can't see in person.", ms: "Jangan bayar untuk bilik yang anda atau kawan tidak boleh lihat sendiri.", zh: "没亲眼看过的房子，绝对不要付钱。" },
        },
        { text: { en: " ", ms: " ", zh: "" } },
        {
          text: { en: "Transfer the RM750 deposit today", ms: "Pindahkan deposit RM750 hari ini", zh: "今天先转 RM750 押金" },
          flag: { en: "Asking for a big deposit before any contract or key.", ms: "Minta deposit besar sebelum ada perjanjian atau kunci.", zh: "还没有合约或钥匙就要大笔押金。" },
        },
        { text: { en: " to lock the room.", ms: " untuk tempah bilik.", zh: "来保留房间。" } },
      ],
    ],
    correctActions: ["block", "verify"],
    explanation: {
      en: "Rental scammers copy photos of real rooms. Always view the room (or send a friend), meet the owner, and sign a tenancy agreement before paying.",
      ms: "Scammer sewa menyalin foto bilik sebenar. Sentiasa lihat bilik (atau hantar kawan), jumpa pemilik, dan tandatangani perjanjian sewa sebelum bayar.",
      zh: "租房骗子会盗用真实房间的照片。付钱前一定要看房（或请朋友去）、见房东、签租约。",
    },
  },
  {
    id: "parcel",
    type: { en: "Parcel phishing", ms: "Phishing bungkusan", zh: "包裹钓鱼" },
    sender: { en: "QuickParcel MY", ms: "QuickParcel MY", zh: "QuickParcel MY" },
    senderNote: { en: "SMS from an unknown number", ms: "SMS daripada nombor tidak dikenali", zh: "陌生号码发来的短信" },
    app: "SMS",
    messages: [
      [
        { text: { en: "Your parcel is on hold due to an incomplete address. ", ms: "Bungkusan anda ditahan kerana alamat tidak lengkap. ", zh: "您的包裹因地址不完整被扣留。" } },
        {
          text: { en: "Pay RM2.10 to redeliver", ms: "Bayar RM2.10 untuk hantar semula", zh: "支付 RM2.10 重新派送" },
          flag: { en: "A tiny fee is used to steal your card details.", ms: "Bayaran kecil digunakan untuk mencuri maklumat kad anda.", zh: "用小额费用来骗取你的银行卡资料。" },
        },
        { text: { en: ": ", ms: ": ", zh: "：" } },
        {
          text: { en: "quickparcel-my.help/pay", ms: "quickparcel-my.help/pay", zh: "quickparcel-my.help/pay" },
          flag: { en: "Strange web address that isn't the company's real site.", ms: "Alamat laman web pelik yang bukan laman rasmi syarikat.", zh: "奇怪的网址，不是公司的官方网站。" },
        },
      ],
      [
        {
          text: { en: "Parcel will be returned in 12 hours.", ms: "Bungkusan akan dipulangkan dalam 12 jam.", zh: "包裹将在 12 小时内退回。" },
          flag: { en: "A countdown to make you panic.", ms: "Kiraan masa untuk buat anda panik.", zh: "倒计时让你慌张。" },
        },
      ],
    ],
    correctActions: ["block", "verify"],
    explanation: {
      en: "Delivery companies don't ask for payment through random SMS links. Check your order in the official app or website you used to buy.",
      ms: "Syarikat penghantaran tidak minta bayaran melalui pautan SMS rawak. Semak pesanan dalam aplikasi atau laman rasmi tempat anda membeli.",
      zh: "快递公司不会通过随机短信链接收费。请在你购物的官方应用或网站查看订单。",
    },
  },
  {
    id: "police",
    type: { en: "Fake police call (Macau scam)", ms: "Panggilan polis palsu (Macau scam)", zh: "假警察电话（澳门骗局）" },
    sender: { en: "\"Inspector Lee\"", ms: "\"Inspektor Lee\"", zh: "“李督察”" },
    senderNote: { en: "WhatsApp call, then messages", ms: "Panggilan WhatsApp, kemudian mesej", zh: "WhatsApp 来电后发信息" },
    app: "WhatsApp",
    messages: [
      [
        { text: { en: "This is the police. ", ms: "Ini pihak polis. ", zh: "这里是警方。" } },
        {
          text: { en: "Your IC is linked to a money laundering case.", ms: "IC anda dikaitkan dengan kes pengubahan wang haram.", zh: "你的身份证涉及一宗洗钱案。" },
          flag: { en: "Scary claim to make you panic and obey.", ms: "Dakwaan menakutkan supaya anda panik dan ikut.", zh: "用吓人的说法让你恐慌听话。" },
        },
      ],
      [
        {
          text: { en: "Don't tell anyone, it's confidential.", ms: "Jangan beritahu sesiapa, ini sulit.", zh: "不要告诉任何人，这是机密。" },
          flag: { en: "Keeping you away from family who would spot the scam.", ms: "Mengasingkan anda daripada keluarga yang boleh kesan scam.", zh: "让你远离可能识破骗局的家人。" },
        },
        { text: { en: " ", ms: " ", zh: "" } },
        {
          text: { en: "Move your savings to this safe account now.", ms: "Pindahkan simpanan anda ke akaun selamat ini sekarang.", zh: "现在把你的存款转到这个安全户口。" },
          flag: { en: "Real police never ask you to transfer money.", ms: "Polis sebenar tidak pernah minta anda pindahkan wang.", zh: "真正的警察绝不会要你转钱。" },
        },
      ],
    ],
    correctActions: ["block", "verify"],
    explanation: {
      en: "Hang up and call the police station yourself using a number you find on the official website. No real officer asks you to move money or keep secrets.",
      ms: "Letak telefon dan hubungi balai polis sendiri menggunakan nombor dari laman rasmi. Tiada pegawai sebenar minta anda pindah wang atau berahsia.",
      zh: "挂断电话，自己用官方网站上的号码打给警局。真正的警察不会要你转钱或保密。",
    },
  },
  {
    id: "crypto",
    type: { en: "Investment scam", ms: "Scam pelaburan", zh: "投资诈骗" },
    sender: { en: "Crypto Profit VIP Group", ms: "Kumpulan VIP Untung Kripto", zh: "加密货币赚钱 VIP 群" },
    senderNote: { en: "Telegram · 8,412 members", ms: "Telegram · 8,412 ahli", zh: "Telegram · 8,412 名成员" },
    app: "Telegram",
    messages: [
      [
        { text: { en: "Our AI trading bot gives ", ms: "Bot dagangan AI kami memberi ", zh: "我们的 AI 交易机器人每周" } },
        {
          text: { en: "guaranteed 30% profit every week", ms: "untung dijamin 30% setiap minggu", zh: "保证赚 30%" },
          flag: { en: "No real investment can guarantee high profits.", ms: "Tiada pelaburan sebenar boleh menjamin untung tinggi.", zh: "没有真正的投资能保证高回报。" },
        },
        { text: { en: ".", ms: ".", zh: "。" } },
      ],
      [
        {
          text: { en: "Look at these screenshots from happy members!", ms: "Lihat tangkapan skrin ahli yang gembira ini!", zh: "看看这些开心会员的截图！" },
          flag: { en: "Screenshots and 'testimonials' are easy to fake.", ms: "Tangkapan skrin dan 'testimoni' mudah dipalsukan.", zh: "截图和“见证”很容易造假。" },
        },
        { text: { en: " Start with just RM100. ", ms: " Mula dengan RM100 sahaja. ", zh: "只需 RM100 起步。" } },
        {
          text: { en: "You can withdraw after paying a small tax.", ms: "Anda boleh keluarkan wang selepas bayar cukai kecil.", zh: "付一点税就能提款。" },
          flag: { en: "Asking for fees before you can withdraw is a trap.", ms: "Minta bayaran sebelum boleh keluarkan wang ialah perangkap.", zh: "要先付费才能提款就是陷阱。" },
        },
      ],
    ],
    correctActions: ["block", "verify"],
    explanation: {
      en: "Fake platforms show fake profits so you invest more. Before investing, check that the company is licensed on the Securities Commission Malaysia website.",
      ms: "Platform palsu menunjukkan untung palsu supaya anda melabur lebih. Sebelum melabur, semak syarikat itu berlesen di laman Suruhanjaya Sekuriti Malaysia.",
      zh: "假平台显示假盈利，诱你投入更多。投资前请到马来西亚证券委员会官网查证公司是否持牌。",
    },
  },
];
