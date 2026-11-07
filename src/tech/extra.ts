import type { Text } from "@/i18n/config";
import type { Mission, QueryTable } from "./types";

// Extra Cyber Fort and Data Port missions that use the hands-on labs
// (cipher wheel, live SQL). Made-up companies and people only.

const t = (en: string, ms: string, zh: string): Text => ({ en, ms, zh });

const students: QueryTable = {
  name: "students",
  columns: ["name", "state", "score", "club"],
  rows: [
    ["Aina", "Penang", 91, "Robotics"],
    ["Wei Jie", "Johor", 78, "Chess"],
    ["Kavitha", "Penang", 84, "Debate"],
    ["Daniel", "Sabah", 66, "Robotics"],
    ["Farah", "Selangor", 95, "Debate"],
    ["Hafiz", "Penang", 72, "Chess"],
    ["Mei Ling", "Selangor", 88, "Robotics"],
    ["Arjun", "Johor", 81, "Debate"],
  ],
};

const orders: QueryTable = {
  name: "orders",
  columns: ["order_id", "region", "product", "amount"],
  rows: [
    [1, "North", "Nasi Box", 12],
    [2, "Central", "Teh Tarik", 4],
    [3, "Central", "Nasi Box", 12],
    [4, "South", "Roti Set", 7],
    [5, "North", "Teh Tarik", 4],
    [6, "Central", "Roti Set", 7],
    [7, "Central", "Nasi Box", 12],
    [8, "East", "Nasi Box", 12],
    [9, "South", "Nasi Box", 12],
    [10, "Central", "Teh Tarik", 4],
    [11, "North", "Nasi Box", 12],
    [12, "Central", "Teh Tarik", 4],
  ],
};

