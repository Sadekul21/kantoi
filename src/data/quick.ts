import type { Text } from "@/i18n/config";

// Quick "Scam or not?" questions.
// Used for Today's Case and for Family Shield challenges.
// Includes real-looking safe messages too, so people don't just click "scam" every time.

export type QuickQuestion = {
  id: string;
  from: Text;
  text: Text;
  isScam: boolean;
  why: Text;
};

export const quickQuestions: QuickQuestion[] = [
  {
    id: "tiktok-job",
    from: { en: "Unknown number", ms: "Nombor tidak dikenali", zh: "陌生号码" },
    text: {
      en: "Part-time job for students! Just like TikTok videos and earn RM300 a day. Pay RM50 registration first.",
      ms: "Kerja sambilan untuk pelajar! Hanya like video TikTok dan dapat RM300 sehari. Bayar pendaftaran RM50 dahulu.",
      zh: "学生兼职！只要给 TikTok 视频点赞，一天赚 RM300。先付 RM50 注册费。",
    },
    isScam: true,
    why: {
      en: "Real jobs never ask you to pay first, and RM300 a day for 'likes' is far too good to be true.",
      ms: "Kerja sebenar tidak minta bayaran dahulu, dan RM300 sehari untuk 'like' terlalu bagus untuk jadi benar.",
      zh: "正规工作不会先要你付钱，点赞一天赚 RM300 好得不像真的。",
    },
  },
  {
    id: "bank-otp-warning",
    from: { en: "Your bank (saved contact)", ms: "Bank anda (kenalan disimpan)", zh: "你的银行（已存联系人）" },
    text: {
      en: "Reminder: we will NEVER ask for your TAC, OTP or password by phone, SMS or WhatsApp. Don't share them with anyone.",
      ms: "Peringatan: kami TIDAK AKAN minta TAC, OTP atau kata laluan anda melalui telefon, SMS atau WhatsApp. Jangan kongsi dengan sesiapa.",
      zh: "提醒：我们绝不会通过电话、短信或 WhatsApp 索取你的 TAC、OTP 或密码。请勿与任何人分享。",
    },
    isScam: false,
    why: {
      en: "This message gives safety advice and asks for nothing — no link, no money, no codes.",
      ms: "Mesej ini memberi nasihat keselamatan dan tidak minta apa-apa — tiada pautan, wang atau kod.",
      zh: "这条信息只是安全提醒，没有要求任何东西——没有链接、没有钱、没有验证码。",
    },
  },
  {
    id: "parcel-fee",
    from: { en: "SMS · unknown number", ms: "SMS · nombor tidak dikenali", zh: "短信 · 陌生号码" },
    text: {
      en: "Your parcel is on hold. Pay RM2.10 to redeliver at quickparcel-my.help/pay within 12 hours.",
      ms: "Bungkusan anda ditahan. Bayar RM2.10 untuk hantar semula di quickparcel-my.help/pay dalam 12 jam.",
      zh: "您的包裹被扣留。请在 12 小时内到 quickparcel-my.help/pay 支付 RM2.10 重新派送。",
    },
    isScam: true,
    why: {
      en: "A tiny fee + a strange link + a deadline = phishing to steal your card details.",
      ms: "Bayaran kecil + pautan pelik + tarikh akhir = phishing untuk curi maklumat kad.",
      zh: "小额费用 + 奇怪链接 + 截止时间 = 骗取银行卡资料的钓鱼信息。",
    },
  },
  {
    id: "order-shipped",
    from: { en: "Shopping app notification", ms: "Notifikasi aplikasi beli-belah", zh: "购物应用通知" },
    text: {
      en: "Your order #48213 has been shipped. Track it anytime in the app under 'My Purchases'.",
      ms: "Pesanan #48213 anda telah dihantar. Jejak bila-bila masa dalam aplikasi di bawah 'Pembelian Saya'.",
      zh: "你的订单 #48213 已发货，可随时在应用的“我的购买”中查看。",
    },
    isScam: false,
    why: {
      en: "It comes inside the app you used, asks for no payment, and tells you to check in the app itself.",
      ms: "Ia datang dalam aplikasi yang anda guna, tidak minta bayaran, dan suruh semak dalam aplikasi itu sendiri.",
      zh: "通知来自你用过的应用，没有要求付款，还叫你在应用里查看。",
    },
  },
  {
    id: "police-safe-account",
    from: { en: "\"Police officer\" on WhatsApp", ms: "\"Pegawai polis\" di WhatsApp", zh: "WhatsApp 上的“警官”" },
    text: {
      en: "Your IC is involved in a money laundering case. Move your savings to a safe account now and tell no one.",
      ms: "IC anda terlibat dalam kes pengubahan wang haram. Pindahkan simpanan ke akaun selamat sekarang dan jangan beritahu sesiapa.",
      zh: "你的身份证涉及洗钱案。现在把存款转到安全户口，不要告诉任何人。",
    },
    isScam: true,
    why: {
      en: "Real police never ask you to move money or keep it secret. Hang up and call the station yourself.",
      ms: "Polis sebenar tidak pernah minta anda pindah wang atau berahsia. Letak telefon dan hubungi balai sendiri.",
      zh: "真正的警察绝不会要你转钱或保密。挂断电话，自己打给警局。",
    },
  },
  {
    id: "class-cancelled",
    from: { en: "Your lecturer (class group)", ms: "Pensyarah anda (kumpulan kelas)", zh: "你的讲师（班级群）" },
    text: {
      en: "Good morning everyone, today's 10am class is moved to Room B204. Please bring your lab notes.",
      ms: "Selamat pagi semua, kelas jam 10 pagi ini dipindahkan ke Bilik B204. Sila bawa nota makmal.",
      zh: "大家早安，今天早上 10 点的课改到 B204 教室，请带实验笔记。",
    },
    isScam: false,
    why: {
      en: "It's from a known group, matches normal class info, and asks for nothing risky.",
      ms: "Ia daripada kumpulan dikenali, sepadan dengan maklumat kelas biasa, dan tidak minta apa-apa yang berisiko.",
      zh: "来自熟悉的群组，内容是正常的上课信息，没有要求任何有风险的东西。",
    },
  },
  {
    id: "rent-account",
    from: { en: "Telegram stranger", ms: "Orang asing di Telegram", zh: "Telegram 陌生人" },
    text: {
      en: "Rent us your bank account for RM500 a month. Just send your online banking login. 100% legal!",
      ms: "Sewakan akaun bank anda kepada kami untuk RM500 sebulan. Hanya hantar log masuk perbankan. 100% sah!",
      zh: "每月 RM500 租你的银行户口，只要发网银登录资料。100% 合法！",
    },
    isScam: true,
    why: {
      en: "This makes you a 'money mule'. Your account can be frozen and you can be investigated.",
      ms: "Ini menjadikan anda 'akaun keldai'. Akaun anda boleh dibekukan dan anda boleh disiasat.",
      zh: "这会让你成为“人头户”，户口可能被冻结，你也可能被调查。",
    },
  },
  {
    id: "crypto-guarantee",
    from: { en: "Investment group", ms: "Kumpulan pelaburan", zh: "投资群" },
    text: {
      en: "Our AI bot guarantees 30% profit every week! Start with RM100 and see screenshots from happy members.",
      ms: "Bot AI kami menjamin untung 30% setiap minggu! Mula dengan RM100 dan lihat tangkapan skrin ahli yang gembira.",
      zh: "我们的 AI 机器人保证每周赚 30%！RM100 起步，看看开心会员的截图。",
    },
    isScam: true,
    why: {
      en: "No real investment guarantees big profits. Check licences on the Securities Commission website.",
      ms: "Tiada pelaburan sebenar menjamin untung besar. Semak lesen di laman Suruhanjaya Sekuriti.",
      zh: "没有真正的投资能保证高回报。请到证券委员会网站查证执照。",
    },
  },
  {
    id: "family-new-number",
    from: { en: "Unknown number", ms: "Nombor tidak dikenali", zh: "陌生号码" },
    text: {
      en: "Hi Mak, this is my new number, my phone broke. Can you transfer RM800 to my friend's account? Urgent, I'll explain later.",
      ms: "Hai Mak, ini nombor baru saya, telefon rosak. Boleh pindahkan RM800 ke akaun kawan saya? Segera, nanti saya terangkan.",
      zh: "妈，这是我的新号码，手机坏了。可以转 RM800 到我朋友的户口吗？很急，之后再解释。",
    },
    isScam: true,
    why: {
      en: "Call your child on their OLD number or ask a question only they know before sending any money.",
      ms: "Hubungi anak anda di nombor LAMA atau tanya soalan yang hanya mereka tahu sebelum hantar wang.",
      zh: "转钱前，先打孩子的旧号码，或问一个只有他们知道答案的问题。",
    },
  },
  {
    id: "official-site",
    from: { en: "Government portal (typed by you)", ms: "Portal kerajaan (anda taip sendiri)", zh: "政府网站（你自己输入网址）" },
    text: {
      en: "You typed the agency's .gov.my address yourself. The page explains the aid programme and how to apply in person.",
      ms: "Anda menaip alamat .gov.my agensi itu sendiri. Laman menerangkan program bantuan dan cara memohon secara bersemuka.",
      zh: "你自己输入了政府机构的 .gov.my 网址，页面说明了援助计划以及如何亲自申请。",
    },
    isScam: false,
    why: {
      en: "Typing the official address yourself (not clicking a forwarded link) is the safest way to check.",
      ms: "Menaip alamat rasmi sendiri (bukan klik pautan yang dimajukan) ialah cara paling selamat untuk menyemak.",
      zh: "自己输入官方网址（而不是点击转发来的链接）是最安全的查证方式。",
    },
  },
];

// Today's case: the same question for everyone on the same day.
export function getDailyQuestion(dateKey: string) {
  let hash = 0;
  for (const char of dateKey) hash = (hash * 31 + char.charCodeAt(0)) % 100000;
  return quickQuestions[hash % quickQuestions.length];
}

// "2026-11-07" in Malaysia time, so the daily case changes at midnight MYT.
export function todayKey() {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kuala_Lumpur" });
}
