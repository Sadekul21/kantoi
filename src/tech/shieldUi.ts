import type { Locale, Text } from "@/i18n/config";

const t = (en: string, ms: string, zh: string): Text => ({ en, ms, zh });

// Shield Defense hub: the Cyber Fort tower-defence missions in order, with the concept each one teaches.
export const shieldPath: { id: string; concept: Text }[] = [
  { id: "shield-up", concept: t("if + packet.port", "if + packet.port", "if + packet.port") },
  { id: "shield-injection-filter", concept: t("Text signatures, or, false positives", "Tandatangan teks, or, positif palsu", "文本特征、or、误报") },
  { id: "shield-blacklist-flood", concept: t("Lists, in, elif, rate limits", "Senarai, in, elif, had kadar", "列表、in、elif、速率阈值") },
];

const UI = {
  en: { name: "Shield Defense", tagline: "Hold the Line", mode: "Tower defence · Code", story: "Attack waves are racing toward Malaysia's servers. Write real defence scripts, watch every packet hit your shield, and stop the breach — without blocking real customers.", play: "Play Shield Defense", back: "← Tech City map", learn: "You learn", start: "Start", replay: "Replay", missions: "missions", safe: "Fictional, safe simulation — test IP ranges only, never real systems." },
  ms: { name: "Shield Defense", tagline: "Pertahankan Barisan", mode: "Pertahanan menara · Kod", story: "Gelombang serangan meluru ke pelayan Malaysia. Tulis skrip pertahanan sebenar, lihat setiap paket melanggar perisai anda, dan hentikan pencerobohan — tanpa menyekat pelanggan sebenar.", play: "Main Shield Defense", back: "← Peta Bandar Teknologi", learn: "Anda belajar", start: "Mula", replay: "Main semula", missions: "misi", safe: "Simulasi rekaan dan selamat — hanya julat IP ujian, tidak pernah sistem sebenar." },
  zh: { name: "护盾防线", tagline: "守住防线", mode: "塔防 · 编程", story: "攻击波正冲向马来西亚的服务器。编写真正的防御脚本，看着每个数据包撞上你的护盾，阻止入侵——同时不能误拦真实客户。", play: "开始护盾防线", back: "← 科技城地图", learn: "你会学到", start: "开始", replay: "再玩一次", missions: "个任务", safe: "虚构的安全模拟——只使用测试 IP 段，绝不针对真实系统。" },
};
export const getShieldUI = (locale: Locale) => UI[locale];