export const extraCyber: Mission[] = [
  {
    id: "secret-codes",
    district: "cyber",
    tier: 0,
    emoji: "🗝️",
    ticket: "CF-104",
    title: t("Secret Codes", "Kod Rahsia", "秘密密码"),
    brief: t(
      "The coding club found scrambled notes in the computer lab. Crack them with the oldest cipher in history — and learn why modern encryption is much stronger.",
      "Kelab koding menemui nota berselerak di makmal komputer. Pecahkannya dengan sifer tertua dalam sejarah — dan belajar mengapa penyulitan moden jauh lebih kuat.",
      "编程社在电脑室发现了打乱的字条。用历史上最古老的密码破解它们——再了解为什么现代加密强得多。",
    ),
    learn: {
      points: [
        t("Encryption scrambles a message so only someone with the key can read it.", "Penyulitan mengacak mesej supaya hanya orang yang ada kunci boleh membacanya.", "加密会把消息打乱，只有拿到密钥的人才能读懂。"),
        t("The Caesar cipher shifts every letter by the same number: with shift 3, A→D, B→E, Z→C.", "Sifer Caesar menganjak setiap huruf dengan nombor yang sama: anjakan 3, A→D, B→E, Z→C.", "凯撒密码把每个字母移动同样的位数：位移 3 时 A→D、B→E、Z→C。"),
        t("It has only 25 possible keys, so a computer breaks it instantly. Modern ciphers like AES have more keys than atoms on Earth.", "Ia hanya ada 25 kunci, jadi komputer memecahkannya serta-merta. Sifer moden seperti AES ada lebih banyak kunci daripada atom di Bumi.", "它只有 25 种钥匙，电脑瞬间就能破解。AES 等现代密码的钥匙数比地球上的原子还多。"),
      ],
      example: { label: t("Shift 3", "Anjakan 3", "位移 3"), body: "HELLO  →  KHOOR" },
    },
    tasks: [
      { kind: "cipher", prompt: t("Crack note #1.", "Pecahkan nota #1.", "破解第 1 张字条。"), secret: "PHHW DW WKH OLEUDUB", shift: 3, why: t("MEET AT THE LIBRARY — shift 3, the one Julius Caesar used.", "MEET AT THE LIBRARY — anjakan 3, yang digunakan Julius Caesar.", "MEET AT THE LIBRARY——位移 3，正是凯撒用过的。") },
      { kind: "cipher", prompt: t("Crack note #2. The shift is different this time.", "Pecahkan nota #2. Anjakan berbeza kali ini.", "破解第 2 张字条。这次位移不一样。"), secret: "ULCLY ZOHYL FVBY VAW", shift: 7, why: t("NEVER SHARE YOUR OTP — you tried shifts until words appeared. That's a brute-force attack, and it's why short keys are weak.", "NEVER SHARE YOUR OTP — anda cuba anjakan sehingga perkataan muncul. Itulah serangan brute-force, dan sebab kunci pendek lemah.", "NEVER SHARE YOUR OTP——你一个个试位移直到出现单词。这就是暴力破解，也是短钥匙不安全的原因。") },
    ],
    boss: [
      { kind: "input", prompt: t("Encrypt the letter A with a Caesar shift of 3. Type the letter.", "Sulitkan huruf A dengan anjakan Caesar 3. Taip hurufnya.", "用凯撒位移 3 加密字母 A，输入结果字母。"), answer: "D", why: t("A → B → C → D.", "A → B → C → D.", "A → B → C → D。") },
      { kind: "choice", prompt: t("Why is the Caesar cipher NOT safe for real secrets?", "Mengapa sifer Caesar TIDAK selamat untuk rahsia sebenar?", "为什么凯撒密码不适合保护真正的秘密？"), options: [t("Only 25 keys — try them all in seconds", "Hanya 25 kunci — cuba semua dalam beberapa saat", "只有 25 把钥匙——几秒就能全试完"), t("It only works in English", "Ia hanya berfungsi dalam bahasa Inggeris", "只能用于英文"), t("It's illegal", "Ia menyalahi undang-undang", "它是违法的")], answer: 0, why: t("A tiny key space means brute force wins. Real systems use AES with 128- or 256-bit keys.", "Ruang kunci kecil bermakna brute-force menang. Sistem sebenar guna AES dengan kunci 128 atau 256 bit.", "钥匙空间太小，暴力破解必胜。真实系统用 128 或 256 位密钥的 AES。") },
      { kind: "choice", prompt: t("The padlock 🔒 in your browser means…", "Ikon mangga 🔒 dalam pelayar bermaksud…", "浏览器里的小锁 🔒 表示…"), options: [t("Traffic between you and the site is encrypted", "Trafik antara anda dan laman disulitkan", "你和网站之间的通信已加密"), t("The website is honest and safe", "Laman web itu jujur dan selamat", "这个网站是诚实安全的"), t("The site is run by the government", "Laman dikendalikan oleh kerajaan", "网站由政府运营")], answer: 0, why: t("HTTPS hides your data from eavesdroppers, but scam sites can have a padlock too. Still check the domain!", "HTTPS menyembunyikan data daripada pengintip, tetapi laman scam juga boleh ada mangga. Tetap semak domain!", "HTTPS 防止别人偷看数据，但诈骗网站也可以有小锁。还是要看域名！") },
    ],
  },
  {
    id: "port-patrol",
    district: "cyber",
    tier: 1,
    emoji: "🚪",
    ticket: "CF-204",
    title: t("Port Patrol", "Rondaan Port", "端口巡逻"),
    brief: t(
      "KedaiKu's new web server was put online with every door open. A scan shows 6 open ports. Decide which must stay open and which must be shut today.",
      "Pelayan web baharu KedaiKu dihidupkan dengan semua pintu terbuka. Imbasan menunjukkan 6 port terbuka. Tentukan mana perlu kekal terbuka dan mana perlu ditutup hari ini.",
      "KedaiKu 的新网站服务器上线时所有门都开着。扫描显示 6 个端口开放。决定哪些要保留，哪些今天就得关。",
    ),
    learn: {
      points: [
        t("A port is a numbered door on a server. Each service listens on one: web 80/443, SSH 22, database 3306.", "Port ialah pintu bernombor pada pelayan. Setiap perkhidmatan mendengar pada satu: web 80/443, SSH 22, pangkalan data 3306.", "端口是服务器上编了号的门。每个服务守一个：网页 80/443、SSH 22、数据库 3306。"),
        t("Attack surface = everything an attacker can reach. Fewer open ports = smaller attack surface.", "Permukaan serangan = semua yang boleh dicapai penyerang. Kurang port terbuka = permukaan serangan lebih kecil.", "攻击面 = 攻击者能接触到的一切。开放端口越少，攻击面越小。"),
        t("Least privilege: open only what the public needs. Admin access goes through a VPN.", "Keistimewaan minimum: buka hanya apa yang orang awam perlukan. Akses admin melalui VPN.", "最小权限：只开放公众需要的。管理员访问走 VPN。"),
      ],
      example: { label: t("Scan result", "Hasil imbasan", "扫描结果"), body: "PORT     STATE  SERVICE\n22/tcp   open   ssh\n80/tcp   open   http\n443/tcp  open   https\n445/tcp  open   smb\n3306/tcp open   mysql\n3389/tcp open   rdp" },
    },
    tasks: [
      {
        kind: "sort",
        prompt: t("For a public online shop: which ports stay open to the internet?", "Untuk kedai dalam talian awam: port mana kekal terbuka kepada internet?", "对于公开的网店：哪些端口保持对互联网开放？"),
        buckets: [
          { id: "open", label: t("Keep open to everyone", "Kekal terbuka kepada semua", "对所有人开放") },
          { id: "closed", label: t("Close (VPN / internal only)", "Tutup (VPN / dalaman sahaja)", "关闭（仅 VPN / 内部）") },
        ],
        items: [
          { text: t("443 HTTPS — the shop website", "443 HTTPS — laman kedai", "443 HTTPS——网店页面"), bucket: "open" },
          { text: t("80 HTTP — only to redirect to HTTPS", "80 HTTP — hanya untuk ubah hala ke HTTPS", "80 HTTP——只用来跳转到 HTTPS"), bucket: "open" },
          { text: t("22 SSH — admin login", "22 SSH — log masuk admin", "22 SSH——管理员登录"), bucket: "closed" },
          { text: t("3306 MySQL — customer database", "3306 MySQL — pangkalan data pelanggan", "3306 MySQL——客户数据库"), bucket: "closed" },
          { text: t("3389 RDP — remote desktop", "3389 RDP — desktop jauh", "3389 RDP——远程桌面"), bucket: "closed" },
          { text: t("445 SMB — file sharing", "445 SMB — perkongsian fail", "445 SMB——文件共享"), bucket: "closed" },
        ],
      },
      {
        kind: "spot",
        view: "log",
        header: "firewall.log",
        prompt: t("Tap the 3 log lines that show an attack in progress.", "Tekan 3 baris log yang menunjukkan serangan sedang berlaku.", "点出 3 条显示正在被攻击的日志。"),
        lines: [
          [{ text: "09:01:12 ALLOW 175.136.20.4 → :443 GET /products" }],
          [{ text: "09:01:13 " }, { text: "DENY 45.83.10.9 → :22,:23,:25,:80,:110,:143,:445", flag: t("One IP touching many ports in one second = a port scan (reconnaissance).", "Satu IP menyentuh banyak port dalam satu saat = imbasan port (peninjauan).", "一个 IP 一秒内碰很多端口 = 端口扫描（侦察）。") }],
          [{ text: "09:02:40 ALLOW 60.53.11.8 → :443 POST /cart" }],
          [{ text: "09:03:05 " }, { text: "FAIL ssh root@server x 412 attempts", flag: t("Hundreds of failed root logins = brute-force password attack.", "Ratusan log masuk root gagal = serangan kata laluan brute-force.", "数百次 root 登录失败 = 暴力破解密码。") }],
          [{ text: "09:03:30 ALLOW 113.210.5.2 → :443 GET /checkout" }],
          [{ text: "09:04:10 " }, { text: "ALLOW 45.83.10.9 → :3306 SELECT * FROM customers", flag: t("The scanning IP is now reading the customer database directly — a breach. Port 3306 must not be public.", "IP pengimbas kini membaca pangkalan data pelanggan terus — pencerobohan. Port 3306 tidak boleh terbuka kepada awam.", "刚才扫描的 IP 现在直接读取客户数据库——数据泄露。3306 端口不能公开。") }],
        ],
      },
    ],
    boss: [
      { kind: "input", prompt: t("Which port does SSH use by default?", "Port apakah yang digunakan SSH secara lalai?", "SSH 默认使用哪个端口？"), answer: "22", why: t("SSH = 22. Admins should reach it only through a VPN, with key-based login.", "SSH = 22. Admin patut mencapainya hanya melalui VPN, dengan log masuk berasaskan kunci.", "SSH = 22。管理员应只通过 VPN、用密钥登录访问。") },
      { kind: "choice", prompt: t("Best fix for 412 failed SSH logins?", "Pembaikan terbaik untuk 412 log masuk SSH gagal?", "针对 412 次 SSH 登录失败，最好的处理是？"), options: [t("Disable password login, use SSH keys and rate-limit/ban the IP", "Lumpuhkan log masuk kata laluan, guna kunci SSH dan hadkan/sekat IP", "禁用密码登录、改用 SSH 密钥并限速/封禁该 IP"), t("Change the password to 'Root2026!'", "Tukar kata laluan kepada 'Root2026!'", "把密码改成“Root2026!”"), t("Ignore it — they failed", "Abaikan — mereka gagal", "不用管——他们失败了")], answer: 0, why: t("Keys can't be guessed, and blocking repeated failures (e.g. fail2ban) stops the attack.", "Kunci tidak boleh diteka, dan menyekat kegagalan berulang (cth. fail2ban) menghentikan serangan.", "密钥猜不到，封禁反复失败的 IP（如 fail2ban）能阻止攻击。") },
      { kind: "choice", prompt: t("'Open only the ports the public needs' is the principle of…", "'Buka hanya port yang diperlukan orang awam' ialah prinsip…", "“只开放公众需要的端口”是哪个原则？"), options: [t("Least privilege", "Keistimewaan minimum", "最小权限"), t("Open by default", "Terbuka secara lalai", "默认开放"), t("Security through obscurity", "Keselamatan melalui kekaburan", "通过隐藏实现安全")], answer: 0, why: t("Give every user, app and port only the access it truly needs.", "Beri setiap pengguna, aplikasi dan port hanya akses yang benar-benar diperlukan.", "只给每个用户、应用和端口真正需要的权限。") },
    ],
  },
  {
    id: "threat-model",
    district: "cyber",
    tier: 2,
    emoji: "🧩",
    ticket: "CF-304",
    title: t("Threat Model: STRIDE", "Model Ancaman: STRIDE", "威胁建模：STRIDE"),
    brief: t(
      "NasiKu Delivery is launching a new ordering app next month. As the security engineer, run a STRIDE threat-modelling session before a single user signs up.",
      "NasiKu Delivery melancarkan aplikasi pesanan baharu bulan depan. Sebagai jurutera keselamatan, jalankan sesi pemodelan ancaman STRIDE sebelum seorang pengguna pun mendaftar.",
      "NasiKu Delivery 下个月要上线新的点餐 App。作为安全工程师，在第一个用户注册之前主持一次 STRIDE 威胁建模。",
    ),
    learn: {
      points: [
        t("Threat modelling = finding what can go wrong while the system is still on the whiteboard — the cheapest time to fix it.", "Pemodelan ancaman = mencari apa yang boleh salah semasa sistem masih di papan putih — masa paling murah untuk membaikinya.", "威胁建模 = 在系统还在白板上时找出可能出错的地方——这时修复成本最低。"),
        t("STRIDE: Spoofing (fake identity), Tampering (changing data), Repudiation (denying actions), Information disclosure (leaks), Denial of service, Elevation of privilege.", "STRIDE: Spoofing (identiti palsu), Tampering (ubah data), Repudiation (menafikan tindakan), Information disclosure (kebocoran), Denial of service, Elevation of privilege.", "STRIDE：Spoofing 冒充身份、Tampering 篡改数据、Repudiation 抵赖、Information disclosure 信息泄露、Denial of service 拒绝服务、Elevation of privilege 权限提升。"),
        t("Every threat gets a mitigation: MFA for spoofing, server-side checks for tampering, audit logs for repudiation, rate limits for DoS.", "Setiap ancaman ada mitigasi: MFA untuk spoofing, semakan sisi pelayan untuk tampering, log audit untuk repudiation, had kadar untuk DoS.", "每个威胁都要有对策：冒充用 MFA，篡改用服务端校验，抵赖用审计日志，DoS 用限速。"),
      ],
    },
    tasks: [
      {
        kind: "sort",
        prompt: t("Classify each threat with STRIDE.", "Kelaskan setiap ancaman dengan STRIDE.", "用 STRIDE 给每个威胁分类。"),
        buckets: [
          { id: "s", label: t("Spoofing", "Spoofing", "冒充 Spoofing") },
          { id: "t", label: t("Tampering", "Tampering", "篡改 Tampering") },
          { id: "r", label: t("Repudiation", "Repudiation", "抵赖 Repudiation") },
          { id: "i", label: t("Info disclosure", "Kebocoran maklumat", "信息泄露") },
          { id: "d", label: t("Denial of service", "Penafian perkhidmatan", "拒绝服务") },
          { id: "e", label: t("Elevation of privilege", "Peningkatan keistimewaan", "权限提升") },
        ],
        items: [
          { text: t("Attacker logs in with a stolen session cookie", "Penyerang log masuk dengan kuki sesi yang dicuri", "攻击者用偷来的会话 Cookie 登录"), bucket: "s" },
          { text: t("User edits the request to change price from RM12 to RM0.01", "Pengguna mengubah permintaan untuk menukar harga RM12 kepada RM0.01", "用户篡改请求把价格从 RM12 改成 RM0.01"), bucket: "t" },
          { text: t("Rider claims 'I never cancelled that order' and there is no log", "Penghantar kata 'Saya tak pernah batalkan pesanan itu' dan tiada log", "骑手说“我从没取消那单”，而且没有日志"), bucket: "r" },
          { text: t("API returns other customers' phone numbers", "API memulangkan nombor telefon pelanggan lain", "API 返回了其他顾客的电话号码"), bucket: "i" },
          { text: t("A botnet sends 50,000 login requests per second", "Botnet menghantar 50,000 permintaan log masuk sesaat", "僵尸网络每秒发 5 万次登录请求"), bucket: "d" },
          { text: t("Normal user calls /admin/refund and it works", "Pengguna biasa memanggil /admin/refund dan ia berjaya", "普通用户调用 /admin/refund 竟然成功"), bucket: "e" },
        ],
      },
      { kind: "order", prompt: t("Order a threat-modelling session.", "Susun sesi pemodelan ancaman.", "把威胁建模流程排好顺序。"), steps: [t("Draw the data-flow diagram (users, app, API, database)", "Lukis rajah aliran data (pengguna, aplikasi, API, pangkalan data)", "画数据流图（用户、App、API、数据库）"), t("Mark trust boundaries where data crosses", "Tandakan sempadan kepercayaan di mana data merentas", "标出数据穿越的信任边界"), t("List threats with STRIDE", "Senaraikan ancaman dengan STRIDE", "用 STRIDE 列出威胁"), t("Rate each risk (likelihood × impact)", "Nilai setiap risiko (kebarangkalian × impak)", "评估每个风险（可能性 × 影响）"), t("Choose mitigations and assign owners", "Pilih mitigasi dan tetapkan pemilik", "选择对策并指定负责人"), t("Verify fixes with tests before launch", "Sahkan pembaikan dengan ujian sebelum pelancaran", "上线前用测试验证修复")], why: t("Draw, find, rate, fix, verify — repeat whenever the design changes.", "Lukis, cari, nilai, baiki, sahkan — ulang setiap kali reka bentuk berubah.", "画图、找威胁、评估、修复、验证——设计变了就再来一次。") },
    ],
    boss: [
      { kind: "choice", prompt: t("Best mitigation for the RM0.01 price tampering?", "Mitigasi terbaik untuk pengubahan harga RM0.01?", "针对 RM0.01 改价篡改，最好的对策是？"), options: [t("Calculate the price on the server from the product ID", "Kira harga di pelayan berdasarkan ID produk", "在服务端根据商品 ID 计算价格"), t("Hide the price field with CSS", "Sembunyikan medan harga dengan CSS", "用 CSS 隐藏价格字段"), t("Ask users to be honest", "Minta pengguna jujur", "请用户诚实")], answer: 0, why: t("Never trust values from the client. The server decides the price.", "Jangan percaya nilai dari klien. Pelayan yang menentukan harga.", "永远不要信任客户端传来的值，价格由服务端决定。") },
      { kind: "choice", prompt: t("Which control best stops the 50,000 requests/second attack?", "Kawalan mana paling baik menghentikan serangan 50,000 permintaan/saat?", "哪种控制最能阻止每秒 5 万次请求的攻击？"), options: [t("Rate limiting and a CDN/WAF", "Had kadar dan CDN/WAF", "限速加 CDN/WAF"), t("Longer passwords", "Kata laluan lebih panjang", "更长的密码"), t("Encrypting the database", "Menyulitkan pangkalan data", "加密数据库")], answer: 0, why: t("Denial of service is about volume — absorb and limit it before it reaches the app.", "Penafian perkhidmatan berkaitan jumlah — serap dan hadkan sebelum sampai ke aplikasi.", "拒绝服务攻击拼的是流量——在到达应用前吸收并限制。") },
      { kind: "choice", prompt: t("Audit logs with timestamps mainly defend against…", "Log audit dengan cap masa terutamanya melindungi daripada…", "带时间戳的审计日志主要防范…"), options: [t("Repudiation", "Repudiation", "抵赖"), t("Spoofing", "Spoofing", "冒充"), t("Denial of service", "Penafian perkhidmatan", "拒绝服务")], answer: 0, why: t("Logs prove who did what and when, so nobody can deny an action.", "Log membuktikan siapa buat apa dan bila, jadi tiada siapa boleh menafikan tindakan.", "日志能证明谁在何时做了什么，没人能抵赖。") },
    ],
  },
];

