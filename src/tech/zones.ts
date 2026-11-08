import type { Text } from "@/i18n/config";
import type { DistrictId } from "./types";

// The five Tech City zones. One ZoneLanding component is styled from this config.

const t = (en: string, ms: string, zh: string): Text => ({ en, ms, zh });

export type Zone = {
  id: DistrictId;
  emoji: string;
  name: Text;
  domain: Text; // the real-world field this zone teaches
  tagline: Text;
  guide: { name: string; emoji: string; role: Text };
  story: Text; // short intro story shown on the zone page
  welcome: Text; // the guide's first line
  colors: { card: string; soft: string; accent: string; tab: string };
  door: { x: number; y: number }; // where the agent walks to on the city map, in %
  hotspot: { x: number; y: number; w: number; h: number }; // clickable building area on the city image, in %
  banner: string; // district banner image (cropped from the city art)
};

export const zones: Zone[] = [
  {
    id: "code",
    emoji: "💻",
    name: t("Code Core", "Teras Kod", "代码核心"),
    domain: t("Computer Science & Engineering", "Sains & Kejuruteraan Komputer", "计算机科学与工程"),
    tagline: t("Think like a computer scientist: programming, logic, algorithms, data structures, the web, Git and APIs.", "Berfikir seperti saintis komputer: pengaturcaraan, logik, algoritma, struktur data, web, Git dan API.", "像计算机科学家一样思考：编程、逻辑、算法、数据结构、网络、Git 和 API。"),
    guide: { name: "Dr. Hana", emoji: "👩🏽‍💻", role: t("Principal Engineer, Code Core", "Jurutera Utama, Teras Kod", "代码核心首席工程师") },
    story: t(
      "Code Core is a city of living machines that only obey exact instructions. Its robots are stuck, its doors are locked, and its systems need engineers who can think step by step.",
      "Teras Kod ialah bandar mesin hidup yang hanya patuh pada arahan tepat. Robotnya tersekat, pintunya berkunci, dan sistemnya perlukan jurutera yang boleh berfikir langkah demi langkah.",
      "代码核心是一座由“活机器”组成的城市，它们只听精确的指令。机器人被困、门被锁住，这里需要会一步步思考的工程师。",
    ),
    welcome: t("Hi! Every app you love started as small steps like these. Write code, break it, fix it — that's how engineers grow.", "Hai! Setiap aplikasi yang anda suka bermula dengan langkah kecil seperti ini. Tulis kod, rosakkan, baiki — begitulah jurutera berkembang.", "你好！你喜欢的每个 App 都是从这样的小步骤开始的。写代码、弄坏它、修好它——工程师就是这样成长的。"),
    colors: { card: "bg-gradient-to-br from-[#312E81] via-[#4C1D95] to-[#1D4ED8] text-white", soft: "text-[#DDD6FE]", accent: "#818CF8", tab: "bg-[#4338CA] text-white" },
    door: { x: 22, y: 47 },
    hotspot: { x: 3, y: 24, w: 24, h: 26 },
    banner: "/tech/code.webp",
  },
  {
    id: "cyber",
    emoji: "🛡️",
    name: t("Cyber Fort", "Kubu Siber", "网络安全堡垒"),
    domain: t("Cybersecurity", "Keselamatan Siber", "网络安全"),
    tagline: t("Defend people and systems: phishing, passwords, firewalls, SOC and encryption.", "Lindungi manusia dan sistem: phishing, kata laluan, firewall, SOC dan penyulitan.", "保护人和系统：钓鱼、密码、防火墙、安全运营中心和加密。"),
    guide: { name: "Captain Aida", emoji: "👮🏻‍♀️", role: t("SOC Lead, Cyber Fort", "Ketua SOC, Kubu Siber", "网络安全堡垒 SOC 主管") },
    story: t(
      "Cyber Fort is Malaysia's defence control centre. Alarms flash day and night: scam links, weak passwords, open ports. Every defender here started exactly where you are.",
      "Kubu Siber ialah pusat kawalan pertahanan Malaysia. Penggera berkelip siang dan malam: pautan scam, kata laluan lemah, port terbuka. Setiap pembela di sini bermula di tempat anda sekarang.",
      "网络安全堡垒是马来西亚的防御控制中心。警报日夜闪烁：诈骗链接、弱密码、开放端口。这里每位防御者都是从你现在的位置起步的。",
    ),
    welcome: t("Agent, the alarms never sleep here. Every ticket is a real attack pattern — learn to stop it before it stops us.", "Ejen, penggera di sini tak pernah tidur. Setiap tiket ialah corak serangan sebenar — belajar menghentikannya sebelum ia menghentikan kita.", "特工，这里的警报从不停歇。每张工单都是真实的攻击模式——在它打倒我们之前学会阻止它。"),
    colors: { card: "bg-gradient-to-br from-[#0B1A33] via-[#0F3D3E] to-[#14532D] text-white", soft: "text-[#C8F7E3]", accent: "#34D399", tab: "bg-[#0F3D3E] text-white" },
    door: { x: 36, y: 39 },
    hotspot: { x: 25, y: 12, w: 21, h: 26 },
    banner: "/tech/cyber.webp",
  },
  {
    id: "data",
    emoji: "📊",
    name: t("Data Port", "Pelabuhan Data", "数据港"),
    domain: t("Data Science & Analytics", "Sains Data & Analitik", "数据科学与分析"),
    tagline: t("Turn messy numbers into smart decisions: charts, cleaning, SQL, A/B tests and machine learning.", "Tukar nombor bersepah kepada keputusan bijak: carta, pembersihan, SQL, ujian A/B dan pembelajaran mesin.", "把杂乱的数字变成聪明的决策：图表、清洗、SQL、A/B 测试和机器学习。"),
    guide: { name: "Encik Ravi", emoji: "👨🏾‍💼", role: t("Head of Analytics, Data Port", "Ketua Analitik, Pelabuhan Data", "数据港分析主管") },
    story: t(
      "Ships full of data dock here every hour — sales, surveys, sensors. Most of it is messy. Data detectives clean it, question it and turn it into decisions people can trust.",
      "Kapal penuh data berlabuh di sini setiap jam — jualan, tinjauan, sensor. Kebanyakannya bersepah. Detektif data membersihkan, mempersoalkan dan menukarkannya kepada keputusan yang boleh dipercayai.",
      "每小时都有满载数据的船靠港——销售、问卷、传感器。大多杂乱无章。数据侦探负责清洗、质疑，并把它变成可信的决策。",
    ),
    welcome: t("Welcome to the port! Numbers arrive here messy every day. Turn them into decisions people can trust.", "Selamat datang ke pelabuhan! Nombor tiba di sini bersepah setiap hari. Tukarkannya menjadi keputusan yang boleh dipercayai.", "欢迎来到数据港！每天到这里的数字都乱七八糟。把它们变成大家信得过的决策。"),
    colors: { card: "bg-gradient-to-br from-[#0E7490] via-[#0891B2] to-[#CA8A04] text-white", soft: "text-[#E0F7FA]", accent: "#FBBF24", tab: "bg-[#0E7490] text-white" },
    door: { x: 68, y: 44 },
    hotspot: { x: 57, y: 19, w: 25, h: 26 },
    banner: "/tech/data.webp",
  },
  {
    id: "ai",
    emoji: "🧠",
    name: t("AI Nexus", "Nexus AI", "AI 枢纽"),
    domain: t("Artificial Intelligence", "Kecerdasan Buatan", "人工智能"),
    tagline: t("Train models, test them fairly and build AI apps: from the maths behind AI to LLMs and agents.", "Latih model, uji dengan adil dan bina aplikasi AI: daripada matematik di sebalik AI hingga LLM dan ejen.", "训练模型、公平测试并构建 AI 应用：从 AI 背后的数学到大语言模型和智能体。"),
    guide: { name: "Prof. Mei Lin", emoji: "👩🏻‍🔬", role: t("Research Lead, AI Nexus", "Ketua Penyelidikan, Nexus AI", "AI 枢纽研究主管") },
    story: t(
      "AI Nexus is a research lab where machines learn from examples. Its models are powerful but make confident mistakes — the lab needs people who understand how they really work.",
      "Nexus AI ialah makmal penyelidikan di mana mesin belajar daripada contoh. Modelnya berkuasa tetapi membuat kesilapan dengan yakin — makmal perlukan orang yang faham cara ia sebenarnya berfungsi.",
      "AI 枢纽是一座让机器从例子中学习的研究实验室。这里的模型很强大，却会自信地犯错——实验室需要真正懂它们原理的人。",
    ),
    welcome: t("Welcome to the lab. AI isn't magic — it's maths, data and careful testing. Let's build it the right way.", "Selamat datang ke makmal. AI bukan magik — ia matematik, data dan ujian teliti. Mari bina dengan cara yang betul.", "欢迎来到实验室。AI 不是魔法——它是数学、数据和严谨的测试。让我们用正确的方式构建它。"),
    colors: { card: "bg-gradient-to-br from-[#1E1B4B] via-[#5B21B6] to-[#0891B2] text-white", soft: "text-[#E0E7FF]", accent: "#A78BFA", tab: "bg-[#5B21B6] text-white" },
    door: { x: 31, y: 74 },
    hotspot: { x: 9, y: 48, w: 32, h: 33 },
    banner: "/tech/ai.webp",
  },
  {
    id: "harbor",
    emoji: "🏗️",
    name: t("Tech Harbor", "Pelabuhan Teknologi", "科技港湾"),
    domain: t("IT Infrastructure & Cloud", "Infrastruktur IT & Awan", "IT 基础设施与云"),
    tagline: t("Build what everything runs on: hardware, operating systems, networks, cloud and DevOps.", "Bina asas semua sistem: perkakasan, sistem pengendalian, rangkaian, awan dan DevOps.", "搭建一切运行的基础：硬件、操作系统、网络、云和 DevOps。"),
    guide: { name: "Kak Siti", emoji: "👷🏽‍♀️", role: t("Infrastructure Lead, Tech Harbor", "Ketua Infrastruktur, Pelabuhan Teknologi", "科技港湾基础设施主管") },
    story: t(
      "Tech Harbor keeps the whole city running: servers, cables, Wi-Fi and cloud. When it goes down, everything stops. Builders here make systems that stay up.",
      "Pelabuhan Teknologi memastikan seluruh bandar terus berjalan: pelayan, kabel, Wi-Fi dan awan. Bila ia rosak, semuanya terhenti. Pembina di sini membuat sistem yang terus hidup.",
      "科技港湾让整座城市保持运转：服务器、线缆、Wi-Fi 和云。它一宕机，一切都会停下。这里的建造者打造永不掉线的系统。",
    ),
    welcome: t("Every website needs a machine somewhere. Learn to build, connect and look after those machines.", "Setiap laman web perlukan mesin di suatu tempat. Belajar membina, menyambung dan menjaga mesin itu.", "每个网站背后都有一台机器。学会搭建、连接并照顾好这些机器。"),
    colors: { card: "bg-gradient-to-br from-[#0C4A6E] via-[#0F766E] to-[#475569] text-white", soft: "text-[#E0F2FE]", accent: "#38BDF8", tab: "bg-[#0C4A6E] text-white" },
    door: { x: 80, y: 77 },
    hotspot: { x: 60, y: 52, w: 38, h: 34 },
    banner: "/tech/harbor.webp",
  },
];

export const getZone = (id: string) => zones.find((z) => z.id === id);
