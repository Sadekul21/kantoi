import type { Text } from "@/i18n/config";
import type { DistrictId, Tier } from "./types";

// Tech City curriculum — follows MASTER_CURRICULUM_AND_GAME_DESIGN.md.
// Every stage has Level 0–4: 0 Introduction · 1 Basic concepts · 2 Understanding · 3 Application · 4 Mastery.
// Each level groups the document's modules (in order) and lists the missions that teach them.
// missionIds: [] → the level is planned but has no mission yet ("Coming soon"); it never blocks the path.
// Topic names stay in English, like most university syllabuses.

const t = (en: string, ms: string, zh: string): Text => ({ en, ms, zh });

export type Unit = { code: string; title: Text; topics: string[] };
export type Module = { level: 0 | 1 | 2 | 3 | 4; title: Text; units: Unit[]; missionIds: string[] };
export type Stage = { tier: Tier; levels: Module[] };

export const levelNames: Text[] = [
  t("Introduction", "Pengenalan", "入门"),
  t("Basic concepts", "Konsep asas", "基础概念"),
  t("Understanding", "Pemahaman", "理解"),
  t("Application", "Aplikasi", "应用"),
  t("Mastery", "Penguasaan", "精通"),
];
export const levelPlay: Text[] = [
  t("Guided tutorial", "Tutorial berpandu", "引导教程"),
  t("Simple puzzles", "Teka-teki mudah", "简单谜题"),
  t("Interactive challenges", "Cabaran interaktif", "互动挑战"),
  t("Practical missions", "Misi praktikal", "实战任务"),
  t("Mini project + assessment", "Projek mini + penilaian", "小项目 + 评估"),
];

const u = (code: string, title: Text, topics: string): Unit => ({ code, title, topics: topics.split(", ") });
const L = (level: 0 | 1 | 2 | 3 | 4, units: Unit[], missionIds: string[] = []): Module => ({ level, title: levelNames[level], units, missionIds });

