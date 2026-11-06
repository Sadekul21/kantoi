import type { Text } from "@/i18n/config";

// Scenarios for the AI scammer boss level.
// `brief` is only for the AI: it describes the scam it should act out.

export type ScenarioId = "police" | "job" | "crypto" | "family";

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
];
