import type { Text } from "@/i18n/config";

// CASE 03 — Fakta atau Auta?
// Viral-style posts. Some are true (with a real source), some are fake.
// `clues` explains how to tell.

export type FaktaPost = {
  id: string;
  kind: "text" | "photo" | "video";
  source: Text;
  shares: number;
  text: Text;
  isTrue: boolean;
  clues: Text[];
};

export const faktaPosts: FaktaPost[] = [
  {
    id: "rm1000",
    kind: "text",
    source: { en: "Forwarded many times · WhatsApp", ms: "Dimajukan berkali-kali · WhatsApp", zh: "多次转发 · WhatsApp" },
    shares: 12400,
    text: {
      en: "URGENT!! Government gives RM1,000 to every student. Register before midnight via bit.ly/bantuan-pelajar 🎓💰",
      ms: "SEGERA!! Kerajaan beri RM1,000 kepada setiap pelajar. Daftar sebelum tengah malam melalui bit.ly/bantuan-pelajar 🎓💰",
      zh: "紧急！！政府给每位学生 RM1,000。午夜前通过 bit.ly/bantuan-pelajar 登记 🎓💰",
    },
    isTrue: false,
    clues: [
      { en: "Real government aid is announced on official .gov.my websites, not short links.", ms: "Bantuan kerajaan sebenar diumumkan di laman rasmi .gov.my, bukan pautan pendek.", zh: "真正的政府援助会在官方 .gov.my 网站公布，不会用短链接。" },
      { en: "'URGENT' and a midnight deadline are pressure tricks.", ms: "'SEGERA' dan tarikh akhir tengah malam ialah taktik tekanan.", zh: "“紧急”和午夜截止都是施压手段。" },
      { en: "'Forwarded many times' means no one checked the original source.", ms: "'Dimajukan berkali-kali' bermakna tiada siapa semak sumber asal.", zh: "“多次转发”说明没人查过原始来源。" },
    ],
  },
  {
    id: "nsrc997",
    kind: "text",
    source: { en: "Shared by a bank's official page", ms: "Dikongsi oleh halaman rasmi bank", zh: "由银行官方专页分享" },
    shares: 3100,
    text: {
      en: "If you've transferred money to a scammer, call the National Scam Response Centre (NSRC) at 997 as soon as possible.",
      ms: "Jika anda sudah memindahkan wang kepada scammer, hubungi Pusat Respons Scam Kebangsaan (NSRC) di talian 997 secepat mungkin.",
      zh: "如果你已把钱转给骗子，请尽快拨打国家诈骗应对中心（NSRC）997。",
    },
    isTrue: true,
    clues: [
      { en: "997 is the real NSRC hotline, promoted by banks and the government.", ms: "997 ialah talian sebenar NSRC, dipromosikan oleh bank dan kerajaan.", zh: "997 是真正的 NSRC 热线，银行和政府都在宣传。" },
      { en: "It doesn't ask you to click a link or pay anything.", ms: "Ia tidak minta anda klik pautan atau bayar apa-apa.", zh: "它没有要你点击链接或付钱。" },
      { en: "You can confirm it on official bank or government websites.", ms: "Anda boleh sahkan di laman rasmi bank atau kerajaan.", zh: "可以在银行或政府官方网站核实。" },
    ],
  },
  {
    id: "whatsapp-fee",
    kind: "text",
    source: { en: "Forwarded many times · WhatsApp", ms: "Dimajukan berkali-kali · WhatsApp", zh: "多次转发 · WhatsApp" },
    shares: 25800,
    text: {
      en: "From tomorrow WhatsApp will charge RM5 a month! Forward this to 10 contacts and your account stays FREE.",
      ms: "Mulai esok WhatsApp akan caj RM5 sebulan! Majukan mesej ini kepada 10 kenalan dan akaun anda kekal PERCUMA.",
      zh: "从明天起 WhatsApp 每月收费 RM5！把这条信息转发给 10 位联系人，你的账号就能保持免费。",
    },
    isTrue: false,
    clues: [
      { en: "Forwarding a message can't change how an app charges you.", ms: "Memajukan mesej tidak boleh mengubah caj aplikasi.", zh: "转发信息不可能改变应用的收费方式。" },
      { en: "Big changes would be announced by the company itself, not chain messages.", ms: "Perubahan besar akan diumumkan oleh syarikat sendiri, bukan mesej berantai.", zh: "重大变化会由公司自己公布，而不是连锁信息。" },
      { en: "'Forward to 10 people' is the classic sign of a hoax.", ms: "'Majukan kepada 10 orang' ialah tanda klasik berita palsu.", zh: "“转发给 10 个人”是谣言的典型标志。" },
    ],
  },
  {
    id: "scam-losses",
    kind: "text",
    source: { en: "News website · May 2026", ms: "Laman berita · Mei 2026", zh: "新闻网站 · 2026 年 5 月" },
    shares: 1800,
    text: {
      en: "Malaysians lost RM2.77 billion to online scams in 2025, says the Deputy Communications Minister.",
      ms: "Rakyat Malaysia kehilangan RM2.77 bilion akibat scam dalam talian pada 2025, kata Timbalan Menteri Komunikasi.",
      zh: "通讯部副部长表示，马来西亚人在 2025 年因网络诈骗损失 RM27.7 亿。",
    },
    isTrue: true,
    clues: [
      { en: "It names who said it and when.", ms: "Ia menyatakan siapa yang berkata dan bila.", zh: "它说明了是谁、在什么时候说的。" },
      { en: "Several major news outlets reported the same number.", ms: "Beberapa media utama melaporkan angka yang sama.", zh: "多家主要媒体报道了同样的数字。" },
      { en: "No link to click, no request for money.", ms: "Tiada pautan untuk diklik, tiada permintaan wang.", zh: "没有要点击的链接，也没有要钱。" },
    ],
  },
  {
    id: "deepfake-minister",
    kind: "video",
    source: { en: "Sponsored video · Facebook", ms: "Video tajaan · Facebook", zh: "赞助视频 · Facebook" },
    shares: 9600,
    text: {
      en: "VIDEO: A famous minister reveals his secret app — 'I earn RM10,000 a week from home, you can too!'",
      ms: "VIDEO: Menteri terkenal dedahkan aplikasi rahsianya — 'Saya dapat RM10,000 seminggu dari rumah, anda pun boleh!'",
      zh: "视频：知名部长揭秘他的赚钱应用——“我在家每周赚 RM10,000，你也可以！”",
    },
    isTrue: false,
    clues: [
      { en: "Famous faces and voices can be faked with AI (deepfakes).", ms: "Wajah dan suara orang terkenal boleh dipalsukan dengan AI (deepfake).", zh: "名人的脸和声音可以用 AI 伪造（深度伪造）。" },
      { en: "Leaders don't promote get-rich-quick apps in ads.", ms: "Pemimpin tidak mempromosi aplikasi cepat kaya dalam iklan.", zh: "领导人不会在广告里推销快速致富应用。" },
      { en: "Watch for lips that don't match the words and a 'sponsored' label.", ms: "Perhatikan bibir yang tidak sepadan dengan kata-kata dan label 'tajaan'.", zh: "留意嘴型和声音对不上，以及“赞助”标签。" },
    ],
  },
  {
    id: "flood-photo",
    kind: "photo",
    source: { en: "Viral photo · X / Twitter", ms: "Foto tular · X / Twitter", zh: "疯传照片 · X / Twitter" },
    shares: 15200,
    text: {
      en: "BREAKING: Kuala Lumpur city centre completely underwater this morning! Pray for KL 🙏",
      ms: "TERKINI: Pusat bandar Kuala Lumpur tenggelam sepenuhnya pagi ini! Doakan KL 🙏",
      zh: "突发：今早吉隆坡市中心完全被淹！为吉隆坡祈祷 🙏",
    },
    isTrue: false,
    clues: [
      { en: "No news outlet, MetMalaysia or NADMA reported it.", ms: "Tiada media, MetMalaysia atau NADMA melaporkannya.", zh: "没有任何媒体、气象局或国家灾难管理局报道。" },
      { en: "AI images often have odd details: melted windows, strange reflections, blurry signs.", ms: "Imej AI selalunya ada butiran pelik: tingkap cair, pantulan aneh, papan tanda kabur.", zh: "AI 图片常有奇怪细节：融化的窗户、奇怪的倒影、模糊的招牌。" },
      { en: "A reverse image search can show where a photo really came from.", ms: "Carian imej songsang boleh tunjuk asal sebenar sesuatu foto.", zh: "以图搜图可以查出照片真正的来源。" },
    ],
  },
  {
    id: "pisa-reading",
    kind: "text",
    source: { en: "Education news · Dec 2023", ms: "Berita pendidikan · Dis 2023", zh: "教育新闻 · 2023 年 12 月" },
    shares: 900,
    text: {
      en: "Malaysia's reading score in the PISA 2022 test fell to 388, down from 415 in 2018.",
      ms: "Skor membaca Malaysia dalam ujian PISA 2022 turun kepada 388, berbanding 415 pada 2018.",
      zh: "马来西亚在 PISA 2022 测试中的阅读分数降至 388，2018 年为 415。",
    },
    isTrue: true,
    clues: [
      { en: "The numbers match the official OECD PISA results.", ms: "Angka sepadan dengan keputusan rasmi OECD PISA.", zh: "数字与 OECD PISA 官方结果一致。" },
      { en: "It's specific and calm — no 'URGENT' or emojis.", ms: "Ia spesifik dan tenang — tiada 'SEGERA' atau emoji.", zh: "内容具体、语气平静——没有“紧急”或表情符号。" },
      { en: "You can check it on the OECD website.", ms: "Anda boleh semak di laman OECD.", zh: "可以在 OECD 网站查证。" },
    ],
  },
];
