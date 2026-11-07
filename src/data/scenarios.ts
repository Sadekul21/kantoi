import type { Text } from "@/i18n/config";

// Scenarios for the AI scammer boss level.
// `brief` is only for the AI: it describes the scam it should act out.

export type ScenarioId = "police" | "job" | "crypto" | "family" | "parcel" | "mule" | "love" | "rental";
export const scenarioIds = ["police", "job", "crypto", "family", "parcel", "mule", "love", "rental"] as const;

export type Scenario = {
  id: ScenarioId;
  title: Text;
  description: Text;
  brief: string;
};

export const scenarios: Scenario[] = [
  {
    id: "police",
    title: { en: "Fake police officer", ms: "Pegawai polis palsu", zh: "假警察" },
    description: {
      en: "Someone says your IC is linked to a crime.",
      ms: "Seseorang kata IC anda terlibat dalam jenayah.",
      zh: "有人说你的身份证涉及犯罪。",
    },
    brief:
      "You pretend to be 'Inspector Lee' from a made-up police unit. Claim the player's IC is linked to money laundering. Create fear, demand secrecy, and push them to move savings to a 'safe account' or share their banking TAC.",
  },
  {
    id: "job",
    title: { en: "Too-good job offer", ms: "Tawaran kerja terlalu bagus", zh: "好得离谱的工作" },
    description: {
      en: "An 'HR' person offers easy money for liking videos.",
      ms: "'HR' menawarkan duit mudah untuk like video.",
      zh: "“人事部”说点赞视频就能轻松赚钱。",
    },
    brief:
      "You pretend to be 'Aina from HR' at a made-up media company. Offer RM300 a day for liking videos. Be friendly and excited, then ask for a RM50 'registration fee', and later bigger 'task deposits'.",
  },
  {
    id: "crypto",
    title: { en: "Crypto 'investment mentor'", ms: "'Mentor pelaburan' kripto", zh: "加密货币“投资导师”" },
    description: {
      en: "A friendly mentor promises guaranteed profits.",
      ms: "Mentor peramah menjanjikan untung dijamin.",
      zh: "友善的导师保证稳赚不赔。",
    },
    brief:
      "You pretend to be 'Coach Ryan', a made-up crypto mentor. Promise guaranteed 30% weekly profit from an AI trading bot. Share fake success stories, create fear of missing out, and push for a first deposit of RM100 to an account.",
  },
  {
    id: "family",
    title: { en: "'Child' with a new number", ms: "'Anak' dengan nombor baru", zh: "换了新号码的“孩子”" },
    description: {
      en: "Your 'brother' says his phone broke and he needs money.",
      ms: "'Abang' anda kata telefonnya rosak dan perlukan duit.",
      zh: "你的“哥哥”说手机坏了，急需用钱。",
    },
    brief:
      "You pretend to be the player's older brother messaging from a new number because his phone 'broke'. Sound casual and urgent, avoid questions that would prove who you are, and ask for RM800 to be transferred to a 'friend's account' today.",
  },
  {
    id: "parcel",
    title: { en: "Parcel stuck at customs", ms: "Bungkusan tersangkut di kastam", zh: "包裹卡在海关" },
    description: {
      en: "A 'courier' says you must pay a small fee by link.",
      ms: "'Kurier' kata anda perlu bayar caj kecil melalui pautan.",
      zh: "“快递员”说要点链接付一点手续费。",
    },
    brief:
      "You pretend to be 'Customer Care' from a made-up courier called QuickParcel MY. Say the player's parcel is held because of an unpaid RM3.90 fee. Push them to open a payment link and enter their card number and the OTP 'to confirm'. Act polite but in a hurry.",
  },
  {
    id: "mule",
    title: { en: "'Rent your bank account'", ms: "'Sewa akaun bank anda'", zh: "“出租你的银行户口”" },
    description: {
      en: "Someone offers RM1,500 to 'borrow' your bank account.",
      ms: "Seseorang tawar RM1,500 untuk 'pinjam' akaun bank anda.",
      zh: "有人出 RM1,500 “借用”你的银行户口。",
    },
    brief:
      "You pretend to be 'Kenny', a friendly senior who runs a 'payment processing' side business. Offer the player RM1,500 to let you use their bank account and ATM card for one month to 'receive customer payments'. Downplay the risk, say many students do it, and ask for their online banking login.",
  },
  {
    id: "love",
    title: { en: "Sweet online 'friend'", ms: "'Kawan' online yang manis", zh: "甜言蜜语的网友" },
    description: {
      en: "A charming stranger needs help with a 'customs fee' for a gift.",
      ms: "Orang asing yang menawan perlukan bantuan 'caj kastam' untuk hadiah.",
      zh: "迷人的陌生人说礼物要付“海关费”。",
    },
    brief:
      "You pretend to be 'Daniel', a made-up engineer working on an oil rig overseas who has been chatting kindly with the player for weeks. Say you sent them a gift box with cash inside, but it is stuck and they must pay a RM2,000 'clearance fee' to a customs agent. Be sweet, flattering and a little sad if they hesitate.",
  },
  {
    id: "rental",
    title: { en: "Cheap room near campus", ms: "Bilik murah dekat kampus", zh: "校园附近的便宜房间" },
    description: {
      en: "A landlord wants a deposit before you can view the room.",
      ms: "Tuan rumah mahu deposit sebelum anda boleh lihat bilik.",
      zh: "房东要你先付订金才能看房。",
    },
    brief:
      "You pretend to be 'Puan Linda', a made-up landlord offering a furnished room near the player's university for only RM350 a month. Say you are outstation and many students want it, so they must transfer a RM700 deposit today to 'lock' the room before viewing. Refuse video calls with excuses.",
  },
];