export const curriculum: Record<DistrictId, Stage[]> = {
  // ───────────── CODE CORE — Computer Science & CSE ─────────────
  code: [
    {
      tier: 0,
      levels: [
        L(0, [], ["bot-boot-camp", "q-first-steps"]),
        L(1, [u("01", t("Computer Fundamentals", "Asas Komputer", "计算机基础"), "Hardware, software, CPU, RAM, GPU, storage, motherboard, input/output"), u("02", t("Number Systems", "Sistem Nombor", "数制"), "Binary, decimal, hexadecimal, octal, conversions, Boolean logic")], ["binary-lights", "logic-gate-lab"]),
        L(2, [u("03", t("Programming Logic", "Logik Pengaturcaraan", "编程逻辑"), "Algorithms, pseudocode, flowcharts, computational thinking, problem decomposition"), u("04", t("Programming Basics", "Asas Pengaturcaraan", "编程基础"), "C/Python, variables, data types, operators, input/output, conditions, loops")], ["escape-logic-lab", "loop-factory", "q-glitch-patrol", "q-gem-stairs", "q-surrounded"]),
        L(3, [u("05", t("Functions & Logic", "Fungsi & Logik", "函数与逻辑"), "Functions, parameters, return values, scope, recursion introduction"), u("06", t("Web Fundamentals", "Asas Web", "Web 基础"), "HTML, CSS, JavaScript, browser, client-server concepts")]),
        L(4, [u("07", t("Computing Foundations", "Asas Pengkomputeran", "计算基础"), "Database concepts, SQL introduction, OS basics, networking, Git basics")]),
      ],
    },
    {
      tier: 1,
      levels: [
        L(0, [], ["smart-bot"]),
        L(1, [u("01", t("Programming Languages", "Bahasa Pengaturcaraan", "编程语言"), "C, C++, Java, Python, JavaScript, TypeScript"), u("02", t("Object-Oriented Programming", "Pengaturcaraan Berorientasikan Objek", "面向对象编程"), "Classes, objects, inheritance, polymorphism, abstraction, encapsulation"), u("03", t("Data Structures", "Struktur Data", "数据结构"), "Arrays, strings, linked lists, stacks, queues, trees, graphs, hash tables, heaps")], ["debug-desk", "q-gem-or-glitch", "q-function-forge"]),
        L(2, [u("04", t("Algorithms", "Algoritma", "算法"), "Searching, sorting, recursion, dynamic programming, greedy algorithms, graph algorithms"), u("05", t("Database Systems", "Sistem Pangkalan Data", "数据库系统"), "Relational databases, SQL, joins, normalization, indexes, transactions, NoSQL, MongoDB")], ["sorting-machine"]),
        L(3, [u("06", t("Web Development", "Pembangunan Web", "Web 开发"), "HTML, CSS, Tailwind, React, Next.js, Node.js, Express, REST APIs"), u("07", t("Computer Systems", "Sistem Komputer", "计算机系统"), "Operating systems, processes, threads, memory, CPU scheduling, computer architecture")], ["how-the-web-works"]),
        L(4, [u("08", t("Software Engineering", "Kejuruteraan Perisian", "软件工程"), "Git, GitHub, debugging, testing, SDLC, Agile, documentation, design patterns"), u("09", t("Networking & Security", "Rangkaian & Keselamatan", "网络与安全"), "OSI model, TCP/IP, DNS, HTTP, HTTPS, sockets, secure coding")]),
      ],
    },
    {
      tier: 2,
      levels: [
        L(0, [], ["big-o-race"]),
        L(1, [u("01", t("Advanced Algorithms", "Algoritma Lanjutan", "高级算法"), "Complexity analysis, NP-completeness, advanced graph algorithms, optimization"), u("02", t("Theory of Computing", "Teori Pengkomputeran", "计算理论"), "Automata, formal languages, computability, computational complexity"), u("03", t("Compiler Engineering", "Kejuruteraan Pengkompil", "编译器工程"), "Lexical analysis, parsing, semantic analysis, intermediate representation, code generation")], ["data-structures-desk"]),
        L(2, [u("04", t("Advanced Systems", "Sistem Lanjutan", "高级系统"), "OS internals, concurrency, distributed computing, parallel computing, memory management"), u("05", t("System Design", "Reka Bentuk Sistem", "系统设计"), "Architecture, scalability, caching, load balancing, databases, message queues"), u("06", t("Distributed Systems", "Sistem Teragih", "分布式系统"), "Consensus, replication, fault tolerance, consistency, microservices")], ["api-builder"]),
        L(3, [u("07", t("Advanced Software Engineering", "Kejuruteraan Perisian Lanjutan", "高级软件工程"), "Domain-driven design, clean architecture, design patterns, testing strategies, code quality"), u("08", t("Cloud & DevOps", "Awan & DevOps", "云与 DevOps"), "Docker, Kubernetes, CI/CD, AWS, Azure, Terraform, monitoring"), u("09", t("Advanced Development", "Pembangunan Lanjutan", "高级开发"), "Backend engineering, frontend architecture, API design, performance, security")], ["git-code-review"]),
        L(4, [u("10", t("Research & Innovation", "Penyelidikan & Inovasi", "研究与创新"), "Open-source contribution, research methodology, technical writing, software innovation")]),
      ],
    },
  ],

  // ───────────── CYBER FORT — Cybersecurity ─────────────
  cyber: [
    {
      tier: 0,
      levels: [
        L(0, [], ["password-forge"]),
        L(1, [u("01", t("Computer Foundations", "Asas Komputer", "计算机基础"), "Computer hardware, software, CPU, RAM, storage, operating systems, files, processes, binary"), u("02", t("Networking Foundations", "Asas Rangkaian", "网络基础"), "IP, MAC, DNS, DHCP, TCP, UDP, HTTP, HTTPS, ports, routers, switches")], ["shield-up"]),
        L(2, [u("03", t("Security Principles", "Prinsip Keselamatan", "安全原则"), "CIA Triad, confidentiality, integrity, availability, authentication, authorization, encryption"), u("04", t("Digital Safety", "Keselamatan Digital", "数字安全"), "Passwords, MFA, phishing, malware, ransomware, social engineering, privacy, safe browsing")], ["phishing-patrol", "phishing-attack"]),
        L(3, [u("05", t("Cryptography Basics", "Asas Kriptografi", "密码学基础"), "Encryption, decryption, hashing, symmetric and asymmetric cryptography, digital signatures")], ["secret-codes"]),
        L(4, [u("06", t("Security Awareness", "Kesedaran Keselamatan", "安全意识"), "Digital footprint, identity theft, data protection, online fraud, safe device usage")], ["link-inspector"]),
      ],
    },
    {
      tier: 1,
      levels: [
        L(0, [], ["cia-triad", "social-engineering"]),
        L(1, [u("01", t("Linux & Command Line", "Linux & Baris Arahan", "Linux 与命令行"), "Linux distributions, terminal, filesystem, users, groups, permissions, processes, shell scripting"), u("02", t("Network Security", "Keselamatan Rangkaian", "网络安全"), "Wireshark, Nmap, packet analysis, firewalls, VPN, network segmentation, IDS, IPS")], ["port-patrol", "firewall-builder", "q-firewall-gate"]),
        L(2, [u("03", t("Web Security", "Keselamatan Web", "Web 安全"), "HTTP security, cookies, sessions, authentication, OWASP Top 10, SQL injection, XSS, CSRF, SSRF")], ["shield-injection-filter"]),
        L(3, [u("04", t("Ethical Hacking", "Penggodaman Beretika", "道德黑客"), "Reconnaissance, scanning, enumeration, vulnerability assessment, authorized penetration testing, CTF"), u("05", t("Application Security", "Keselamatan Aplikasi", "应用安全"), "Secure coding, input validation, API security, access control, authentication flaws, secrets management")]),
        L(4, [u("06", t("Defensive Security", "Keselamatan Pertahanan", "防御安全"), "SIEM, log analysis, security monitoring, endpoint protection, incident response, threat detection"), u("07", t("Security Tools", "Alat Keselamatan", "安全工具"), "Burp Suite, Nmap, Wireshark, Kali Linux, Metasploit in isolated authorized labs")], ["restore-digital-city", "shield-blacklist-flood"]),
      ],
    },
    {
      tier: 2,
      levels: [
        L(0, [], ["login-audit"]),
        L(1, [u("01", t("Penetration Testing", "Ujian Penembusan", "渗透测试"), "Web pentesting, network pentesting, Active Directory security, privilege escalation, reporting"), u("02", t("Red Team Operations", "Operasi Pasukan Merah", "红队行动"), "Adversary simulation, attack lifecycle, lateral movement concepts, command-and-control concepts, detection evasion in controlled labs")]),
        L(2, [u("03", t("Blue Team & SOC", "Pasukan Biru & SOC", "蓝队与 SOC"), "SOC operations, threat hunting, EDR, XDR, SIEM engineering, detection engineering"), u("04", t("Malware & Forensics", "Perisian Hasad & Forensik", "恶意软件与取证"), "Malware analysis, reverse engineering, memory forensics, disk forensics, incident investigation")], ["soc-log-hunt"]),
        L(3, [u("05", t("Cloud Security", "Keselamatan Awan", "云安全"), "AWS/Azure/GCP security, IAM, cloud logging, container security, Kubernetes security"), u("06", t("Security Engineering", "Kejuruteraan Keselamatan", "安全工程"), "Zero Trust, DevSecOps, secure architecture, secrets management, supply-chain security")], ["crypto-vault"]),
        L(4, [u("07", t("Governance & Risk", "Tadbir Urus & Risiko", "治理与风险"), "ISO 27001, NIST CSF, risk assessment, compliance, security policies, business continuity"), u("08", t("Advanced Research", "Penyelidikan Lanjutan", "高级研究"), "Cryptographic engineering, vulnerability research, exploit analysis, security automation")], ["threat-model"]),
      ],
    },
  ],

  // ───────────── DATA PORT — Data Science ─────────────
  data: [
    {
      tier: 0,
      levels: [
        L(0, [], ["average-hunter"]),
        L(1, [u("01", t("Mathematics", "Matematik", "数学"), "Arithmetic, algebra, percentages, ratios, equations, graphs"), u("02", t("Statistics", "Statistik", "统计"), "Mean, median, mode, range, variance, standard deviation, distributions"), u("03", t("Probability", "Kebarangkalian", "概率"), "Events, probability rules, independent events, conditional probability")], ["probability-arcade"]),
        L(2, [u("04", t("Data Fundamentals", "Asas Data", "数据基础"), "Structured/unstructured data, datasets, data types, data sources, data collection"), u("05", t("Programming", "Pengaturcaraan", "编程"), "Python basics, variables, loops, functions, lists, dictionaries")], ["data-detective", "q-data-miner"]),
        L(3, [u("06", t("Spreadsheet Skills", "Kemahiran Hamparan", "电子表格技能"), "Excel, Google Sheets, formulas, sorting, filtering, pivot tables"), u("07", t("Database Fundamentals", "Asas Pangkalan Data", "数据库基础"), "Tables, rows, columns, keys, SQL basics, data relationships")], ["missing-numbers"]),
        L(4, [u("08", t("Data Visualization", "Visualisasi Data", "数据可视化"), "Charts, graphs, dashboards, storytelling with data")], ["chart-chooser"]),
      ],
    },
    {
      tier: 1,
      levels: [
        L(0, [], ["data-cleaning"]),
        L(1, [u("01", t("Python for Data Science", "Python untuk Sains Data", "数据科学 Python"), "NumPy, Pandas, Matplotlib, Seaborn"), u("02", t("Data Cleaning", "Pembersihan Data", "数据清洗"), "Missing values, duplicates, outliers, inconsistent records, transformation")], ["spreadsheet-pro"]),
        L(2, [u("03", t("Exploratory Data Analysis", "Analisis Data Penerokaan", "探索性数据分析"), "EDA, distributions, correlations, patterns, feature relationships"), u("04", t("Advanced SQL", "SQL Lanjutan", "高级 SQL"), "Joins, subqueries, CTEs, window functions, aggregations, indexing")], ["correlation-check", "query-workshop"]),
        L(3, [u("05", t("Statistical Analysis", "Analisis Statistik", "统计分析"), "Sampling, hypothesis testing, confidence intervals, p-values, correlation"), u("06", t("Machine Learning", "Pembelajaran Mesin", "机器学习"), "Regression, classification, clustering, decision trees, model evaluation")]),
        L(4, [u("07", t("Data Visualization", "Visualisasi Data", "数据可视化"), "Power BI, Tableau, dashboards, interactive reporting"), u("08", t("Data Projects", "Projek Data", "数据项目"), "Data collection, analysis, visualization, business insights, reporting")]),
      ],
    },
    {
      tier: 2,
      levels: [
        L(0, [], ["ab-test-decision"]),
        L(1, [u("01", t("Advanced Mathematics & Statistics", "Matematik & Statistik Lanjutan", "高级数学与统计"), "Linear algebra, calculus, Bayesian statistics, statistical inference"), u("02", t("Advanced Analytics", "Analitik Lanjutan", "高级分析"), "Causal inference, A/B testing, experimental design, forecasting")]),
        L(2, [u("03", t("Advanced Machine Learning", "Pembelajaran Mesin Lanjutan", "高级机器学习"), "Ensemble methods, boosting, random forests, XGBoost, feature selection"), u("04", t("Deep Learning", "Pembelajaran Mendalam", "深度学习"), "Neural networks, CNN, RNN, transformers, PyTorch"), u("05", t("Specialized Data Science", "Sains Data Khusus", "专业数据科学"), "NLP, time series, recommendation systems, anomaly detection")], ["ml-pipeline"]),
        L(3, [u("06", t("Data Engineering", "Kejuruteraan Data", "数据工程"), "ETL/ELT, batch processing, streaming, data pipelines, orchestration"), u("07", t("Big Data", "Data Raya", "大数据"), "Apache Spark, distributed data processing, Hadoop fundamentals"), u("08", t("Data Architecture", "Seni Bina Data", "数据架构"), "Data warehouses, data lakes, lakehouse, dimensional modeling")], ["sql-analyst"]),
        L(4, [u("09", t("Production Data Science", "Sains Data Produksi", "生产数据科学"), "Model deployment, MLOps, monitoring, model drift"), u("10", t("Data Governance", "Tadbir Urus Data", "数据治理"), "Data quality, privacy, lineage, security, compliance")], ["kpi-dashboard"]),
      ],
    },
  ],

  // ───────────── AI NEXUS — AI Engineering ─────────────
  ai: [
    {
      tier: 0,
      levels: [
        L(0, [], ["spam-filter-robot"]),
        L(1, [u("01", t("Mathematics for AI", "Matematik untuk AI", "AI 数学"), "Algebra, functions, graphs, vectors, matrices, probability, statistics"), u("02", t("Programming for AI", "Pengaturcaraan untuk AI", "AI 编程"), "Python, variables, functions, loops, lists, dictionaries, OOP")]),
        L(2, [u("03", t("Computational Thinking", "Pemikiran Komputasional", "计算思维"), "Logic, algorithms, problem-solving, search strategies"), u("04", t("Artificial Intelligence", "Kecerdasan Buatan", "人工智能"), "AI history, AI types, intelligent agents, applications, limitations")]),
        L(3, [u("05", t("Machine Learning Basics", "Asas Pembelajaran Mesin", "机器学习基础"), "Training data, features, labels, supervised and unsupervised learning"), u("06", t("Neural Network Basics", "Asas Rangkaian Neural", "神经网络基础"), "Neurons, weights, biases, activation functions, simple network visualization")], ["train-smart-robot"]),
        L(4, [u("07", t("AI Applications", "Aplikasi AI", "AI 应用"), "NLP, computer vision, speech recognition, recommendation systems"), u("08", t("Responsible AI", "AI Bertanggungjawab", "负责任的 AI"), "Bias, privacy, hallucination, fairness, explainability, AI ethics")]),
      ],
    },
    {
      tier: 1,
      levels: [
        L(0, [], ["sensor-fault-lab"]),
        L(1, [u("01", t("Python AI Ecosystem", "Ekosistem AI Python", "Python AI 生态"), "NumPy, Pandas, Matplotlib, Jupyter Notebook"), u("02", t("Machine Learning", "Pembelajaran Mesin", "机器学习"), "Regression, classification, clustering, decision trees, random forests")]),
        L(2, [u("03", t("Model Development", "Pembangunan Model", "模型开发"), "Training, testing, validation, loss functions, optimization, evaluation metrics"), u("04", t("Deep Learning", "Pembelajaran Mendalam", "深度学习"), "Neural networks, backpropagation, CNN, RNN, PyTorch, TensorFlow")]),
        L(3, [u("05", t("NLP", "NLP", "自然语言处理"), "Text preprocessing, tokenization, embeddings, text classification, language models"), u("06", t("Computer Vision", "Penglihatan Komputer", "计算机视觉"), "Image processing, object detection, image classification, OpenCV")]),
        L(4, [u("07", t("Generative AI", "AI Generatif", "生成式 AI"), "Transformers, LLMs, prompt engineering, AI APIs, embeddings"), u("08", t("AI Applications", "Aplikasi AI", "AI 应用"), "Chatbots, RAG basics, vector databases, function calling, model deployment")]),
      ],
    },
    {
      tier: 2,
      levels: [
        L(0, [], ["intrusion-model-audit"]),
        L(1, [u("01", t("Advanced Machine Learning", "Pembelajaran Mesin Lanjutan", "高级机器学习"), "Ensemble learning, Bayesian ML, reinforcement learning, advanced optimization"), u("02", t("Advanced Deep Learning", "Pembelajaran Mendalam Lanjutan", "高级深度学习"), "Attention, transformers, diffusion models, multimodal architectures")]),
        L(2, [u("03", t("LLM Engineering", "Kejuruteraan LLM", "大语言模型工程"), "Tokenization, context windows, fine-tuning, LoRA, quantization, inference"), u("04", t("Retrieval Systems", "Sistem Dapatan Semula", "检索系统"), "RAG architecture, hybrid search, semantic search, reranking, evaluation"), u("05", t("Agentic AI", "AI Agentik", "智能体 AI"), "AI agents, tool calling, planning, memory, agent workflows, multi-agent systems")]),
        L(3, [u("06", t("AI Infrastructure", "Infrastruktur AI", "AI 基础设施"), "GPUs, CUDA fundamentals, distributed training, model serving"), u("07", t("MLOps & LLMOps", "MLOps & LLMOps", "MLOps 与 LLMOps"), "Experiment tracking, pipelines, model registry, deployment, monitoring"), u("08", t("AI Evaluation", "Penilaian AI", "AI 评估"), "Benchmarking, hallucination evaluation, retrieval metrics, safety testing")]),
        L(4, [u("09", t("Production AI", "AI Produksi", "生产 AI"), "Scalable inference, latency optimization, caching, cost optimization"), u("10", t("Responsible AI Engineering", "Kejuruteraan AI Bertanggungjawab", "负责任的 AI 工程"), "AI governance, privacy, security, guardrails, robustness, explainability")]),
      ],
    },
  ],

  // ───────────── TECH HARBOR — Information Technology ─────────────
  harbor: [
    {
      tier: 0,
      levels: [
        L(0, [], ["wire-the-cafe"]),
        L(1, [u("01", t("Computer Hardware", "Perkakasan Komputer", "计算机硬件"), "CPU, RAM, GPU, motherboard, storage, PSU, peripherals"), u("02", t("Operating Systems", "Sistem Pengendalian", "操作系统"), "Windows, Linux, macOS, filesystems, processes, memory, GUI, CLI")]),
        L(2, [u("03", t("Networking Basics", "Asas Rangkaian", "网络基础"), "IP, MAC, DNS, DHCP, TCP/IP, routers, switches, Wi-Fi"), u("04", t("IT Fundamentals", "Asas IT", "IT 基础"), "Software installation, updates, drivers, troubleshooting, backups")], ["restore-network"]),
        L(3, [u("05", t("Command Line", "Baris Arahan", "命令行"), "Windows CMD, PowerShell, Linux shell, basic commands"), u("06", t("Virtualization Basics", "Asas Virtualisasi", "虚拟化基础"), "Virtual machines, hypervisors, VirtualBox, VMware")]),
        L(4, [u("07", t("Cloud Fundamentals", "Asas Awan", "云基础"), "Cloud computing, IaaS, PaaS, SaaS, public/private/hybrid cloud"), u("08", t("IT Security", "Keselamatan IT", "IT 安全"), "User accounts, permissions, endpoint protection, secure configurations")]),
      ],
    },
    {
      tier: 1,
      levels: [
        L(0, [], ["office-network-setup"]),
        L(1, [u("01", t("Hardware & System Support", "Perkakasan & Sokongan Sistem", "硬件与系统支持"), "PC assembly, diagnostics, component replacement, BIOS/UEFI"), u("02", t("Linux Administration", "Pentadbiran Linux", "Linux 管理"), "Users, permissions, services, packages, SSH, shell scripting")]),
        L(2, [u("03", t("Windows Administration", "Pentadbiran Windows", "Windows 管理"), "Windows Server, Active Directory, Group Policy, PowerShell"), u("04", t("Network Administration", "Pentadbiran Rangkaian", "网络管理"), "VLAN, routing, switching, subnetting, DNS, DHCP")]),
        L(3, [u("05", t("Server Administration", "Pentadbiran Pelayan", "服务器管理"), "Web servers, file servers, database servers, server monitoring"), u("06", t("Virtualization", "Virtualisasi", "虚拟化"), "VMware, VirtualBox, Hyper-V, virtual networks")]),
        L(4, [u("07", t("Cloud Platforms", "Platform Awan", "云平台"), "AWS, Azure, GCP fundamentals, cloud services"), u("08", t("IT Support", "Sokongan IT", "IT 支持"), "Help desk, ticketing, troubleshooting, documentation, SLA"), u("09", t("Infrastructure Tools", "Alat Infrastruktur", "基础设施工具"), "Docker, monitoring tools, backup tools, configuration basics")]),
      ],
    },
    {
      tier: 2,
      levels: [
        L(0, [], ["subnet-the-branch"]),
        L(1, [u("01", t("Enterprise Infrastructure", "Infrastruktur Perusahaan", "企业基础设施"), "Enterprise networks, high availability, server architecture"), u("02", t("Advanced Networking", "Rangkaian Lanjutan", "高级网络"), "BGP, OSPF, advanced routing, SDN, network automation")]),
        L(2, [u("03", t("Cloud Engineering", "Kejuruteraan Awan", "云工程"), "AWS/Azure/GCP architecture, IAM, VPC, load balancing, cloud networking"), u("04", t("DevOps Engineering", "Kejuruteraan DevOps", "DevOps 工程"), "CI/CD, Docker, Kubernetes, Terraform, Ansible")]),
        L(3, [u("05", t("Site Reliability Engineering", "Kejuruteraan Kebolehpercayaan Laman", "站点可靠性工程"), "SLI, SLO, SLA, incident management, reliability, observability"), u("06", t("Infrastructure Security", "Keselamatan Infrastruktur", "基础设施安全"), "Network hardening, identity management, secrets, zero trust"), u("07", t("Storage & Backup", "Storan & Sandaran", "存储与备份"), "NAS, SAN, RAID, disaster recovery, business continuity")]),
        L(4, [u("08", t("Enterprise IT Operations", "Operasi IT Perusahaan", "企业 IT 运维"), "ITIL, change management, asset management, capacity planning"), u("09", t("Automation", "Automasi", "自动化"), "Python scripting, Bash, PowerShell, Infrastructure as Code"), u("10", t("Advanced Architecture", "Seni Bina Lanjutan", "高级架构"), "Hybrid cloud, multi-cloud, distributed infrastructure, cost optimization")]),
      ],
    },
  ],
};

export const stageOf = (zone: DistrictId, tier: Tier) => curriculum[zone].find((s) => s.tier === tier)!;
