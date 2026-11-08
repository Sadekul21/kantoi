import type { Text } from "@/i18n/config";
import type { LabMission } from "./types";

const t = (en: string, ms: string, zh: string): Text => ({ en, ms, zh });
const same = (s: string): Text => ({ en: s, ms: s, zh: s }); // log lines read the same in every language

// Level 0 starter missions for the stages that had none yet. Each one is pure config on an existing engine.

// AI NEXUS · Builder · Level 0 — predictive maintenance with k-NN. Features: [vibration, temperature, noise].
export const sensorFault: LabMission = {
  id: "sensor-fault-lab",
  zone: "ai",
  stage: 1,
  level: 0,
  emoji: "🏭",
  title: t("Predict the Machine Fault", "Ramal Kerosakan Mesin", "预测机器故障"),
  story: t(
    "A QuickParcel MY sorting machine broke down last week and parcels piled up for a day. Prof. Mei Lin has sensor readings from 12 past checks. Train a model that warns the team before the next breakdown.",
    "Mesin pengasing QuickParcel MY rosak minggu lalu dan bungkusan bertimbun sehari. Prof. Mei Lin ada bacaan sensor daripada 12 semakan lepas. Latih model yang memberi amaran sebelum kerosakan seterusnya.",
    "QuickParcel MY 的分拣机上周坏了，包裹堆积了一整天。Mei Lin 教授有过去 12 次检查的传感器读数。训练一个模型，在下次故障前提醒团队。",
  ),
  objectives: [
    t("Label 12 sensor readings as OK or Fault", "Labelkan 12 bacaan sensor sebagai OK atau Rosak", "把 12 条传感器读数标为正常或故障"),
    t("Compare k = 1 and k = 5 on unseen readings", "Bandingkan k = 1 dan k = 5 pada bacaan baharu", "在新读数上比较 k = 1 和 k = 5"),
    t("Reach 80%+ test accuracy", "Capai 80%+ ketepatan ujian", "测试准确率达到 80% 以上"),
  ],
  minutes: 8,
  learn: {
    points: [
      t("Predictive maintenance: learn the pattern of past failures so you can fix a machine before it breaks.", "Penyelenggaraan ramalan: belajar corak kerosakan lepas supaya mesin dibaiki sebelum rosak.", "预测性维护：学习过去故障的规律，在机器坏掉之前修好它。"),
      t("Train accuracy measures memory; test accuracy on unseen data measures real learning.", "Ketepatan latihan mengukur ingatan; ketepatan ujian pada data baharu mengukur pembelajaran sebenar.", "训练准确率衡量记忆；新数据上的测试准确率才衡量真正的学习。"),
    ],
    example: {
      label: t("Reading the signals", "Membaca isyarat", "读懂信号"),
      body: "vibration 8  temperature 7  noise 8  → nearest 5: 5× Fault → ⚠️ Fault\nvibration 2  temperature 4  noise 2  → nearest 5: 5× OK    → ✅ OK",
      note: t("High vibration together with high noise is the strongest sign of a coming fault.", "Getaran tinggi bersama bunyi bising tinggi ialah tanda paling kuat kerosakan akan berlaku.", "高振动加上高噪音，是即将故障的最强信号。"),
    },
  },
  prerequisites: [],
  difficulty: 2,
  xp: 120,
  points: 14,
  validator: "knn",
  steps: [
    {
      title: t("Train the early-warning model", "Latih model amaran awal", "训练预警模型"),
      goal: t("Label every reading, train and score 80%+ on new readings.", "Labelkan setiap bacaan, latih dan dapatkan 80%+ pada bacaan baharu.", "标注所有读数、训练，并在新读数上达到 80% 以上。"),
      game: {
        type: "knn",
        theme: {
          a: { icon: "✅", name: t("OK", "OK", "正常") },
          b: { icon: "⚠️", name: t("Fault", "Rosak", "故障") },
          feats: [t("Vibration", "Getaran", "振动"), t("Temperature", "Suhu", "温度"), t("Noise", "Bunyi", "噪音")],
          help: t("Each card is one machine check. Tag it A (✅ OK) or B (⚠️ fault coming) from the three sensor bars.", "Setiap kad ialah satu semakan mesin. Tandakan A (✅ OK) atau B (⚠️ akan rosak) berdasarkan tiga bar sensor.", "每张卡是一次机器检查。根据三个传感器条，标为 A（✅ 正常）或 B（⚠️ 即将故障）。"),
        },
        train: [
          { id: "s1", f: [2, 3, 2], truth: "A" },
          { id: "s2", f: [3, 4, 1], truth: "A" },
          { id: "s3", f: [1, 2, 3], truth: "A" },
          { id: "s4", f: [5, 4, 4], truth: "A" },
          { id: "s5", f: [2, 5, 2], truth: "A" },
          { id: "s6", f: [3, 2, 4], truth: "A" },
          { id: "s7", f: [8, 7, 8], truth: "B" },
          { id: "s8", f: [7, 9, 7], truth: "B" },
          { id: "s9", f: [9, 6, 9], truth: "B" },
          { id: "s10", f: [6, 8, 7], truth: "B" },
          { id: "s11", f: [8, 8, 6], truth: "B" },
          { id: "s12", f: [7, 5, 8], truth: "B" },
        ],
        test: [
          { id: "u1", f: [2, 4, 3], label: "A" },
          { id: "u2", f: [4, 4, 2], label: "A" },
          { id: "u3", f: [3, 3, 5], label: "A" },
          { id: "u4", f: [8, 8, 7], label: "B" },
          { id: "u5", f: [6, 7, 8], label: "B" },
          { id: "u6", f: [9, 7, 6], label: "B" },
        ],
        noisy: ["s1", "s2", "s5"],
        pass: 80,
      },
      hints: [
        t("Look at vibration and noise together: both high means trouble.", "Lihat getaran dan bunyi bersama: kedua-duanya tinggi bermakna masalah.", "把振动和噪音一起看：两者都高就是有问题。"),
        t("Readings #1–#6 are OK, #7–#12 are faults. Keep k = 5 and train.", "Bacaan #1–#6 OK, #7–#12 rosak. Kekalkan k = 5 dan latih.", "第 1–6 条正常，第 7–12 条是故障。保持 k = 5 再训练。"),
      ],
    },
  ],
  quiz: [
    {
      prompt: t("Your model is 100% on training data but misses faults on new machines. What should you trust?", "Model anda 100% pada data latihan tetapi terlepas kerosakan pada mesin baharu. Apa yang patut dipercayai?", "模型在训练数据上 100%，却漏掉新机器的故障。你该相信哪个？"),
      options: [t("The test accuracy on unseen data", "Ketepatan ujian pada data baharu", "新数据上的测试准确率"), t("The training accuracy", "Ketepatan latihan", "训练准确率"), t("Neither — just guess", "Tiada — teka sahaja", "都不信，随便猜")],
      answer: 0,
      why: t("Only unseen data shows whether the model will work in the real factory.", "Hanya data baharu menunjukkan sama ada model berfungsi di kilang sebenar.", "只有新数据才能说明模型在真实工厂里是否有效。"),
    },
  ],
};

