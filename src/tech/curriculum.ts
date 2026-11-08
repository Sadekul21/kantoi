import type { Text } from "@/i18n/config";
import type { DistrictId, Tier } from "./types";

// What each zone teaches, stage by stage. Level 0 = orientation, Levels 1–4 = modules.
// missionIds: [] means the module is planned but not built yet ("Coming soon").
// Subtopics are the standard topic names used in syllabuses, kept in English like most CS courses.

const t = (en: string, ms: string, zh: string): Text => ({ en, ms, zh });

export type Module = { level: 0 | 1 | 2 | 3 | 4; title: Text; subtopics: string[]; missionIds: string[] };
export type Stage = { tier: Tier; levels: Module[] };

const orientation = (subtopics: string[], missionIds: string[] = []): Module => ({ level: 0, title: t("Orientation", "Orientasi", "入门导览"), subtopics, missionIds });
const m = (level: 1 | 2 | 3 | 4, title: Text, subtopics: string[], missionIds: string[] = []): Module => ({ level, title, subtopics, missionIds });

export const curriculum: Record<DistrictId, Stage[]> = {
  code: [
    {
      tier: 0,
      levels: [
        orientation(["Meet your bot", "Commands & sequence", "Run, watch, fix"], ["bot-boot-camp"]),
        m(1, t("Computer Fundamentals", "Asas Komputer", "计算机基础"), ["Binary & bits", "Input → process → output", "Instructions & control", "Logic in machines"], ["escape-logic-lab", "binary-lights"]),
        m(2, t("Programming Fundamentals", "Asas Pengaturcaraan", "编程基础"), ["Loops (repeat)", "Patterns", "Variables", "Debugging"], ["loop-factory"]),
        m(3, t("Computational Thinking", "Pemikiran Komputasional", "计算思维"), ["Boolean logic", "Decomposition", "Abstraction", "Algorithms"], ["logic-gate-lab"]),
        m(4, t("Computing Foundations", "Asas Pengkomputeran", "计算基础"), ["Data representation", "Hardware vs software", "Networks basics", "Digital citizenship"]),
      ],
    },
    {
      tier: 1,
      levels: [
        orientation(["Text-based code", "Reading errors", "Version your work"]),
        m(1, t("Core Programming", "Pengaturcaraan Teras", "核心编程"), ["Conditionals & loops", "Functions", "Tracing & debugging", "Sorting algorithms"], ["smart-bot", "debug-desk", "sorting-machine"]),
        m(2, t("Software Development", "Pembangunan Perisian", "软件开发"), ["How the web works", "HTTP & status codes", "Front end vs back end", "Testing basics"], ["how-the-web-works"]),
        m(3, t("Computer Systems", "Sistem Komputer", "计算机系统"), ["CPU & memory", "Operating systems", "Processes & threads", "Compilers vs interpreters"]),
        m(4, t("Software Engineering", "Kejuruteraan Perisian", "软件工程"), ["Requirements", "Agile & Scrum", "UML basics", "Code quality"]),
      ],
    },
    {
      tier: 2,
      levels: [
        orientation(["Interview mindset", "Reading docs", "Professional workflow"]),
        m(1, t("Advanced CS", "Sains Komputer Lanjutan", "高级计算机科学"), ["Big-O analysis", "Binary search", "Stacks, queues, hash maps", "Trees & tries"], ["big-o-race", "data-structures-desk"]),
        m(2, t("Software Architecture", "Seni Bina Perisian", "软件架构"), ["REST API design", "Status codes & auth", "Monolith vs microservices", "Caching"], ["api-builder"]),
        m(3, t("Advanced Engineering", "Kejuruteraan Lanjutan", "高级工程"), ["Git workflow", "Code review", "CI/CD", "Secure coding"], ["git-code-review"]),
        m(4, t("Research & Professional Dev", "Penyelidikan & Pembangunan Profesional", "研究与职业发展"), ["Reading papers", "Open source", "Portfolio & GitHub", "Tech ethics"]),
      ],
    },
  ],
  cyber: [
    {
      tier: 0,
      levels: [
        orientation(["What attackers want", "Your digital footprint", "Safe simulations only"]),
        m(1, t("Computer Fundamentals", "Asas Komputer", "计算机基础"), ["Devices & data", "Files & permissions", "Updates & patches"]),
        m(2, t("Networking Fundamentals", "Asas Rangkaian", "网络基础"), ["IP addresses", "Wi-Fi safety", "How the internet routes data"]),
        m(3, t("Security Fundamentals", "Asas Keselamatan", "安全基础"), ["Strong passwords & MFA", "Encryption basics", "Caesar & brute force"], ["password-forge", "secret-codes"]),
        m(4, t("Cyber Threat Awareness", "Kesedaran Ancaman Siber", "网络威胁意识"), ["Phishing", "Fake links & domains", "Scam red flags"], ["phishing-attack", "phishing-patrol", "link-inspector"]),
      ],
    },
    {
      tier: 1,
      levels: [
        orientation(["The CIA triad", "Blue team vs red team", "Ethics & the law"]),
        m(1, t("Linux & Networking", "Linux & Rangkaian", "Linux 与网络"), ["Ports & services", "Firewall rules", "Log reading", "Linux basics"], ["port-patrol", "firewall-builder"]),
        m(2, t("Web & App Security", "Keselamatan Web & Aplikasi", "Web 与应用安全"), ["OWASP Top 10", "Input validation", "Sessions & cookies"]),
        m(3, t("Security Testing (authorized labs)", "Ujian Keselamatan (makmal dibenarkan)", "安全测试（授权实验）"), ["Scope & permission", "Vulnerability scanning", "Reporting findings"]),
        m(4, t("Defensive Security", "Keselamatan Pertahanan", "防御安全"), ["Social engineering defence", "CIA triad in practice", "Incident basics"], ["social-engineering", "cia-triad"]),
      ],
    },
    {
      tier: 2,
      levels: [
        orientation(["SOC career paths", "Frameworks (NIST)", "Writing for executives"]),
        m(1, t("Advanced Offensive (methodology only)", "Ofensif Lanjutan (metodologi sahaja)", "高级攻击（仅方法论）"), ["Kill chain", "Threat intelligence", "Responsible disclosure"]),
        m(2, t("Advanced Defensive", "Pertahanan Lanjutan", "高级防御"), ["SOC log hunting", "Incident response", "Secure code review"], ["soc-log-hunt", "login-audit"]),
        m(3, t("Security Engineering", "Kejuruteraan Keselamatan", "安全工程"), ["Hashing & salting", "Key management", "Zero trust"], ["crypto-vault"]),
        m(4, t("Research & Governance", "Penyelidikan & Tadbir Urus", "研究与治理"), ["Threat modelling (STRIDE)", "Risk rating", "PDPA & compliance"], ["threat-model"]),
      ],
    },
  ],
  data: [
    {
      tier: 0,
      levels: [
        orientation(["Questions before numbers", "Where data comes from", "Fair vs misleading"]),
        m(1, t("Math Foundations", "Asas Matematik", "数学基础"), ["Mean, median, mode", "Percentages", "Probability"], ["average-hunter", "probability-arcade"]),
        m(2, t("Programming Foundations", "Asas Pengaturcaraan", "编程基础"), ["Variables & lists", "Loops over data", "Spreadsheets vs code"]),
        m(3, t("Data Fundamentals", "Asas Data", "数据基础"), ["Data types", "Tables & records", "Spotting bad data"], ["missing-numbers", "data-detective"]),
        m(4, t("Analysis Basics", "Asas Analisis", "分析基础"), ["Choosing charts", "Reading graphs", "Telling a data story"], ["chart-chooser"]),
      ],
    },
    {
      tier: 1,
      levels: [
        orientation(["The analytics workflow", "Clean → explore → explain", "Tools of the trade"]),
        m(1, t("Python for DS", "Python untuk Sains Data", "用于数据科学的 Python"), ["pandas DataFrames", "Filtering & grouping", "Notebooks"]),
        m(2, t("Data Analytics", "Analitik Data", "数据分析"), ["Data cleaning", "Spreadsheet formulas", "SQL SELECT & WHERE"], ["data-cleaning", "spreadsheet-pro", "query-workshop"]),
        m(3, t("Statistics & Modeling", "Statistik & Pemodelan", "统计与建模"), ["Correlation vs causation", "Distributions", "Linear regression"], ["correlation-check"]),
        m(4, t("Visualization & ML", "Visualisasi & ML", "可视化与机器学习"), ["Dashboards", "Classification intro", "Train/test split"]),
      ],
    },
    {
      tier: 2,
      levels: [
        orientation(["Analyst vs scientist vs engineer", "Stakeholders", "Data ethics"]),
        m(1, t("Advanced Statistics", "Statistik Lanjutan", "高级统计"), ["A/B testing", "p-values & significance", "Sample size"], ["ab-test-decision"]),
        m(2, t("Advanced DS", "Sains Data Lanjutan", "高级数据科学"), ["ML pipeline", "Feature engineering", "Model evaluation"], ["ml-pipeline"]),
        m(3, t("Data Engineering", "Kejuruteraan Data", "数据工程"), ["SQL joins", "ETL", "Data warehouses"], ["sql-analyst"]),
        m(4, t("Production & BI", "Produksi & BI", "生产与商业智能"), ["KPIs", "GROUP BY reporting", "Monitoring data quality"], ["kpi-dashboard"]),
      ],
    },
  ],
  ai: [
    {
      tier: 0,
      levels: [
        orientation(["What AI is (and isn't)", "AI around you", "Spotting AI mistakes"]),
        m(1, t("Math for AI", "Matematik untuk AI", "AI 数学"), ["Patterns & sequences", "Graphs & coordinates", "Chance & averages"]),
        m(2, t("Programming for AI", "Pengaturcaraan untuk AI", "AI 编程"), ["Lists & loops", "If-rules vs learning", "Block coding"]),
        m(3, t("AI Fundamentals", "Asas AI", "AI 基础"), ["Training data", "Classification", "k-nearest neighbours", "Overfitting"], ["train-smart-robot"]),
        m(4, t("AI Foundations", "Asas Kukuh AI", "AI 根基"), ["Prompts", "Hallucinations", "Responsible use"]),
      ],
    },
    {
      tier: 1,
      levels: [
        orientation(["The ML workflow", "Datasets", "Evaluation first"]),
        m(1, t("Machine Learning", "Pembelajaran Mesin", "机器学习"), ["Regression", "Decision trees", "Overfitting", "Accuracy vs recall"]),
        m(2, t("Deep Learning", "Pembelajaran Mendalam", "深度学习"), ["Neurons & layers", "Gradient descent", "CNN basics"]),
        m(3, t("Generative AI", "AI Generatif", "生成式 AI"), ["Tokens & embeddings", "Prompt engineering", "Image generation basics"]),
        m(4, t("AI App Development", "Pembangunan Aplikasi AI", "AI 应用开发"), ["Calling AI APIs", "Safety filters", "UX for AI"]),
      ],
    },
    {
      tier: 2,
      levels: [
        orientation(["Research vs product", "Reading model cards", "AI governance"]),
        m(1, t("Advanced AI/ML", "AI/ML Lanjutan", "高级 AI/机器学习"), ["Transformers", "Transfer learning", "Evaluation at scale"]),
        m(2, t("LLM Engineering", "Kejuruteraan LLM", "大语言模型工程"), ["RAG", "Fine-tuning", "Evals & red teaming"]),
        m(3, t("Agentic AI", "AI Agentik", "智能体 AI"), ["Tool use", "Planning", "Guardrails"]),
        m(4, t("AI Production", "Produksi AI", "AI 生产化"), ["MLOps", "Monitoring drift", "Cost & latency"]),
      ],
    },
  ],
  harbor: [
    {
      tier: 0,
      levels: [
        orientation(["What keeps the internet running", "Safe hands-on habits", "Meet the IT team"]),
        m(1, t("Hardware", "Perkakasan", "硬件"), ["CPU, RAM, storage", "Ports & cables", "Building a PC"]),
        m(2, t("Operating Systems", "Sistem Pengendalian", "操作系统"), ["Files & folders", "Users & permissions", "Updates"]),
        m(3, t("Networking", "Rangkaian", "网络"), ["Cables & switches", "IP addresses & subnets", "Default gateway", "Ping & troubleshooting"], ["restore-network"]),
        m(4, t("IT Fundamentals", "Asas IT", "IT 基础"), ["Troubleshooting steps", "Backups", "Help-desk tickets"]),
      ],
    },
    {
      tier: 1,
      levels: [
        orientation(["Command line basics", "Documentation", "Change management"]),
        m(1, t("SysAdmin", "Pentadbiran Sistem", "系统管理"), ["Linux commands", "Services & logs", "User management"]),
        m(2, t("Network Admin", "Pentadbiran Rangkaian", "网络管理"), ["Subnetting", "VLANs", "DHCP & DNS servers"]),
        m(3, t("Cloud & Virtualization", "Awan & Virtualisasi", "云与虚拟化"), ["Virtual machines", "Containers", "Cloud regions"]),
        m(4, t("Infrastructure & Support", "Infrastruktur & Sokongan", "基础设施与支持"), ["Monitoring", "SLAs", "Incident tickets"]),
      ],
    },
    {
      tier: 2,
      levels: [
        orientation(["SRE mindset", "Reliability targets", "On-call basics"]),
        m(1, t("Enterprise Infra", "Infrastruktur Perusahaan", "企业基础设施"), ["Active Directory", "Load balancers", "High availability"]),
        m(2, t("Cloud Engineering", "Kejuruteraan Awan", "云工程"), ["IaaS / PaaS / SaaS", "IAM", "Cost optimisation"]),
        m(3, t("DevOps & Automation", "DevOps & Automasi", "DevOps 与自动化"), ["CI/CD pipelines", "Infrastructure as code", "Docker & Kubernetes"]),
        m(4, t("Professional IT Ops", "Operasi IT Profesional", "专业 IT 运维"), ["ITIL basics", "Disaster recovery", "Post-mortems"]),
      ],
    },
  ],
};

export const stageOf = (zone: DistrictId, tier: Tier) => curriculum[zone].find((s) => s.tier === tier)!;