export const extraData: Mission[] = [
  {
    id: "probability-arcade",
    district: "data",
    tier: 0,
    emoji: "🎲",
    ticket: "DP-104",
    title: t("Probability Arcade", "Arked Kebarangkalian", "概率游戏厅"),
    brief: t(
      "The school carnival has a lucky-draw game. Before you spend your tokens, work out the real chances like a data scientist.",
      "Karnival sekolah ada permainan cabutan bertuah. Sebelum belanja token, kira peluang sebenar seperti saintis data.",
      "学校嘉年华有个抽奖游戏。花代币之前，像数据科学家一样算出真实的概率。",
    ),
    learn: {
      points: [
        t("Probability = favourable outcomes ÷ all possible outcomes. It goes from 0 (impossible) to 1 (certain).", "Kebarangkalian = hasil yang diingini ÷ semua hasil yang mungkin. Dari 0 (mustahil) hingga 1 (pasti).", "概率 = 有利结果 ÷ 所有可能结果，范围从 0（不可能）到 1（必然）。"),
        t("Independent events multiply: two coin heads in a row = ½ × ½ = ¼ = 25%.", "Peristiwa tak bersandar didarab: dua kepala syiling berturut-turut = ½ × ½ = ¼ = 25%.", "独立事件相乘：连续两次正面 = ½ × ½ = ¼ = 25%。"),
        t("Past results don't change the next fair coin flip. Believing they do is the gambler's fallacy.", "Keputusan lalu tidak mengubah lambungan syiling adil seterusnya. Mempercayainya ialah kesilapan penjudi.", "过去的结果不会影响下一次公平抛硬币。以为会影响，就是赌徒谬误。"),
      ],
      example: { label: t("A bag with 3 red and 2 blue balls", "Beg dengan 3 bola merah dan 2 biru", "袋里有 3 红 2 蓝"), body: "P(red) = 3 / 5 = 0.6 = 60%" },
    },
    tasks: [
      {
        kind: "sort",
        prompt: t("How likely is each event?", "Sejauh mana kemungkinan setiap peristiwa?", "每个事件的可能性有多大？"),
        buckets: [
          { id: "no", label: t("Impossible (0)", "Mustahil (0)", "不可能 (0)") },
          { id: "low", label: t("Unlikely", "Tidak mungkin", "不太可能") },
          { id: "half", label: t("Even chance (½)", "Peluang sama (½)", "一半机会 (½)") },
          { id: "yes", label: t("Certain (1)", "Pasti (1)", "必然 (1)") },
        ],
        items: [
          { text: t("Rolling a 7 on a normal 6-sided die", "Mendapat 7 pada dadu 6 sisi biasa", "普通六面骰子掷出 7"), bucket: "no" },
          { text: t("Rolling a 6 on a die", "Mendapat 6 pada dadu", "骰子掷出 6"), bucket: "low" },
          { text: t("A fair coin landing heads", "Syiling adil jatuh kepala", "公平硬币正面朝上"), bucket: "half" },
          { text: t("Rolling a number less than 7 on a die", "Mendapat nombor kurang daripada 7 pada dadu", "骰子掷出小于 7 的数"), bucket: "yes" },
          { text: t("Winning a lucky draw with 1 ticket out of 500", "Menang cabutan bertuah dengan 1 tiket daripada 500", "500 张奖券里只有 1 张中奖"), bucket: "low" },
        ],
      },
      { kind: "input", prompt: t("A box has 4 winning cards and 16 losing cards. What is the chance of winning, in %?", "Kotak ada 4 kad menang dan 16 kad kalah. Apakah peluang menang, dalam %?", "盒子里有 4 张中奖卡和 16 张不中卡。中奖概率是多少 %？"), answer: "20", unit: "%", why: t("4 ÷ 20 total cards = 0.2 = 20%.", "4 ÷ 20 kad = 0.2 = 20%.", "4 ÷ 20 张 = 0.2 = 20%。") },
    ],
    boss: [
      { kind: "input", prompt: t("Two fair coins are flipped. Chance that BOTH land heads, in %?", "Dua syiling adil dilambung. Peluang KEDUA-DUA jatuh kepala, dalam %?", "抛两枚公平硬币，两枚都是正面的概率是多少 %？"), answer: "25", unit: "%", why: t("½ × ½ = ¼ = 25%.", "½ × ½ = ¼ = 25%.", "½ × ½ = ¼ = 25%。") },
      { kind: "choice", prompt: t("A coin landed heads 5 times in a row. Next flip?", "Syiling jatuh kepala 5 kali berturut-turut. Lambungan seterusnya?", "硬币连续 5 次正面。下一次呢？"), options: [t("Tails is more likely now", "Ekor lebih mungkin sekarang", "现在反面更可能"), t("Still 50/50", "Masih 50/50", "仍然 50/50"), t("Heads is more likely now", "Kepala lebih mungkin sekarang", "现在正面更可能")], answer: 1, why: t("A fair coin has no memory. Each flip is independent.", "Syiling adil tiada ingatan. Setiap lambungan tak bersandar.", "公平硬币没有记忆，每次都是独立的。") },
      { kind: "input", prompt: t("Chance of rolling an even number on a 6-sided die, in %?", "Peluang mendapat nombor genap pada dadu 6 sisi, dalam %?", "六面骰子掷出偶数的概率是多少 %？"), answer: "50", unit: "%", why: t("2, 4, 6 → 3 out of 6 = 50%.", "2, 4, 6 → 3 daripada 6 = 50%.", "2、4、6 → 6 个里有 3 个 = 50%。") },
    ],
  },
  {
    id: "query-workshop",
    district: "data",
    tier: 1,
    emoji: "🧮",
    ticket: "DP-204",
    title: t("Query Workshop", "Bengkel Query", "查询工坊"),
    brief: t(
      "The Penang campus coordinator needs a shortlist for a scholarship, today. Build real SQL queries and watch the results change live as you edit.",
      "Penyelaras kampus Pulau Pinang perlukan senarai pendek untuk biasiswa, hari ini. Bina query SQL sebenar dan lihat hasil berubah secara langsung semasa anda mengubahnya.",
      "槟城校区的协调员今天就要一份奖学金候选名单。构建真正的 SQL 查询，边改边看结果实时变化。",
    ),
    learn: {
      points: [
        t("SELECT picks columns, FROM picks the table, WHERE filters rows.", "SELECT memilih lajur, FROM memilih jadual, WHERE menapis baris.", "SELECT 选列，FROM 选表，WHERE 过滤行。"),
        t("Combine filters with AND. Text values go in single quotes: state = 'Penang'.", "Gabungkan penapis dengan AND. Nilai teks dalam petikan tunggal: state = 'Penang'.", "用 AND 组合条件。文本值放在单引号里：state = 'Penang'。"),
        t("ORDER BY score DESC puts the highest first, LIMIT 3 keeps only the top 3.", "ORDER BY score DESC meletakkan tertinggi dahulu, LIMIT 3 hanya simpan 3 teratas.", "ORDER BY score DESC 把最高的排前面，LIMIT 3 只保留前 3 个。"),
      ],
      example: { label: t("Query order", "Susunan query", "查询顺序"), body: "SELECT name, score\nFROM students\nWHERE score >= 80\nORDER BY score DESC\nLIMIT 3;" },
    },
    tasks: [
      {
        kind: "query",
        prompt: t("Show the name and score of Penang students with 80 or more, highest first.", "Tunjukkan nama dan markah pelajar Pulau Pinang dengan 80 ke atas, tertinggi dahulu.", "列出槟城 80 分及以上学生的姓名和分数，最高的排前面。"),
        table: students,
        select: ["*", "name, score", "name, state", "score"],
        where: ["", "state = 'Penang'", "score >= 80", "state = 'Penang' AND score >= 80"],
        orderBy: ["", "score DESC", "score ASC", "name ASC"],
        limit: ["", "3", "5"],
        answer: { select: "name, score", where: "state = 'Penang' AND score >= 80", orderBy: "score DESC", limit: "" },
        why: t("Two filters joined with AND keep only rows that pass both. Aina (91) and Kavitha (84) make the shortlist.", "Dua penapis disambung dengan AND hanya simpan baris yang lulus kedua-duanya. Aina (91) dan Kavitha (84) masuk senarai pendek.", "用 AND 连接两个条件，只保留两个都满足的行。Aina (91) 和 Kavitha (84) 入选。"),
      },
      {
        kind: "query",
        prompt: t("Now the national award: the top 3 students overall by score.", "Kini anugerah kebangsaan: 3 pelajar teratas keseluruhan mengikut markah.", "现在是全国奖：按分数排名的总前三名。"),
        table: students,
        select: ["*", "name, score", "name, club"],
        where: ["", "score >= 80", "state = 'Selangor'"],
        orderBy: ["", "score DESC", "score ASC"],
        limit: ["", "3", "5"],
        answer: { select: "name, score", where: "", orderBy: "score DESC", limit: "3" },
        why: t("ORDER BY … DESC then LIMIT is the classic 'top N' pattern used in every leaderboard.", "ORDER BY … DESC kemudian LIMIT ialah corak 'N teratas' klasik dalam setiap papan pendahulu.", "先 ORDER BY … DESC 再 LIMIT，是每个排行榜都用的经典“前 N 名”写法。"),
      },
    ],
    boss: [
      { kind: "choice", prompt: t("Which query finds students in the Robotics club?", "Query mana mencari pelajar dalam kelab Robotik?", "哪个查询能找出机器人社的学生？"), options: ["SELECT * FROM students WHERE club = 'Robotics';", "SELECT Robotics FROM students;", "SELECT * FROM club WHERE students;"], answer: 0, why: t("Filter rows with WHERE column = 'value'.", "Tapis baris dengan WHERE lajur = 'nilai'.", "用 WHERE 列 = '值' 过滤行。") },
      { kind: "input", prompt: t("Using the table above, how many rows does this return?", "Menggunakan jadual di atas, berapa baris dipulangkan?", "根据上面的表，这个查询返回几行？"), code: "SELECT name FROM students\nWHERE score > 80;", answer: "5", why: t("Aina 91, Kavitha 84, Farah 95, Mei Ling 88, Arjun 81 → 5 rows.", "Aina 91, Kavitha 84, Farah 95, Mei Ling 88, Arjun 81 → 5 baris.", "Aina 91、Kavitha 84、Farah 95、Mei Ling 88、Arjun 81 → 5 行。") },
      { kind: "choice", prompt: t("What does LIMIT 1 do after ORDER BY score ASC?", "Apa fungsi LIMIT 1 selepas ORDER BY score ASC?", "ORDER BY score ASC 后面加 LIMIT 1 会怎样？"), options: [t("Returns the lowest score", "Memulangkan markah terendah", "返回最低分"), t("Returns the highest score", "Memulangkan markah tertinggi", "返回最高分"), t("Deletes one row", "Memadam satu baris", "删除一行")], answer: 0, why: t("ASC sorts low → high, so the first row is the lowest.", "ASC mengisih rendah → tinggi, jadi baris pertama ialah terendah.", "ASC 从低到高排序，第一行就是最低分。") },
    ],
  },
  {
    id: "kpi-dashboard",
    district: "data",
    tier: 2,
    emoji: "📈",
    ticket: "DP-304",
    title: t("KPI Dashboard", "Papan Pemuka KPI", "KPI 仪表盘"),
    brief: t(
      "Teh Tarik Go's CEO asks on Monday morning: 'Which region makes the most money, and what's our best seller?' Answer with GROUP BY like a real analyst.",
      "CEO Teh Tarik Go bertanya pagi Isnin: 'Wilayah mana paling menguntungkan, dan apa produk terlaris kita?' Jawab dengan GROUP BY seperti penganalisis sebenar.",
      "Teh Tarik Go 的 CEO 周一早上问：“哪个区域最赚钱？我们卖得最好的是什么？”像真正的分析师一样用 GROUP BY 回答。",
    ),
    learn: {
      points: [
        t("GROUP BY region puts rows with the same region together; SUM, COUNT, AVG then summarise each group.", "GROUP BY region mengumpulkan baris dengan wilayah sama; SUM, COUNT, AVG kemudian meringkaskan setiap kumpulan.", "GROUP BY region 把同区域的行放在一起，再用 SUM、COUNT、AVG 汇总每组。"),
        t("A KPI (key performance indicator) is one number leaders watch: revenue, orders, conversion rate.", "KPI (petunjuk prestasi utama) ialah satu nombor yang dipantau pemimpin: hasil, pesanan, kadar penukaran.", "KPI（关键绩效指标）是管理层盯着的数字：营收、订单数、转化率。"),
        t("Conversion rate = buyers ÷ visitors × 100. Always state the time period and the source.", "Kadar penukaran = pembeli ÷ pelawat × 100. Sentiasa nyatakan tempoh masa dan sumber.", "转化率 = 购买人数 ÷ 访客数 × 100。务必注明时间段和数据来源。"),
      ],
      example: { label: t("Revenue by region", "Hasil mengikut wilayah", "各区域营收"), body: "SELECT region, SUM(amount)\nFROM orders\nGROUP BY region\nORDER BY SUM(amount) DESC;" },
    },
    tasks: [
      {
        kind: "query",
        prompt: t("Total revenue per region, biggest first.", "Jumlah hasil setiap wilayah, terbesar dahulu.", "每个区域的总营收，从高到低。"),
        table: orders,
        select: ["*", "region, SUM(amount)", "region, COUNT(*)", "region, AVG(amount)"],
        where: ["", "amount > 5"],
        groupBy: ["", "region", "product"],
        orderBy: ["", "SUM(amount) DESC", "SUM(amount) ASC", "region ASC"],
        limit: ["", "1", "3"],
        answer: { select: "region, SUM(amount)", where: "", groupBy: "region", orderBy: "SUM(amount) DESC", limit: "" },
        why: t("Central leads with RM43, then North RM28. SUM adds the money; COUNT would only count orders.", "Central mendahului dengan RM43, kemudian North RM28. SUM menjumlahkan wang; COUNT hanya mengira pesanan.", "Central 以 RM43 领先，North RM28 第二。SUM 加总金额，COUNT 只数订单。"),
      },
      {
        kind: "query",
        prompt: t("Best seller: number of orders per product, most first.", "Produk terlaris: bilangan pesanan setiap produk, terbanyak dahulu.", "畅销品：每种商品的订单数，从多到少。"),
        table: orders,
        select: ["product, COUNT(*)", "product, SUM(amount)", "*"],
        where: ["", "region = 'Central'"],
        groupBy: ["", "product", "region"],
        orderBy: ["", "COUNT(*) DESC", "COUNT(*) ASC"],
        limit: ["", "1", "3"],
        answer: { select: "product, COUNT(*)", where: "", groupBy: "product", orderBy: "COUNT(*) DESC", limit: "" },
        why: t("Nasi Box wins with 6 orders. Best seller by count and by revenue can differ — always ask which one the CEO means.", "Nasi Box menang dengan 6 pesanan. Terlaris mengikut bilangan dan hasil boleh berbeza — sentiasa tanya yang mana dimaksudkan CEO.", "Nasi Box 以 6 单胜出。按单数和按营收的畅销品可能不同——要问清楚 CEO 指的是哪个。"),
      },
    ],
    boss: [
      { kind: "input", prompt: t("1,500 people visited the app and 45 ordered. Conversion rate in %?", "1,500 orang melawat aplikasi dan 45 membuat pesanan. Kadar penukaran dalam %?", "1,500 人访问 App，45 人下单。转化率是多少 %？"), answer: "3", unit: "%", why: t("45 ÷ 1,500 × 100 = 3%.", "45 ÷ 1,500 × 100 = 3%.", "45 ÷ 1,500 × 100 = 3%。") },
      { kind: "choice", prompt: t("You need every customer, even those with no orders yet. Which JOIN?", "Anda perlukan setiap pelanggan, termasuk yang belum membuat pesanan. JOIN mana?", "需要列出所有顾客，包括还没下单的。用哪种 JOIN？"), options: ["customers LEFT JOIN orders", "customers INNER JOIN orders", "orders INNER JOIN customers"], answer: 0, why: t("LEFT JOIN keeps every row from the left table and fills missing orders with NULL. INNER JOIN drops them.", "LEFT JOIN menyimpan setiap baris jadual kiri dan mengisi pesanan yang tiada dengan NULL. INNER JOIN membuangnya.", "LEFT JOIN 保留左表所有行，没有订单的填 NULL；INNER JOIN 会丢掉它们。") },
      { kind: "choice", prompt: t("Revenue jumped 300% this week. What should an analyst do first?", "Hasil melonjak 300% minggu ini. Apa patut dilakukan penganalisis dahulu?", "本周营收暴涨 300%。分析师首先应该做什么？"), options: [t("Check the data for duplicates or a tracking bug", "Semak data untuk pendua atau pepijat penjejakan", "检查数据是否有重复或追踪 bug"), t("Announce it to the whole company", "Umumkan kepada seluruh syarikat", "马上全公司宣布"), t("Delete last week's data", "Padam data minggu lepas", "删除上周数据")], answer: 0, why: t("Surprising numbers are often data errors. Verify before you celebrate — or before you panic.", "Nombor mengejutkan selalunya ralat data. Sahkan sebelum meraikan — atau sebelum panik.", "惊人的数字常常是数据错误。先核实，再庆祝——或再慌张。") },
    ],
  },
];
