import type { Text } from "@/i18n/config";
import type { Packet } from "../engine/shield";
import type { LabMission } from "./types";

const t = (en: string, ms: string, zh: string): Text => ({ en, ms, zh });

// Waves use documentation/test IP ranges for attackers. Route = which lane the packet travels.
const wave = (rows: [string, number, number, string, boolean, string][]): Packet[] =>
  rows.map(([ip, port, rate, payload, bad, label], i) => ({ id: `p${i + 1}`, ip, port, rate, payload, bad, label, route: i % 3 }));

// CYBER FORT · Explorer · Level 1 — first defence script: one if, one port.
export const shieldUp: LabMission = {
  id: "shield-up",
  zone: "cyber",
  stage: 0,
  level: 1,
  emoji: "🛡️",
  title: t("Shield Up: Stop the Telnet Wave", "Perisai Naik: Hentikan Gelombang Telnet", "护盾升起：挡住 Telnet 攻击波"),
  story: t(
    "Captain Aida: \"Agent, an attack wave is heading for the Universiti Harapan servers on port 23 — Telnet, an old login with no encryption. The shield runs YOUR script on every packet. Block Telnet, but let students reach the website.\"",
    "Kapten Aida: \"Ejen, gelombang serangan menuju pelayan Universiti Harapan di port 23 — Telnet, log masuk lama tanpa penyulitan. Perisai menjalankan skrip ANDA pada setiap paket. Sekat Telnet, tetapi biar pelajar sampai ke laman web.\"",
    "Aida 队长：“特工，一波攻击正冲向哈拉潘大学服务器的 23 端口——Telnet，一种没有加密的老式登录。护盾会对每个数据包运行你的脚本。挡住 Telnet，但要让学生能访问网站。”",
  ),
  objectives: [
    t("Write an if rule that checks packet.port", "Tulis peraturan if yang menyemak packet.port", "写一条检查 packet.port 的 if 规则"),
    t("Block every Telnet packet (port 23)", "Sekat setiap paket Telnet (port 23)", "拦截所有 Telnet 数据包（23 端口）"),
    t("Keep the website (port 443) open for students", "Biarkan laman web (port 443) terbuka untuk pelajar", "让学生能正常访问网站（443 端口）"),
  ],
  minutes: 6,
  learn: {
    points: [
      t("Data travels in small packets. Each packet has a source IP and a destination port (443 = secure website, 23 = Telnet).", "Data bergerak dalam paket kecil. Setiap paket ada IP sumber dan port destinasi (443 = laman web selamat, 23 = Telnet).", "数据以小数据包传输。每个包都有来源 IP 和目标端口（443 = 安全网站，23 = Telnet）。"),
      t("A firewall decides for each packet: block or allow. Your script is that decision.", "Tembok api memutuskan untuk setiap paket: sekat atau benarkan. Skrip anda ialah keputusan itu.", "防火墙对每个包做决定：拦截还是放行。你的脚本就是这个决定。"),
    ],
    example: {
      label: t("New ability: if", "Kebolehan baharu: if", "新能力：if"),
      body: "for packet in incoming:\n    if packet.port == 21:      # FTP\n        firewall.block(packet)\n# anything not blocked is allowed",
      note: t("== compares two values. The indented line only runs when the condition is true.", "== membandingkan dua nilai. Baris berinden hanya berjalan jika syarat benar.", "== 比较两个值。缩进的那一行只在条件成立时运行。"),
    },
  },
  prerequisites: [],
  difficulty: 1,
  xp: 100,
  points: 10,
  validator: "shield",
  steps: [
    {
      title: t("Defend the campus servers", "Pertahankan pelayan kampus", "保卫校园服务器"),
      goal: t("Run your script until no attack gets through and no student is blocked.", "Jalankan skrip sehingga tiada serangan lepas dan tiada pelajar disekat.", "运行脚本，直到没有攻击漏进来，也没有学生被拦。"),
      game: {
        type: "shield",
        serverHp: 3,
        par: 3,
        starter: "# The shield runs this loop for every packet.\nfor packet in incoming:\n    # Telnet uses port 23. Block it!\n    firewall.allow(packet)\n",
        tools: [
          { code: "if packet.port == 23:", tip: t("Check the packet's port", "Semak port paket", "检查数据包的端口"), isNew: true },
          { code: "firewall.block(packet)", tip: t("Stop this packet at the shield", "Hentikan paket ini di perisai", "在护盾处拦下这个包"), isNew: true },
          { code: "firewall.allow(packet)", tip: t("Let this packet through", "Benarkan paket ini lalu", "放行这个包") },
        ],
        wave: wave([
          ["175.136.20.4", 443, 3, "GET /timetable", false, "student"],
          ["203.0.113.66", 23, 4, "login root", true, "Telnet attack"],
          ["60.50.12.8", 443, 2, "GET /results", false, "student"],
          ["198.51.100.23", 23, 5, "login admin", true, "Telnet attack"],
          ["118.100.1.9", 443, 2, "GET /library", false, "student"],
          ["192.0.2.77", 23, 6, "login guest", true, "Telnet attack"],
          ["115.164.3.30", 443, 1, "GET /", false, "student"],
        ]),
      },
      hints: [
        t("Replace the allow line with a check: is this packet's port 23?", "Gantikan baris allow dengan semakan: adakah port paket ini 23?", "把 allow 那行换成一个判断：这个包的端口是 23 吗？"),
        t("Click the toolbox chip 'if packet.port == 23:' then put firewall.block(packet) on the next line, indented 4 more spaces.", "Klik cip 'if packet.port == 23:' kemudian letak firewall.block(packet) pada baris seterusnya, inden 4 ruang lagi.", "点工具箱的“if packet.port == 23:”，再在下一行多缩进 4 个空格写 firewall.block(packet)。"),
        t("for packet in incoming:\n    if packet.port == 23:\n        firewall.block(packet)", "for packet in incoming:\n    if packet.port == 23:\n        firewall.block(packet)", "for packet in incoming:\n    if packet.port == 23:\n        firewall.block(packet)"),
      ],
    },
  ],
  quiz: [
    {
      prompt: t("Why did students still reach the website after your rule?", "Mengapa pelajar masih boleh ke laman web selepas peraturan anda?", "为什么加了规则后学生仍能访问网站？"),
      options: [t("Their packets use port 443, so the if was false and they were allowed", "Paket mereka guna port 443, jadi if itu palsu dan mereka dibenarkan", "他们的包用 443 端口，if 不成立，所以被放行"), t("The shield was switched off", "Perisai dimatikan", "护盾被关掉了"), t("Students have no IP address", "Pelajar tiada alamat IP", "学生没有 IP 地址")],
      answer: 0,
      why: t("A rule only blocks what matches it. Specific rules protect without breaking normal use.", "Peraturan hanya menyekat apa yang sepadan. Peraturan khusus melindungi tanpa merosakkan penggunaan biasa.", "规则只拦截匹配的流量。精确的规则既能保护，又不影响正常使用。"),
    },
  ],
};

