import type { Text } from "@/i18n/config";

// Put the team's real address here. While it is empty, the page doesn't show a fake one.
export const CONTACT_EMAIL = "";

export type InfoPage = {
  title: Text;
  sections: { heading: Text; body: Text[] }[];
};

export const infoPages: Record<string, InfoPage> = {
  about: {
    title: { en: "About KANTOI!", ms: "Tentang KANTOI!", zh: "关于 KANTOI!" },
    sections: [
      {
        heading: { en: "Why we built it", ms: "Kenapa kami membinanya", zh: "我们为什么做这个" },
        body: [
          {
            en: "Scams, fake news and confident-but-wrong AI answers all fool people the same way: we trust before we check. KANTOI! turns checking into a daily 1-minute habit.",
            ms: "Scam, berita palsu dan jawapan AI yang yakin tetapi salah menipu orang dengan cara yang sama: kita percaya sebelum menyemak. KANTOI! menjadikan menyemak tabiat 1 minit setiap hari.",
            zh: "诈骗、假新闻和自信却错误的 AI 答案，骗人的方式都一样：我们先相信、后查证。KANTOI! 把查证变成每天 1 分钟的习惯。",
          },
        ],
      },
      {
        heading: { en: "Meet Kancil", ms: "Kenali Kancil", zh: "认识 Kancil" },
        body: [
          {
            en: "Our mascot is inspired by Sang Kancil, the clever mousedeer of Malay folk tales who always sees through tricks.",
            ms: "Maskot kami diilhamkan daripada Sang Kancil, pelanduk bijak dalam cerita rakyat Melayu yang sentiasa dapat mengesan tipu helah.",
            zh: "我们的吉祥物灵感来自马来民间故事中聪明的小鼷鹿 Sang Kancil，它总能识破诡计。",
          },
        ],
      },
    ],
  },
  privacy: {
    title: { en: "Privacy", ms: "Privasi", zh: "隐私" },
    sections: [
      {
        heading: { en: "Playing without an account", ms: "Bermain tanpa akaun", zh: "不登录游玩" },
        body: [
          {
            en: "Your points, streak and badges are saved only in your own browser.",
            ms: "Mata, streak dan lencana anda disimpan hanya dalam pelayar anda sendiri.",
            zh: "你的分数、连续天数和徽章只保存在你自己的浏览器里。",
          },
        ],
      },
      {
        heading: { en: "Signing in with Google", ms: "Log masuk dengan Google", zh: "用 Google 登录" },
        body: [
          {
            en: "We store your name, email, chosen university and game points to run the Campus League and Family Shield. We never sell your data.",
            ms: "Kami menyimpan nama, e-mel, universiti pilihan dan mata permainan anda untuk Liga Kampus dan Perisai Keluarga. Kami tidak menjual data anda.",
            zh: "我们会保存你的姓名、电邮、所选大学和游戏分数，用于校园联赛和家庭护盾。我们绝不出售你的资料。",
          },
        ],
      },
      {
        heading: { en: "Semak Dulu and the AI scammer", ms: "Semak Dulu dan scammer AI", zh: "Semak Dulu 和 AI 骗子" },
        body: [
          {
            en: "Messages and screenshots you check are sent to Google Gemini to be analysed and are not saved by KANTOI!. Please remove personal details before checking, and never type real passwords or bank details into the game.",
            ms: "Mesej dan tangkapan skrin yang anda semak dihantar ke Google Gemini untuk dianalisis dan tidak disimpan oleh KANTOI!. Sila buang maklumat peribadi sebelum menyemak, dan jangan taip kata laluan atau maklumat bank sebenar dalam permainan.",
            zh: "你检查的信息和截图会发送给 Google Gemini 分析，KANTOI! 不会保存。检查前请删除个人资料，也绝对不要在游戏中输入真实密码或银行资料。",
          },
        ],
      },
    ],
  },
  teachers: {
    title: { en: "For teachers & lecturers", ms: "Untuk guru & pensyarah", zh: "教师与讲师专区" },
    sections: [
      {
        heading: { en: "A 5-minute class activity", ms: "Aktiviti kelas 5 minit", zh: "5 分钟课堂活动" },
        body: [
          {
            en: "1. Show Today's Case on the projector. 2. Let students vote: scam or not? 3. Reveal the answer and discuss the clues. 4. Finish with one AI Bohong! level to talk about checking AI answers.",
            ms: "1. Paparkan Kes Hari Ini di projektor. 2. Biar pelajar mengundi: scam atau tidak? 3. Dedahkan jawapan dan bincang petunjuknya. 4. Akhiri dengan satu tahap AI Bohong! untuk berbincang tentang menyemak jawapan AI.",
            zh: "1. 在投影上展示今日案件。2. 让学生投票：是不是诈骗？3. 公布答案并讨论线索。4. 最后玩一关 AI Bohong!，讨论如何检查 AI 的答案。",
          },
        ],
      },
      {
        heading: { en: "Campus League for your class", ms: "Liga Kampus untuk kelas anda", zh: "让全班参加校园联赛" },
        body: [
          {
            en: "Ask students to sign in and choose your university. Their points add up for your campus every week.",
            ms: "Minta pelajar log masuk dan pilih universiti anda. Mata mereka dikira untuk kampus anda setiap minggu.",
            zh: "请学生登录并选择你们的大学，他们每周的分数都会累计到学校。",
          },
        ],
      },
    ],
  },
  report: {
    title: { en: "How to report a scam", ms: "Cara melapor scam", zh: "如何举报诈骗" },
    sections: [
      {
        heading: { en: "If you already sent money", ms: "Jika anda sudah menghantar wang", zh: "如果你已经转了钱" },
        body: [
          {
            en: "Call the National Scam Response Centre (NSRC) at 997 immediately, then call your bank. The faster you report, the better the chance to stop the transfer.",
            ms: "Hubungi Pusat Respons Scam Kebangsaan (NSRC) di 997 dengan segera, kemudian hubungi bank anda. Lebih cepat anda lapor, lebih tinggi peluang menyekat pindahan.",
            zh: "立即拨打国家诈骗应对中心（NSRC）997，然后联系你的银行。越早举报，越有机会拦截转账。",
          },
          {
            en: "Make a police report at the nearest station and keep screenshots of the chat, account numbers and receipts.",
            ms: "Buat laporan polis di balai terdekat dan simpan tangkapan skrin sembang, nombor akaun dan resit.",
            zh: "到最近的警局报案，并保留聊天截图、户口号码和收据。",
          },
        ],
      },
      {
        heading: { en: "If you only received a suspicious message", ms: "Jika anda hanya menerima mesej mencurigakan", zh: "如果你只是收到可疑信息" },
        body: [
          {
            en: "Don't reply or click links. Block the sender, report it in the app (WhatsApp, Telegram, Facebook), and warn your family.",
            ms: "Jangan balas atau klik pautan. Sekat penghantar, laporkan dalam aplikasi (WhatsApp, Telegram, Facebook), dan beri amaran kepada keluarga.",
            zh: "不要回复或点击链接。封锁发送者，在应用（WhatsApp、Telegram、Facebook）内举报，并提醒家人。",
          },
        ],
      },
    ],
  },
  contact: {
    title: { en: "Contact", ms: "Hubungi", zh: "联系我们" },
    sections: [
      {
        heading: { en: "Say hello", ms: "Hubungi kami", zh: "联系我们" },
        body: [
          {
            en: CONTACT_EMAIL ? `Questions, ideas or a scam we should add to the game? Email us at ${CONTACT_EMAIL}.` : "Questions, ideas or a scam we should add to the game? Tell your teacher, or share it with the KANTOI! team at the Putrajaya Idea Festival 2026.",
            ms: CONTACT_EMAIL ? `Soalan, idea atau scam yang patut kami tambah ke dalam permainan? E-mel kami di ${CONTACT_EMAIL}.` : "Soalan, idea atau scam yang patut kami tambah ke dalam permainan? Beritahu guru anda, atau kongsikan dengan pasukan KANTOI! di Festival Idea Putrajaya 2026.",
            zh: CONTACT_EMAIL ? `有问题、想法，或想让我们加入游戏的骗局？请发电邮至 ${CONTACT_EMAIL}。` : "有问题、想法，或想让我们加入游戏的骗局？告诉你的老师，或在 2026 布城创意节上分享给 KANTOI! 团队。",
          },
        ],
      },
    ],
  },
};