// AI NEXUS · Pro · Level 0 — audit a security classifier: the bar is 100%, every missed attack matters.
// Features: [requests per minute, failed logins, unusual ports].
export const intrusionAudit: LabMission = {
  id: "intrusion-model-audit",
  zone: "ai",
  stage: 2,
  level: 0,
  emoji: "🛡️",
  title: t("Audit the Intrusion Model", "Audit Model Pencerobohan", "审计入侵检测模型"),
  story: t(
    "Bank XYZ's SOC wants an ML model that flags attacks in its traffic logs. A missed attack costs far more than a false alarm, so the release bar is 100% on the hold-out set. Label the logs, train, and prove the model is safe to ship.",
    "SOC Bank XYZ mahu model ML yang menanda serangan dalam log trafik. Serangan terlepas jauh lebih mahal daripada amaran palsu, jadi syarat pelancaran ialah 100% pada set ujian. Labelkan log, latih, dan buktikan model selamat dilancar.",
    "Bank XYZ 的 SOC 想要一个能在流量日志中标出攻击的机器学习模型。漏掉一次攻击的代价远高于误报，所以上线标准是测试集 100%。标注日志、训练，并证明模型可以安全上线。",
  ),
  objectives: [
    t("Label 12 log summaries as normal or attack", "Labelkan 12 ringkasan log sebagai normal atau serangan", "把 12 条日志摘要标为正常或攻击"),
    t("Spot attacks that only show on one feature", "Kenal pasti serangan yang hanya kelihatan pada satu ciri", "识别只在一个特征上显露的攻击"),
    t("Reach 100% on the hold-out set", "Capai 100% pada set ujian", "测试集达到 100%"),
  ],
  minutes: 10,
  learn: {
    points: [
      t("Real attacks rarely look extreme on every signal: brute force shows in failed logins, port scans in unusual ports.", "Serangan sebenar jarang ekstrem pada semua isyarat: brute force kelihatan pada log masuk gagal, imbasan port pada port luar biasa.", "真实攻击很少在所有信号上都极端：暴力破解体现在登录失败上，端口扫描体现在异常端口上。"),
      t("High traffic alone is not an attack — a sale day can be busy and perfectly normal.", "Trafik tinggi sahaja bukan serangan — hari jualan boleh sibuk dan normal.", "流量高本身不是攻击——促销日可能很忙但完全正常。"),
      t("In security, the cost of errors is uneven: measure false negatives (missed attacks) separately.", "Dalam keselamatan, kos ralat tidak sama: ukur negatif palsu (serangan terlepas) secara berasingan.", "在安全领域，错误的代价不对等：要单独衡量漏报（漏掉的攻击）。"),
    ],
    example: {
      label: t("Two tricky rows", "Dua baris yang mengelirukan", "两条容易误判的记录"),
      body: "req/min 8  failed 1  ports 1   → busy sale day      → normal\nreq/min 3  failed 8  ports 2   → password guessing  → attack",
      note: t("Label by the whole pattern, not the biggest number.", "Labelkan berdasarkan keseluruhan corak, bukan nombor terbesar.", "按整体模式标注，而不是看哪个数字最大。"),
    },
  },
  prerequisites: ["sensor-fault-lab"],
  difficulty: 3,
  xp: 150,
  points: 18,
  validator: "knn",
  steps: [
    {
      title: t("Ship-ready model", "Model sedia dilancar", "可上线的模型"),
      goal: t("Label every log, train and reach 100% on the hold-out logs.", "Labelkan setiap log, latih dan capai 100% pada log ujian.", "标注所有日志、训练，并在测试日志上达到 100%。"),
      game: {
        type: "knn",
        theme: {
          a: { icon: "🟢", name: t("Normal", "Normal", "正常") },
          b: { icon: "🔴", name: t("Attack", "Serangan", "攻击") },
          feats: [t("Requests/min", "Permintaan/min", "每分钟请求"), t("Failed logins", "Log masuk gagal", "登录失败"), t("Unusual ports", "Port luar biasa", "异常端口")],
          help: t("Tag each log A (🟢 normal) or B (🔴 attack). Read the summary, then check the bars.", "Tandakan setiap log A (🟢 normal) atau B (🔴 serangan). Baca ringkasan, kemudian semak bar.", "把每条日志标为 A（🟢 正常）或 B（🔴 攻击）。先读摘要，再看条形图。"),
        },
        train: [
          { id: "i1", f: [2, 0, 1], truth: "A", text: same("09:02 GET /home 200 ×40 · 0 failed · :443") },
          { id: "i2", f: [4, 1, 0], truth: "A", text: same("10:15 POST /login 200 ×1 · 1 failed · :443") },
          { id: "i3", f: [3, 0, 2], truth: "A", text: same("11:30 GET /api/rates 200 ×60 · :443 :8443") },
          { id: "i4", f: [8, 1, 1], truth: "A", text: same("12:00 SALE DAY GET /promo 200 ×900 · :443") },
          { id: "i5", f: [1, 2, 0], truth: "A", text: same("13:41 POST /login 401 ×2 then 200 · :443") },
          { id: "i6", f: [5, 0, 1], truth: "A", text: same("14:05 GET /statement 200 ×120 · :443") },
          { id: "i7", f: [9, 9, 3], truth: "B", text: same("02:11 POST /login 401 ×4800 · many users") },
          { id: "i8", f: [3, 8, 2], truth: "B", text: same("03:20 POST /login 401 ×300 · user=admin") },
          { id: "i9", f: [7, 2, 9], truth: "B", text: same("03:45 SYN :21 :22 :23 :3389 :5900 … ×1000") },
          { id: "i10", f: [2, 9, 1], truth: "B", text: same("04:02 POST /login 401 ×250 · slow, 1 IP") },
          { id: "i11", f: [6, 7, 8], truth: "B", text: same("04:30 :22 401 ×500 + scan :1–1024") },
          { id: "i12", f: [8, 3, 9], truth: "B", text: same("05:12 probes :23 :445 :1433 ×2000") },
        ],
        test: [
          { id: "v1", f: [3, 1, 1], label: "A", text: same("15:10 GET /home 200 ×55") },
          { id: "v2", f: [9, 0, 1], label: "A", text: same("20:00 SALE GET /promo 200 ×1200") },
          { id: "v3", f: [2, 0, 0], label: "A", text: same("16:22 GET /help 200 ×12") },
          { id: "v4", f: [2, 8, 2], label: "B", text: same("01:40 POST /login 401 ×280 user=finance") },
          { id: "v5", f: [6, 1, 8], label: "B", text: same("02:55 SYN :22 :23 :3389 … ×900") },
          { id: "v6", f: [8, 8, 6], label: "B", text: same("03:05 :22 401 ×700 + scan") },
        ],
        noisy: ["i4", "i8", "i9"],
        pass: 100,
      },
      hints: [
        t("A busy sale day (#4) is normal. Low traffic with many failed logins (#8, #10) is still an attack.", "Hari jualan sibuk (#4) normal. Trafik rendah dengan banyak log masuk gagal (#8, #10) tetap serangan.", "繁忙的促销日（#4）是正常的。流量低但登录失败很多（#8、#10）仍然是攻击。"),
        t("#1–#6 normal, #7–#12 attack. Use k = 5.", "#1–#6 normal, #7–#12 serangan. Guna k = 5.", "#1–#6 正常，#7–#12 攻击。使用 k = 5。"),
      ],
    },
  ],
  quiz: [
    {
      prompt: t("Why is a missed attack (false negative) worse than a false alarm here?", "Mengapa serangan terlepas (negatif palsu) lebih teruk daripada amaran palsu di sini?", "为什么在这里漏报（假阴性）比误报更糟？"),
      options: [t("An attacker gets in unnoticed; a false alarm only costs an analyst's time", "Penyerang masuk tanpa disedari; amaran palsu hanya membazir masa penganalisis", "攻击者会悄悄进来；误报只浪费分析员的时间"), t("False alarms delete data", "Amaran palsu memadam data", "误报会删除数据"), t("They cost exactly the same", "Kosnya sama sahaja", "代价完全一样")],
      answer: 0,
      why: t("Choose metrics by real-world cost. In security, recall on attacks usually matters most.", "Pilih metrik berdasarkan kos dunia sebenar. Dalam keselamatan, recall pada serangan biasanya paling penting.", "按真实代价选择指标。在安全领域，攻击的召回率通常最重要。"),
    },
  ],
};