// CYBER FORT · Builder · Level 4 (Defensive security) — lists, "in", and a rate threshold that must not hit busy customers.
export const blacklistFlood: LabMission = {
  id: "shield-blacklist-flood",
  zone: "cyber",
  stage: 1,
  level: 4,
  emoji: "🌊",
  title: t("Blacklist & Flood Control", "Senarai Hitam & Kawalan Banjir", "黑名单与洪水控制"),
  story: t(
    "Captain Aida: \"KedaiKu's flash sale starts now. Last night's logs named two attackers: 203.0.113.66 and 198.51.100.7. Worse, botnets are flooding the shop with 150+ requests per second. Real shoppers are busy too — up to 40. Stop the bad traffic without killing the sale.\"",
    "Kapten Aida: \"Jualan kilat KedaiKu bermula sekarang. Log semalam menamakan dua penyerang: 203.0.113.66 dan 198.51.100.7. Lebih teruk, botnet membanjiri kedai dengan 150+ permintaan sesaat. Pembeli sebenar juga sibuk — sehingga 40. Hentikan trafik jahat tanpa mematikan jualan.\"",
    "Aida 队长：“KedaiKu 的限时抢购开始了。昨晚的日志指出两个攻击者：203.0.113.66 和 198.51.100.7。更糟的是，僵尸网络正以每秒 150 次以上的请求淹没商店。真实顾客也很忙——最多 40 次。挡住恶意流量，但别搞垮这场促销。”",
  ),
  objectives: [
    t("Store the known attackers in a list and check it with in", "Simpan penyerang dalam senarai dan semak dengan in", "把已知攻击者存进列表，用 in 检查"),
    t("Block floods with a packet.rate threshold", "Sekat banjir dengan had packet.rate", "用 packet.rate 阈值拦截洪水攻击"),
    t("Don't block a single busy shopper", "Jangan sekat walau seorang pembeli sibuk", "一个忙碌的顾客都不能误拦"),
  ],
  minutes: 9,
  learn: {
    points: [
      t("A list holds many values: blacklist = [\"a\", \"b\"]. packet.ip in blacklist is True when the IP is in it.", "Senarai menyimpan banyak nilai: blacklist = [\"a\", \"b\"]. packet.ip in blacklist bernilai True jika IP ada di dalamnya.", "列表能存多个值：blacklist = [\"a\", \"b\"]。IP 在列表里时，packet.ip in blacklist 为 True。"),
      t("packet.rate is requests per second. A DDoS flood is far above normal — pick a threshold between normal and attack.", "packet.rate ialah permintaan sesaat. Banjir DDoS jauh melebihi normal — pilih had antara normal dan serangan.", "packet.rate 是每秒请求数。DDoS 洪水远高于正常值——在正常和攻击之间选一个阈值。"),
    ],
    example: {
      label: t("New abilities: lists, in, elif", "Kebolehan baharu: senarai, in, elif", "新能力：列表、in、elif"),
      body: 'banned = ["192.0.2.9"]\nfor packet in incoming:\n    if packet.ip in banned:\n        firewall.block(packet)\n    elif packet.rate > 500:\n        firewall.block(packet)',
      note: t("elif is checked only when the if above was false.", "elif disemak hanya jika if di atasnya palsu.", "只有上面的 if 不成立时才会检查 elif。"),
    },
  },
  prerequisites: ["shield-up"],
  difficulty: 2,
  xp: 140,
  points: 16,
  validator: "shield",
  steps: [
    {
      title: t("Save the flash sale", "Selamatkan jualan kilat", "拯救限时抢购"),
      goal: t("Zero breaches, zero blocked shoppers.", "Sifar pencerobohan, sifar pembeli disekat.", "零突破，零误拦顾客。"),
      game: {
        type: "shield",
        serverHp: 3,
        par: 6,
        starter: "blacklist = []\nfor packet in incoming:\n    firewall.allow(packet)\n",
        tools: [
          { code: 'blacklist = ["203.0.113.66", "198.51.100.7"]', tip: t("A list of known attacker IPs", "Senarai IP penyerang", "已知攻击者 IP 列表"), isNew: true },
          { code: "if packet.ip in blacklist:", tip: t("Is the source IP in the list?", "Adakah IP sumber dalam senarai?", "来源 IP 在列表里吗？"), isNew: true },
          { code: "elif packet.rate > 100:", tip: t("Too many requests per second", "Terlalu banyak permintaan sesaat", "每秒请求过多"), isNew: true },
          { code: "firewall.block(packet)", tip: t("Stop this packet", "Hentikan paket ini", "拦下这个包") },
        ],
        wave: wave([
          ["175.136.20.4", 443, 30, "GET /sale", false, "shopper"],
          ["203.0.113.66", 443, 4, "POST /login", true, "known attacker"],
          ["45.9.9.9", 443, 180, "GET /sale", true, "DDoS bot"],
          ["60.50.12.8", 443, 40, "GET /cart", false, "busy shopper"],
          ["198.51.100.7", 443, 2, "GET /admin", true, "known attacker"],
          ["118.100.1.9", 443, 12, "GET /sale", false, "shopper"],
          ["45.9.9.10", 443, 150, "GET /sale", true, "DDoS bot"],
          ["115.164.3.30", 443, 38, "POST /checkout", false, "busy shopper"],
          ["45.9.9.11", 443, 210, "GET /", true, "DDoS bot"],
        ]),
      },
      hints: [
        t("Two problems, two rules: one for the named IPs, one for the huge request rate.", "Dua masalah, dua peraturan: satu untuk IP bernama, satu untuk kadar permintaan besar.", "两个问题，两条规则：一条针对点名的 IP，一条针对超高请求率。"),
        t("Shoppers go up to 40 and bots start at 150, so any threshold between them works — like 100.", "Pembeli sehingga 40 dan bot bermula 150, jadi had di antaranya berfungsi — seperti 100.", "顾客最多 40，机器人从 150 起，所以中间任何阈值都行——比如 100。"),
        t('blacklist = ["203.0.113.66", "198.51.100.7"]\nfor packet in incoming:\n    if packet.ip in blacklist:\n        firewall.block(packet)\n    elif packet.rate > 100:\n        firewall.block(packet)', 'blacklist = ["203.0.113.66", "198.51.100.7"]\nfor packet in incoming:\n    if packet.ip in blacklist:\n        firewall.block(packet)\n    elif packet.rate > 100:\n        firewall.block(packet)', 'blacklist = ["203.0.113.66", "198.51.100.7"]\nfor packet in incoming:\n    if packet.ip in blacklist:\n        firewall.block(packet)\n    elif packet.rate > 100:\n        firewall.block(packet)'),
      ],
    },
  ],
  quiz: [
    {
      prompt: t("Why not block everything with rate > 20?", "Mengapa tidak sekat semua dengan rate > 20?", "为什么不把 rate > 20 的全拦掉？"),
      options: [t("Busy real shoppers would be blocked — the attack would win anyway", "Pembeli sebenar yang sibuk akan disekat — serangan tetap menang", "忙碌的真实顾客会被拦——等于攻击者赢了"), t("Firewalls can't count to 20", "Tembok api tak boleh kira hingga 20", "防火墙数不到 20"), t("It would make the site faster", "Ia akan melajukan laman", "那会让网站更快")],
      answer: 0,
      why: t("Availability is part of security: a defence that blocks customers does the attacker's job.", "Ketersediaan sebahagian daripada keselamatan: pertahanan yang menyekat pelanggan membantu penyerang.", "可用性也是安全的一部分：拦住顾客的防御等于替攻击者完成了任务。"),
    },
  ],
};

// CYBER FORT · Builder · Level 2 (Web security) — payload signatures: precise detection vs false positives.
export const injectionFilter: LabMission = {
  id: "shield-injection-filter",
  zone: "cyber",
  stage: 1,
  level: 2,
  emoji: "💉",
  title: t("Tune the Injection Filter", "Laraskan Penapis Suntikan", "调校注入过滤器"),
  story: t(
    "Captain Aida: \"Bank XYZ's web filter is a disaster. It blocks customers named O'Reilly and anyone searching 'drop shipping' — yet a script-injection attack got through yesterday. Rewrite the signatures so attacks stop and customers don't.\"",
    "Kapten Aida: \"Penapis web Bank XYZ teruk. Ia menyekat pelanggan bernama O'Reilly dan sesiapa yang mencari 'drop shipping' — tetapi serangan suntikan skrip lepas semalam. Tulis semula tandatangan supaya serangan berhenti dan pelanggan tidak.\"",
    "Aida 队长：“Bank XYZ 的网页过滤器一团糟。它拦住名叫 O'Reilly 的客户和搜索“drop shipping”的人——昨天却放进了一次脚本注入攻击。重写特征规则，挡住攻击，放过客户。”",
  ),
  objectives: [
    t("Read packet.payload and match attack signatures with in", "Baca packet.payload dan padankan tandatangan serangan dengan in", "读取 packet.payload，用 in 匹配攻击特征"),
    t("Catch SQL injection and script injection", "Tangkap suntikan SQL dan suntikan skrip", "抓住 SQL 注入和脚本注入"),
    t("Zero false positives on real customers", "Sifar positif palsu pada pelanggan sebenar", "对真实客户零误报"),
  ],
  minutes: 10,
  learn: {
    points: [
      t("Injection hides commands inside normal input: ' OR 1=1 tricks a login query; <script> runs code in someone's browser.", "Suntikan menyembunyikan arahan dalam input biasa: ' OR 1=1 menipu pertanyaan log masuk; <script> menjalankan kod dalam pelayar orang lain.", "注入把命令藏在正常输入里：' OR 1=1 能骗过登录查询；<script> 会在别人的浏览器里运行代码。"),
      t("\"text\" in packet.payload checks if the payload contains that text (ignoring upper/lower case).", "\"teks\" in packet.payload menyemak sama ada payload mengandungi teks itu (abaikan huruf besar/kecil).", "\"文本\" in packet.payload 检查载荷是否包含这段文本（不区分大小写）。"),
      t("Signatures too broad = false positives. Signatures too narrow = missed attacks. Real filters (WAFs) fight this trade-off; the real fix is parameterised queries and output encoding.", "Tandatangan terlalu luas = positif palsu. Terlalu sempit = serangan terlepas. Penapis sebenar (WAF) bergelut dengan ini; penyelesaian sebenar ialah pertanyaan berparameter dan pengekodan output.", "特征太宽 = 误报；太窄 = 漏报。真实的 WAF 一直在权衡这一点；根本解决办法是参数化查询和输出编码。"),
    ],
    example: {
      label: t("Broad vs precise", "Luas vs tepat", "宽泛 vs 精确"),
      body: '"\'" in packet.payload          # blocks the name O\'Reilly ✗\n"\' or " in packet.payload      # matches admin\' OR 1=1 ✓',
      note: t("Match the attack pattern, not a single character that normal people also type.", "Padankan corak serangan, bukan satu aksara yang orang biasa juga taip.", "匹配攻击模式，而不是普通人也会输入的单个字符。"),
    },
  },
  prerequisites: ["shield-up"],
  difficulty: 3,
  xp: 160,
  points: 18,
  validator: "shield",
  steps: [
    {
      title: t("Precise signatures", "Tandatangan tepat", "精确特征"),
      goal: t("Block all 4 injections, block no customer.", "Sekat semua 4 suntikan, jangan sekat pelanggan.", "拦下全部 4 次注入，不拦任何客户。"),
      game: {
        type: "shield",
        serverHp: 2,
        par: 4,
        starter: "for packet in incoming:\n    # Too broad! This blocks real customers and misses <script>.\n    if \"'\" in packet.payload or \"drop\" in packet.payload:\n        firewall.block(packet)\n",
        tools: [
          { code: "if \"' or \" in packet.payload:", tip: t("SQL injection: ' OR …", "Suntikan SQL: ' OR …", "SQL 注入：' OR …"), isNew: true },
          { code: 'or "drop table" in packet.payload', tip: t("Destructive SQL command", "Arahan SQL yang merosakkan", "破坏性 SQL 命令"), isNew: true },
          { code: 'or "<script" in packet.payload', tip: t("Script injection (XSS)", "Suntikan skrip (XSS)", "脚本注入（XSS）"), isNew: true },
          { code: "firewall.block(packet)", tip: t("Stop this packet", "Hentikan paket ini", "拦下这个包") },
        ],
        wave: wave([
          ["175.136.20.4", 443, 3, "name=O'Reilly&city=Ipoh", false, "customer O'Reilly"],
          ["203.0.113.66", 443, 2, "user=admin' OR 1=1 --", true, "SQL injection"],
          ["60.50.12.8", 443, 2, "search=drop shipping ideas", false, "customer search"],
          ["198.51.100.7", 443, 1, "q=1; DROP TABLE accounts", true, "SQL injection"],
          ["118.100.1.9", 443, 2, "comment=I love this <3", false, "customer comment"],
          ["192.0.2.77", 443, 1, "msg=<script>steal(cookie)</script>", true, "script injection"],
          ["115.164.3.30", 443, 2, "q=table lamp", false, "customer search"],
          ["203.0.113.90", 443, 1, "user=x' or '1'='1", true, "SQL injection"],
        ]),
      },
      hints: [
        t("Press RUN first and read the feed: which customers does the broad rule hit?", "Tekan JALANKAN dahulu dan baca suapan: pelanggan mana yang terkena peraturan luas itu?", "先按启动看警报流：宽泛规则误伤了哪些客户？"),
        t("Use three precise signatures joined with or: \"' or \", \"drop table\" and \"<script\".", "Guna tiga tandatangan tepat digabung dengan or: \"' or \", \"drop table\" dan \"<script\".", "用 or 连接三个精确特征：\"' or \"、\"drop table\" 和 \"<script\"。"),
        t("for packet in incoming:\n    if \"' or \" in packet.payload or \"drop table\" in packet.payload or \"<script\" in packet.payload:\n        firewall.block(packet)", "for packet in incoming:\n    if \"' or \" in packet.payload or \"drop table\" in packet.payload or \"<script\" in packet.payload:\n        firewall.block(packet)", "for packet in incoming:\n    if \"' or \" in packet.payload or \"drop table\" in packet.payload or \"<script\" in packet.payload:\n        firewall.block(packet)"),
      ],
    },
  ],
  quiz: [
    {
      prompt: t("What is the real long-term fix for SQL injection in the bank's code?", "Apakah penyelesaian jangka panjang sebenar untuk suntikan SQL dalam kod bank?", "银行代码中 SQL 注入真正的长期解决办法是什么？"),
      options: [t("Parameterised queries, so input is never run as SQL", "Pertanyaan berparameter, supaya input tidak dijalankan sebagai SQL", "参数化查询，让输入永远不会被当作 SQL 执行"), t("A longer blacklist of words", "Senarai hitam perkataan yang lebih panjang", "更长的关键词黑名单"), t("Blocking every apostrophe", "Menyekat setiap apostrof", "拦截所有单引号")],
      answer: 0,
      why: t("Filters are a safety net. Parameterised queries remove the vulnerability itself.", "Penapis hanyalah jaring keselamatan. Pertanyaan berparameter menghapuskan kelemahan itu sendiri.", "过滤器只是安全网；参数化查询才能消除漏洞本身。"),
    },
  ],
};