// TECH HARBOR · Pro · Level 0 — a /25 subnet: half the addresses, and the router only knows its half.
export const subnetBranch: LabMission = {
  id: "subnet-the-branch",
  zone: "harbor",
  stage: 2,
  level: 0,
  emoji: "🧮",
  title: t("Subnet the Branch", "Subnet Cawangan", "为分店划分子网"),
  story: t(
    "KedaiKu split its warehouse network in two. Your branch got the upper half: 10.50.8.128/25. The old PCs still think in /24, so the ERP system erp.kedaiku.local is unreachable. Find and fix every wrong assumption.",
    "KedaiKu membahagi rangkaian gudangnya kepada dua. Cawangan anda dapat separuh atas: 10.50.8.128/25. PC lama masih berfikir dalam /24, jadi sistem ERP erp.kedaiku.local tidak dapat dicapai. Cari dan baiki setiap andaian yang salah.",
    "KedaiKu 把仓库网络一分为二。你的分店拿到上半部分：10.50.8.128/25。旧电脑还按 /24 配置，所以 ERP 系统 erp.kedaiku.local 连不上。找出并修正所有错误的假设。",
  ),
  objectives: [
    t("Work out the usable range of 10.50.8.128/25", "Kira julat boleh guna bagi 10.50.8.128/25", "算出 10.50.8.128/25 的可用地址范围"),
    t("Fix IPs, masks, gateways and DNS that assume /24", "Baiki IP, mask, gateway dan DNS yang mengandaikan /24", "修正按 /24 假设配置的 IP、掩码、网关和 DNS"),
    t("Reach the ERP server by name from all 3 PCs", "Sampai ke pelayan ERP dengan nama dari ketiga-tiga PC", "三台电脑都能用名字连到 ERP 服务器"),
  ],
  minutes: 12,
  learn: {
    points: [
      t("/25 = mask 255.255.255.128: the last octet splits into two halves of 128 (0–127 and 128–255).", "/25 = mask 255.255.255.128: oktet terakhir dibahagi dua, 128 setiap satu (0–127 dan 128–255).", "/25 = 掩码 255.255.255.128：最后一段分成两半，各 128 个（0–127 和 128–255）。"),
      t("In 10.50.8.128/25, .128 is the network and .255 the broadcast, so hosts use .129–.254.", "Dalam 10.50.8.128/25, .128 ialah rangkaian dan .255 siaran, jadi hos guna .129–.254.", "在 10.50.8.128/25 中，.128 是网络地址，.255 是广播地址，所以主机用 .129–.254。"),
      t("A PC with the wrong mask may still send, but the router only replies to its own subnet.", "PC dengan mask salah mungkin masih boleh menghantar, tetapi penghala hanya membalas subnetnya sendiri.", "掩码错的电脑也许还能发出去，但路由器只回复自己子网里的地址。"),
    ],
    example: {
      label: t("Another /25, worked out", "Satu lagi /25, dikira", "另一个 /25 的计算"),
      body: "192.168.40.0/25\nnetwork   192.168.40.0\nhosts     192.168.40.1 – 192.168.40.126\nbroadcast 192.168.40.127\nmask      255.255.255.128",
      note: t("Click the router to read its LAN address and mask before you change any PC.", "Klik penghala untuk membaca alamat LAN dan mask sebelum mengubah mana-mana PC.", "先点击路由器读出它的 LAN 地址和掩码，再修改电脑。"),
    },
  },
  prerequisites: ["office-network-setup"],
  difficulty: 3,
  xp: 160,
  points: 18,
  validator: "network",
  steps: [
    {
      title: t("Fix the /25 branch", "Baiki cawangan /25", "修好 /25 分店"),
      goal: t("All three PCs must reach erp.kedaiku.local.", "Ketiga-tiga PC mesti sampai ke erp.kedaiku.local.", "三台电脑都必须连到 erp.kedaiku.local。"),
      game: {
        type: "network",
        target: "10.60.0.20",
        hostName: "erp.kedaiku.local",
        state: {
          devices: [
            { id: "pc1", kind: "pc", label: "PC1", x: 70, y: 60, ip: "10.50.8.20", mask: "255.255.255.0", gateway: "10.50.8.129", dns: "10.60.0.20" },
            { id: "pc2", kind: "pc", label: "PC2", x: 70, y: 180, ip: "10.50.8.140", mask: "255.255.255.0", gateway: "10.50.8.1", dns: "10.60.0.20" },
            { id: "pc3", kind: "pc", label: "PC3", x: 70, y: 300, ip: "10.50.8.255", mask: "255.255.255.128", gateway: "10.50.8.129", dns: "" },
            { id: "sw", kind: "switch", label: "Switch", x: 235, y: 180 },
            { id: "rt", kind: "router", label: "Router", x: 390, y: 180, lanIp: "10.50.8.129", lanMask: "255.255.255.128", wanIp: "10.60.0.1", wanMask: "255.255.255.0" },
            { id: "srv", kind: "server", label: "Server", x: 530, y: 180, ip: "10.60.0.20", mask: "255.255.255.0", gateway: "10.60.0.1" },
          ],
          cables: [
            ["pc1", "sw"],
            ["pc2", "sw"],
            ["pc3", "sw"],
            ["sw", "rt"],
            ["rt", "srv"],
          ],
        },
      },
      hints: [
        t("Ping from each PC: one reply gets lost on the way back, one has no gateway, one has a reserved address.", "Ping dari setiap PC: satu balasan hilang dalam perjalanan pulang, satu tiada gateway, satu guna alamat terpelihara.", "从每台电脑 ping：一个回复在返回时丢失，一个找不到网关，一个用了保留地址。"),
        t("Every PC needs an address in .129–.254, mask 255.255.255.128, gateway 10.50.8.129 and DNS 10.60.0.20.", "Setiap PC perlukan alamat dalam .129–.254, mask 255.255.255.128, gateway 10.50.8.129 dan DNS 10.60.0.20.", "每台电脑都需要 .129–.254 内的地址、掩码 255.255.255.128、网关 10.50.8.129 和 DNS 10.60.0.20。"),
        t("PC1: 10.50.8.131 + mask 255.255.255.128. PC2: gateway 10.50.8.129. PC3: 10.50.8.132 + DNS 10.60.0.20.", "PC1: 10.50.8.131 + mask 255.255.255.128. PC2: gateway 10.50.8.129. PC3: 10.50.8.132 + DNS 10.60.0.20.", "PC1：10.50.8.131 + 掩码 255.255.255.128。PC2：网关 10.50.8.129。PC3：10.50.8.132 + DNS 10.60.0.20。"),
      ],
    },
  ],
  quiz: [
    {
      prompt: t("How many usable host addresses does a /25 subnet have?", "Berapa alamat hos boleh guna dalam subnet /25?", "/25 子网有多少个可用主机地址？"),
      options: [t("126", "126", "126"), t("128", "128", "128"), t("254", "254", "254")],
      answer: 0,
      why: t("128 addresses minus the network and broadcast addresses = 126.", "128 alamat tolak alamat rangkaian dan siaran = 126.", "128 个地址减去网络地址和广播地址 = 126。"),
    },
  ],
};
