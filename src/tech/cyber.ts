import type { Text } from "@/i18n/config";
import type { Mission } from "./types";

// 🛡️ CYBER FORT — defensive cyber security only. Every attack is a safe simulation
// with made-up companies, people and addresses.

const t = (en: string, ms: string, zh: string): Text => ({ en, ms, zh });

export const cyberMissions: Mission[] = [
  // ─────────────── EXPLORER (school) ───────────────
  {
    id: "phishing-patrol",
    district: "cyber",
    tier: 0,
    emoji: "🎣",
    ticket: "CF-101",
    title: t("Phishing Patrol", "Rondaan Phishing", "钓鱼邮件巡逻"),
    brief: t(
      "Your school's IT teacher forwards a strange email that 40 students received. Find every trick before someone clicks.",
      "Guru IT sekolah memajukan e-mel pelik yang diterima 40 pelajar. Cari setiap helah sebelum ada yang klik.",
      "学校的电脑老师转来一封 40 个学生都收到的奇怪邮件。在有人点击之前，找出所有陷阱。",
    ),
    learn: {
      points: [
        t("Phishing = a fake message that pretends to be someone you trust to steal passwords or money.", "Phishing = mesej palsu yang menyamar sebagai pihak dipercayai untuk mencuri kata laluan atau wang.", "钓鱼 = 冒充可信对象的假信息，用来偷密码或钱。"),
        t("Check the sender's real address, not just the name. 'Bank XYZ' <help@bankxyz-secure.top> is not the bank.", "Semak alamat sebenar pengirim, bukan nama sahaja. 'Bank XYZ' <help@bankxyz-secure.top> bukan bank.", "看发件人真实地址，不只是名字。'Bank XYZ' <help@bankxyz-secure.top> 不是银行。"),
        t("Red flags: urgency ('within 24 hours'), threats, prizes, strange links and attachments.", "Tanda bahaya: desakan ('dalam 24 jam'), ugutan, hadiah, pautan dan lampiran pelik.", "危险信号：催促（“24 小时内”）、威胁、中奖、奇怪的链接和附件。"),
      ],
    },
    tasks: [
      {
        kind: "spot",
        view: "email",
        prompt: t("Tap all 5 suspicious parts of this email.", "Tekan kesemua 5 bahagian mencurigakan dalam e-mel ini.", "点出这封邮件里全部 5 个可疑之处。"),
        header: "⚠️ Your Student Account Will Be Deleted",
        lines: [
          [{ text: "From: EduPortal Support <" }, { text: "admin@edu-portal-verify.xyz", flag: t("Not the school's real domain — a random .xyz address.", "Bukan domain sebenar sekolah — alamat .xyz rawak.", "不是学校真正的域名，而是随便的 .xyz 地址。") }, { text: ">" }],
          [{ text: "Dear Student", flag: t("Generic greeting — the real portal knows your name.", "Sapaan umum — portal sebenar tahu nama anda.", "笼统称呼——真正的系统知道你的名字。") }, { text: "," }],
          [{ text: "We detected unusual activity. " }, { text: "Verify within 24 hours or your account and exam results will be deleted.", flag: t("Urgency and a threat to make you panic.", "Desakan dan ugutan supaya anda panik.", "用紧迫和威胁让你慌张。") }],
          [{ text: "Click here: " }, { text: "http://bit.ly/edu-verify-now", flag: t("Short link hides where it really goes.", "Pautan pendek menyembunyikan destinasi sebenar.", "短链接隐藏了真正的去向。") }],
          [{ text: "Attachment: " }, { text: "Student_Form.apk", flag: t(".apk is an Android app installer, not a form.", ".apk ialah fail pemasang aplikasi Android, bukan borang.", ".apk 是安卓 App 安装文件，不是表格。") }],
          [{ text: "Thank you, EduPortal Team" }],
        ],
      },
    ],
    boss: [
      { kind: "choice", prompt: t("You already clicked a phishing link and typed your password. First thing to do?", "Anda sudah klik pautan phishing dan taip kata laluan. Perkara pertama?", "你已经点了钓鱼链接并输入了密码。第一步做什么？"), options: [t("Change the password right away and tell a teacher/IT", "Tukar kata laluan segera dan beritahu guru/IT", "马上改密码并告诉老师/IT"), t("Wait and see what happens", "Tunggu dan lihat", "先等等看"), t("Delete the email and forget it", "Padam e-mel dan lupakan", "删掉邮件就算了")], answer: 0, why: t("Changing the password fast locks the attacker out; IT can protect others too.", "Tukar kata laluan cepat menghalang penyerang; IT boleh lindungi orang lain.", "尽快改密码能把攻击者挡在外面，IT 也能保护其他人。") },
      { kind: "choice", prompt: t("Which sender is most likely REAL for the made-up bank 'Bank XYZ'?", "Pengirim mana paling mungkin SEBENAR untuk 'Bank XYZ'?", "哪个发件人最可能是真正的“Bank XYZ”？"), options: ["alerts@bankxyz.com.my", "bankxyz@gmail.com", "security@bankxyz-help.top"], answer: 0, why: t("Banks use their own official domain, never Gmail or odd domains.", "Bank guna domain rasmi sendiri, bukan Gmail atau domain pelik.", "银行用自己的官方域名，不会用 Gmail 或奇怪的域名。") },
      { kind: "choice", prompt: t("A 'prize' email asks for your IC number to send the gift. You…", "E-mel 'hadiah' minta nombor IC untuk hantar hadiah. Anda…", "“中奖”邮件要你的身份证号码才能寄礼物。你会…"), options: [t("Reply with the IC number", "Balas dengan nombor IC", "回复身份证号码"), t("Ignore and report it as phishing", "Abaikan dan laporkan sebagai phishing", "忽略并举报为钓鱼"), t("Forward it to friends", "Majukan kepada kawan", "转发给朋友")], answer: 1, why: t("You didn't enter a contest — prizes asking for personal data are bait.", "Anda tak sertai peraduan — hadiah yang minta data peribadi ialah umpan.", "你根本没参加比赛——要个人资料的奖品就是诱饵。") },
    ],
  },
  {
    id: "password-forge",
    district: "cyber",
    tier: 0,
    emoji: "🔐",
    ticket: "CF-102",
    title: t("Password Forge", "Bengkel Kata Laluan", "密码锻造坊"),
    brief: t(
      "The school club's account was hacked because the password was 'club123'. Help everyone forge passwords hackers can't guess.",
      "Akaun kelab sekolah digodam kerana kata laluannya 'club123'. Bantu semua cipta kata laluan yang tak dapat diteka penggodam.",
      "学校社团的账号因为密码是“club123”而被盗。帮大家打造黑客猜不到的密码。",
    ),
    learn: {
      points: [
        t("Length beats tricks: a 4-word passphrase like 'Durian-Lift-Ocean-42' is stronger than 'P@ss1'.", "Panjang lebih penting: frasa 4 perkataan seperti 'Durian-Lift-Ocean-42' lebih kuat daripada 'P@ss1'.", "长度比花招重要：“Durian-Lift-Ocean-42”这种 4 词密码短语比“P@ss1”强得多。"),
        t("Never reuse a password. One leak would open all your accounts.", "Jangan guna semula kata laluan. Satu kebocoran membuka semua akaun.", "不要重复使用密码，一次泄露就会打开你所有账号。"),
        t("Turn on 2FA: even with your password, a hacker still needs the code on your phone.", "Hidupkan 2FA: walaupun ada kata laluan, penggodam masih perlukan kod di telefon anda.", "开启双重验证：即使有密码，黑客还需要你手机上的验证码。"),
      ],
      example: { label: t("Each extra character multiplies the guesses", "Setiap aksara tambahan menggandakan tekaan", "每多一个字符，猜测次数成倍增加"), body: "4-digit PIN   → 10^4  = 10,000 guesses\n8 lowercase   → 26^8  ≈ 209 billion\n12 mixed+num  → 62^12 ≈ 3.2 × 10^21" },
    },
    tasks: [
      {
        kind: "sort",
        prompt: t("Sort each password: weak or strong?", "Asingkan setiap kata laluan: lemah atau kuat?", "把每个密码分类：弱还是强？"),
        buckets: [
          { id: "weak", label: t("Weak", "Lemah", "弱") },
          { id: "strong", label: t("Strong", "Kuat", "强") },
        ],
        items: [
          { text: "123456", bucket: "weak", why: t("The most common password in the world.", "Kata laluan paling biasa di dunia.", "全世界最常见的密码。") },
          { text: "ali2008", bucket: "weak", why: t("Name + birth year is easy to guess from social media.", "Nama + tahun lahir mudah diteka dari media sosial.", "名字 + 出生年份很容易从社交媒体猜到。") },
          { text: "Kopi-Rain-Tiger-Lamp-7", bucket: "strong", why: t("Long random passphrase.", "Frasa laluan panjang dan rawak.", "又长又随机的密码短语。") },
          { text: "P@ssw0rd", bucket: "weak", why: t("Swapping letters for symbols is the first thing hackers try.", "Tukar huruf kepada simbol ialah perkara pertama dicuba penggodam.", "用符号替换字母是黑客最先尝试的。") },
          { text: "t7#Qm2!vXp9&Lr", bucket: "strong", why: t("Long and random (use a password manager to remember it).", "Panjang dan rawak (guna pengurus kata laluan).", "又长又随机（可用密码管理器记住）。") },
          { text: "iloveyou", bucket: "weak", why: t("A common phrase found in every hacker word list.", "Frasa biasa dalam senarai perkataan penggodam.", "黑客字典里都有的常见短语。") },
        ],
      },
    ],
    boss: [
      { kind: "input", prompt: t("How many different 4-digit PINs are there (0000–9999)?", "Berapa banyak PIN 4 digit yang berbeza (0000–9999)?", "4 位数 PIN（0000–9999）一共有多少种？"), answer: "10000", why: t("10 choices for each of 4 digits: 10 × 10 × 10 × 10 = 10,000.", "10 pilihan untuk setiap 4 digit: 10⁴ = 10,000.", "每位 10 种，共 4 位：10⁴ = 10,000。") },
      { kind: "choice", prompt: t("A hacker has your password but you use 2FA. What stops them?", "Penggodam ada kata laluan anda tetapi anda guna 2FA. Apa yang menghalang mereka?", "黑客有你的密码，但你开了双重验证。什么能挡住他们？"), options: [t("The one-time code sent to your phone", "Kod sekali guna yang dihantar ke telefon anda", "发到你手机的一次性验证码"), t("Nothing", "Tiada apa-apa", "什么都挡不住"), t("A longer username", "Nama pengguna lebih panjang", "更长的用户名")], answer: 0, why: t("2FA needs something you HAVE (phone) plus something you KNOW (password).", "2FA perlukan sesuatu yang anda MILIKI (telefon) dan sesuatu yang anda TAHU (kata laluan).", "双重验证需要你“拥有”的东西（手机）加上你“知道”的东西（密码）。") },
      { kind: "choice", prompt: t("Best way to manage 20 different strong passwords?", "Cara terbaik mengurus 20 kata laluan kuat yang berbeza?", "管理 20 个不同的强密码，最好的方法是？"), options: [t("Use the same one everywhere", "Guna satu untuk semua", "全部用同一个"), t("A trusted password manager", "Pengurus kata laluan yang dipercayai", "可信的密码管理器"), t("Write them on a sticky note on the laptop", "Tulis di nota lekat pada laptop", "写在贴在电脑上的便利贴")], answer: 1, why: t("A password manager remembers long unique passwords for you.", "Pengurus kata laluan mengingati kata laluan unik yang panjang untuk anda.", "密码管理器帮你记住又长又不重复的密码。") },
    ],
  },
  {
    id: "link-inspector",
    district: "cyber",
    tier: 0,
    emoji: "🔗",
    ticket: "CF-103",
    title: t("Link Inspector", "Pemeriksa Pautan", "链接检查员"),
    brief: t(
      "A WhatsApp group is sharing 'free data' links. Learn to read a URL like a pro and decide which ones are safe.",
      "Grup WhatsApp berkongsi pautan 'data percuma'. Belajar membaca URL seperti pakar dan tentukan yang selamat.",
      "一个 WhatsApp 群在分享“免费流量”链接。学会像专家一样读网址，判断哪些安全。",
    ),
    learn: {
      points: [
        t("The real website name is the part just before the first single '/' — read it from right to left: .com.my, then the name.", "Nama laman sebenar ialah bahagian sebelum '/' pertama — baca dari kanan: .com.my, kemudian nama.", "真正的网站名在第一个“/”之前——从右往左读：先 .com.my，再看名字。"),
        t("'mybank.com.my.login-check.top' really belongs to 'login-check.top', not mybank.", "'mybank.com.my.login-check.top' sebenarnya milik 'login-check.top', bukan mybank.", "“mybank.com.my.login-check.top”其实属于“login-check.top”，不是 mybank。"),
        t("Look-alike letters trick the eye: rn ≈ m, 0 ≈ o, 1 ≈ l.", "Huruf seakan-akan menipu mata: rn ≈ m, 0 ≈ o, 1 ≈ l.", "相似字母会骗眼睛：rn ≈ m，0 ≈ o，1 ≈ l。"),
      ],
      example: { label: t("Anatomy of a URL", "Anatomi URL", "网址结构"), body: "https://  www.  kedaiku.com.my  /cart?id=9\nprotocol  sub   REAL DOMAIN    path" },
    },
    tasks: [
      {
        kind: "sort",
        prompt: t("Real site or fake look-alike?", "Laman sebenar atau tiruan?", "真网站还是假冒的？"),
        buckets: [
          { id: "safe", label: t("Real", "Sebenar", "真的") },
          { id: "fake", label: t("Fake", "Palsu", "假的") },
        ],
        items: [
          { text: "https://www.lhdn.gov.my/", bucket: "safe", why: t("Official .gov.my government domain.", "Domain kerajaan rasmi .gov.my.", "官方 .gov.my 政府域名。") },
          { text: "https://lhdn.gov.my.refund-claim.top/", bucket: "fake", why: t("The real domain is refund-claim.top.", "Domain sebenar ialah refund-claim.top.", "真正的域名是 refund-claim.top。") },
          { text: "https://www.keda1ku.com.my/deal", bucket: "fake", why: t("'1' pretending to be 'i' — not kedaiku.com.my.", "'1' menyamar sebagai 'i' — bukan kedaiku.com.my.", "用“1”冒充“i”——不是 kedaiku.com.my。") },
          { text: "https://kedaiku.com.my/cart", bucket: "safe", why: t("The shop's real domain (a made-up store), normal path.", "Domain sebenar kedai (kedai rekaan), laluan biasa.", "这家（虚构）商店的真实域名，普通路径。") },
          { text: "http://free-data-unifi.win/claim", bucket: "fake", why: t("Odd .win domain, no HTTPS, 'free' bait.", "Domain .win pelik, tiada HTTPS, umpan 'percuma'.", "奇怪的 .win 域名、没有 HTTPS、“免费”诱饵。") },
          { text: "https://www.mysejahtera.gov.my/", bucket: "safe", why: t("Official government domain.", "Domain kerajaan rasmi.", "官方政府域名。") },
        ],
      },
    ],
    boss: [
      { kind: "choice", prompt: t("Which is the REAL domain in: https://secure.bankxyz.com.my.verify-id.net/login", "Domain SEBENAR dalam: https://secure.bankxyz.com.my.verify-id.net/login", "这个网址真正的域名是哪个：https://secure.bankxyz.com.my.verify-id.net/login"), options: ["bankxyz.com.my", "verify-id.net", "secure.bankxyz"], answer: 1, why: t("Read right-to-left before the first '/': .net → verify-id.", "Baca dari kanan sebelum '/' pertama: .net → verify-id.", "在第一个“/”前从右往左读：.net → verify-id。") },
      { kind: "choice", prompt: t("Does HTTPS (the padlock) mean a site is safe?", "Adakah HTTPS (ikon mangga) bermaksud laman selamat?", "HTTPS（小锁）代表网站一定安全吗？"), options: [t("Yes, always", "Ya, sentiasa", "是，一定安全"), t("No — it only means the connection is encrypted; scam sites can have it too", "Tidak — ia hanya bermaksud sambungan disulitkan; laman scam pun boleh ada", "不是——它只代表连接被加密，诈骗网站也可以有")], answer: 1, why: t("Anyone can get a free HTTPS certificate, including scammers.", "Sesiapa pun boleh dapat sijil HTTPS percuma, termasuk scammer.", "任何人都能免费拿到 HTTPS 证书，包括骗子。") },
    ],
  },

  // ─────────────── BUILDER (college) ───────────────
  {
    id: "social-engineering",
    district: "cyber",
    tier: 1,
    emoji: "🎭",
    ticket: "CF-201",
    title: t("Social Engineering Desk", "Meja Kejuruteraan Sosial", "社会工程调查台"),
    brief: t(
      "You're an intern at a company's security team. Five incident reports came in — classify each attack so the right team responds.",
      "Anda pelatih pasukan keselamatan syarikat. Lima laporan insiden masuk — kelaskan setiap serangan supaya pasukan betul bertindak.",
      "你是公司安全团队的实习生。收到五份事件报告——把每种攻击分类，交给对的团队处理。",
    ),
    learn: {
      points: [
        t("Social engineering hacks people, not computers — using trust, fear, curiosity or helpfulness.", "Kejuruteraan sosial menggodam manusia, bukan komputer — guna kepercayaan, takut, ingin tahu atau sifat suka membantu.", "社会工程攻击的是人，不是电脑——利用信任、恐惧、好奇或乐于助人。"),
        t("Pretexting: a made-up story ('I'm from IT'). Vishing: by phone call. Baiting: a 'free' USB or download. Tailgating: following someone through a locked door.", "Pretexting: cerita rekaan ('Saya dari IT'). Vishing: melalui panggilan. Baiting: USB atau muat turun 'percuma'. Tailgating: mengekori orang melalui pintu berkunci.", "借口攻击：编故事（“我是 IT 部”）。电话钓鱼：打电话骗。诱饵攻击：“免费”U 盘或下载。尾随：跟着别人进上锁的门。"),
        t("Defence: verify identity through a second channel, and never skip a process because someone is in a hurry.", "Pertahanan: sahkan identiti melalui saluran kedua, dan jangan langkau proses kerana orang tergesa-gesa.", "防御：通过另一个渠道核实身份，别因为对方赶时间就跳过流程。"),
      ],
    },
    tasks: [
      {
        kind: "sort",
        prompt: t("Classify each incident.", "Kelaskan setiap insiden.", "给每个事件分类。"),
        buckets: [
          { id: "pretext", label: t("Pretexting", "Pretexting", "借口攻击") },
          { id: "vishing", label: t("Vishing", "Vishing", "电话钓鱼") },
          { id: "baiting", label: t("Baiting", "Baiting", "诱饵攻击") },
          { id: "tailgating", label: t("Tailgating", "Tailgating", "尾随") },
        ],
        items: [
          { text: t("A USB labelled 'Salary 2026' is left in the car park.", "USB berlabel 'Gaji 2026' ditinggalkan di tempat letak kereta.", "停车场里留着一个标着“2026 薪资”的 U 盘。"), bucket: "baiting" },
          { text: t("A caller says he's from the bank's fraud team and asks for the TAC.", "Pemanggil kata dia dari pasukan penipuan bank dan minta TAC.", "来电者自称银行反诈部门，要 TAC 验证码。"), bucket: "vishing" },
          { text: t("Someone in a delivery uniform walks in behind staff through the keycard door.", "Seseorang berpakaian penghantar masuk di belakang staf melalui pintu kad akses.", "穿快递制服的人跟在员工后面进了刷卡门。"), bucket: "tailgating" },
          { text: t("An email from 'the new IT contractor' asks staff to confirm their login for an 'audit'.", "E-mel daripada 'kontraktor IT baharu' minta staf sahkan login untuk 'audit'.", "“新的 IT 承包商”发邮件要员工为“审计”确认登录资料。"), bucket: "pretext" },
          { text: t("A free 'Microsoft Office crack' download is shared in the student group.", "Muat turun 'crack Microsoft Office' percuma dikongsi dalam grup pelajar.", "学生群里分享免费“Office 破解版”下载。"), bucket: "baiting" },
        ],
      },
    ],
    boss: [
      { kind: "choice", prompt: t("Your 'CEO' messages from a new number: 'Buy RM2,000 gift cards urgently, keep it secret.' Best action?", "'CEO' mesej dari nombor baharu: 'Beli kad hadiah RM2,000 segera, rahsiakan.' Tindakan terbaik?", "“CEO”用新号码发信息：“马上买 RM2,000 礼品卡，要保密。”最好的做法？"), options: [t("Buy them fast — it's the CEO", "Beli cepat — itu CEO", "赶快买——是 CEO 啊"), t("Call the CEO on the known office number to check", "Telefon CEO di nombor pejabat yang diketahui untuk semak", "用已知的办公室号码打给 CEO 核实"), t("Reply asking if it's really them", "Balas tanya betul ke dia", "回复问是不是本人")], answer: 1, why: t("Verify through a second, known channel. Replying to the scammer proves nothing.", "Sahkan melalui saluran kedua yang diketahui. Membalas scammer tak membuktikan apa-apa.", "用另一个已知渠道核实。回复骗子什么也证明不了。") },
      { kind: "choice", prompt: t("Which human feeling does tailgating mainly exploit?", "Perasaan manusia apa yang paling dieksploitasi oleh tailgating?", "尾随主要利用人的哪种心理？"), options: [t("Politeness — not wanting to shut the door on someone", "Sopan santun — tak mahu tutup pintu depan orang", "礼貌——不好意思在别人面前关门"), t("Greed", "Tamak", "贪心"), t("Boredom", "Bosan", "无聊")], answer: 0, why: t("People hold doors to be nice — attackers count on it.", "Orang tahan pintu kerana baik hati — penyerang bergantung pada itu.", "人们出于好意帮忙开门——攻击者正是靠这个。") },
      { kind: "choice", prompt: t("You find a USB stick in the lecture hall. What should you do?", "Anda jumpa USB di dewan kuliah. Apa patut dibuat?", "你在讲堂捡到一个 U 盘，该怎么做？"), options: [t("Plug it in to find the owner", "Cucuk untuk cari pemilik", "插上电脑看看是谁的"), t("Hand it to security/IT without plugging it in", "Serahkan kepada keselamatan/IT tanpa mencucuknya", "不插电脑，直接交给保安或 IT")], answer: 1, why: t("Unknown USBs can run malware the moment they're plugged in.", "USB tak dikenali boleh menjalankan perisian hasad sebaik dicucuk.", "来历不明的 U 盘一插上就可能运行恶意程序。") },
    ],
  },
  {
    id: "cia-triad",
    district: "cyber",
    tier: 1,
    emoji: "🔺",
    ticket: "CF-202",
    title: t("CIA Triad & Malware Lab", "Makmal Triad CIA & Perisian Hasad", "CIA 三要素与恶意软件实验室"),
    brief: t(
      "Every security job starts with three words: Confidentiality, Integrity, Availability. The college server room has six alerts — which principle did each one break?",
      "Setiap kerja keselamatan bermula dengan tiga perkataan: Kerahsiaan, Integriti, Ketersediaan. Bilik pelayan kolej ada enam amaran — prinsip mana yang dilanggar?",
      "所有安全工作都从三个词开始：机密性、完整性、可用性。学院机房有六个警报——每个破坏了哪一项？",
    ),
    learn: {
      points: [
        t("Confidentiality: only the right people can SEE data (leaks break it).", "Kerahsiaan: hanya orang yang betul boleh MELIHAT data (kebocoran melanggarnya).", "机密性：只有该看的人能“看到”数据（泄露就是破坏）。"),
        t("Integrity: data is CORRECT and not secretly changed (tampering breaks it).", "Integriti: data BETUL dan tidak diubah secara rahsia (pengubahsuaian melanggarnya).", "完整性：数据“正确”、没被偷偷改动（篡改就是破坏）。"),
        t("Availability: systems WORK when needed (outages, DDoS and ransomware break it).", "Ketersediaan: sistem BERFUNGSI apabila diperlukan (gangguan, DDoS dan ransomware melanggarnya).", "可用性：需要时系统“能用”（停机、DDoS、勒索软件会破坏它）。"),
        t("Malware types: virus (attaches to files), worm (spreads by itself), trojan (pretends to be useful), ransomware (locks files for money), spyware (watches you).", "Jenis perisian hasad: virus (melekat pada fail), worm (merebak sendiri), trojan (menyamar berguna), ransomware (kunci fail untuk wang), spyware (memerhati anda).", "恶意软件类型：病毒（附在文件上）、蠕虫（自己传播）、木马（伪装成有用程序）、勒索软件（锁文件要钱）、间谍软件（监视你）。"),
      ],
    },
    tasks: [
      {
        kind: "sort",
        prompt: t("Which part of the CIA triad does each incident break?", "Bahagian triad CIA mana yang dilanggar setiap insiden?", "每个事件破坏了 CIA 三要素中的哪一项？"),
        buckets: [
          { id: "c", label: t("Confidentiality", "Kerahsiaan", "机密性") },
          { id: "i", label: t("Integrity", "Integriti", "完整性") },
          { id: "a", label: t("Availability", "Ketersediaan", "可用性") },
        ],
        items: [
          { text: t("Student IC numbers posted on a public forum.", "Nombor IC pelajar disiarkan di forum awam.", "学生身份证号码被贴到公开论坛。"), bucket: "c" },
          { text: t("Someone changed exam marks in the database.", "Seseorang menukar markah peperiksaan dalam pangkalan data.", "有人改了数据库里的考试分数。"), bucket: "i" },
          { text: t("The e-learning portal is down during finals because of a DDoS attack.", "Portal e-pembelajaran tidak berfungsi semasa peperiksaan akhir kerana serangan DDoS.", "期末考期间网络学习平台被 DDoS 攻击瘫痪。"), bucket: "a" },
          { text: t("Ransomware encrypted every file on the library server.", "Ransomware menyulitkan semua fail pada pelayan perpustakaan.", "勒索软件加密了图书馆服务器上的所有文件。"), bucket: "a" },
          { text: t("A fake bank transfer slip with an edited amount.", "Slip pindahan bank palsu dengan jumlah yang diedit.", "金额被修改过的假转账单。"), bucket: "i" },
          { text: t("A lecturer's laptop with unencrypted research data is stolen.", "Laptop pensyarah dengan data penyelidikan tidak disulitkan dicuri.", "装有未加密研究数据的讲师电脑被偷。"), bucket: "c" },
        ],
      },
    ],
    boss: [
      { kind: "choice", prompt: t("Malware that copies itself across a network with no human action is a…", "Perisian hasad yang menyalin dirinya merentasi rangkaian tanpa tindakan manusia ialah…", "无需人操作就在网络中自我复制的恶意软件是…"), options: [t("Trojan", "Trojan", "木马"), t("Worm", "Worm", "蠕虫"), t("Spyware", "Spyware", "间谍软件")], answer: 1, why: t("Worms spread by themselves; viruses and trojans need someone to run them.", "Worm merebak sendiri; virus dan trojan perlukan seseorang menjalankannya.", "蠕虫会自己传播；病毒和木马需要有人运行。") },
      { kind: "choice", prompt: t("Best protection against losing files to ransomware?", "Perlindungan terbaik daripada kehilangan fail akibat ransomware?", "防止勒索软件让文件丢失的最好办法？"), options: [t("Pay the ransom quickly", "Bayar tebusan cepat", "赶快付赎金"), t("Regular offline backups", "Sandaran luar talian yang kerap", "定期离线备份"), t("A faster internet plan", "Pelan internet lebih laju", "更快的网络套餐")], answer: 1, why: t("With an offline backup you can restore without paying; paying funds more attacks.", "Dengan sandaran luar talian anda boleh pulihkan tanpa bayar; membayar membiayai serangan lain.", "有离线备份就能不付钱恢复；付钱只会资助更多攻击。") },
      { kind: "choice", prompt: t("A hash/checksum on a downloaded file mainly protects…", "Hash/checksum pada fail dimuat turun terutamanya melindungi…", "下载文件的哈希校验值主要保护的是…"), options: [t("Confidentiality", "Kerahsiaan", "机密性"), t("Integrity", "Integriti", "完整性"), t("Availability", "Ketersediaan", "可用性")], answer: 1, why: t("If even one byte changes, the hash changes — so you know it was tampered with.", "Jika satu bait pun berubah, hash berubah — jadi anda tahu ia diusik.", "哪怕改一个字节，哈希也会变——所以能知道被篡改了。") },
    ],
  },
  {
    id: "firewall-builder",
    district: "cyber",
    tier: 1,
    emoji: "🧱",
    ticket: "CF-203",
    title: t("Firewall Builder", "Pembina Firewall", "防火墙搭建师"),
    brief: t(
      "The college web server should only show the website and allow admins in by SSH. Write the firewall rules — attackers are scanning right now.",
      "Pelayan web kolej hanya patut paparkan laman web dan benarkan admin masuk melalui SSH. Tulis peraturan firewall — penyerang sedang mengimbas sekarang.",
      "学院网站服务器只应该显示网站，并允许管理员用 SSH 登录。写好防火墙规则——攻击者正在扫描。",
    ),
    learn: {
      points: [
        t("A firewall checks every connection against rules, top to bottom. The first rule that matches wins.", "Firewall menyemak setiap sambungan terhadap peraturan, dari atas ke bawah. Peraturan pertama yang sepadan menang.", "防火墙按规则从上到下检查每个连接，第一条匹配的规则生效。"),
        t("Common ports: 80 HTTP, 443 HTTPS, 22 SSH, 53 DNS, 23 Telnet (old and unencrypted — block it), 3306 MySQL (never open to the internet).", "Port biasa: 80 HTTP, 443 HTTPS, 22 SSH, 53 DNS, 23 Telnet (lama dan tidak disulitkan — sekat), 3306 MySQL (jangan buka ke internet).", "常见端口：80 HTTP、443 HTTPS、22 SSH、53 DNS、23 Telnet（旧且不加密——要封）、3306 MySQL（绝不对外开放）。"),
        t("Best practice: allow only what you need, then DENY everything else (default deny).", "Amalan terbaik: benarkan hanya yang perlu, kemudian NAFIKAN yang lain (default deny).", "最佳做法：只放行需要的，其余全部拒绝（默认拒绝）。"),
      ],
      example: { label: t("Rule format", "Format peraturan", "规则格式"), body: "ALLOW  tcp  port 443  from any\nALLOW  tcp  port 22   from 10.0.0.0/24   # admin network only\nDENY   all            from any           # default deny" },
    },
    tasks: [
      {
        kind: "fill",
        prompt: t("Complete the firewall so the website works, admins can SSH from the office network, and everything else is blocked.", "Lengkapkan firewall supaya laman web berfungsi, admin boleh SSH dari rangkaian pejabat, dan selain itu disekat.", "完成防火墙：网站能用、管理员能从办公室网络 SSH 登录、其他全部封锁。"),
        lines: [
          [{ options: ["ALLOW", "DENY"], answer: "ALLOW" }, "  tcp  port ", { options: ["443", "23", "3306"], answer: "443" }, "  from any        # HTTPS website"],
          ["ALLOW  tcp  port 80   from any        # redirect to HTTPS"],
          ["ALLOW  tcp  port ", { options: ["22", "21", "53"], answer: "22" }, "   from ", { options: ["10.0.0.0/24", "any"], answer: "10.0.0.0/24" }, "  # SSH, office only"],
          [{ options: ["DENY", "ALLOW"], answer: "DENY" }, "   all            from any        # everything else"],
        ],
        why: t("Open only 80/443 to the world, SSH only from the office, then default deny.", "Buka hanya 80/443 kepada dunia, SSH hanya dari pejabat, kemudian default deny.", "只对外开放 80/443，SSH 只限办公室，然后默认拒绝。"),
      },
    ],
    boss: [
      { kind: "input", prompt: t("Which port number does HTTPS use by default?", "Nombor port apa yang digunakan HTTPS secara lalai?", "HTTPS 默认使用哪个端口号？"), answer: "443", why: t("HTTP = 80, HTTPS = 443.", "HTTP = 80, HTTPS = 443.", "HTTP = 80，HTTPS = 443。") },
      { kind: "choice", prompt: t("Rules: 1) DENY all from any  2) ALLOW tcp 443 from any. Can visitors open the website?", "Peraturan: 1) DENY all from any  2) ALLOW tcp 443 from any. Bolehkah pelawat buka laman web?", "规则：1) DENY all from any  2) ALLOW tcp 443 from any。访客能打开网站吗？"), options: [t("Yes", "Ya", "能"), t("No — rule 1 matches first and blocks everything", "Tidak — peraturan 1 sepadan dahulu dan sekat semua", "不能——第 1 条先匹配，全部封锁")], answer: 1, why: t("Order matters: the first matching rule wins.", "Susunan penting: peraturan pertama yang sepadan menang.", "顺序很重要：第一条匹配的规则生效。") },
      { kind: "choice", prompt: t("Why block port 23 (Telnet)?", "Kenapa sekat port 23 (Telnet)?", "为什么要封锁 23 端口（Telnet）？"), options: [t("It sends passwords in plain text", "Ia menghantar kata laluan dalam teks biasa", "它用明文传输密码"), t("It is too fast", "Ia terlalu laju", "它太快了"), t("It only works on Mac", "Ia hanya berfungsi pada Mac", "它只能在 Mac 上用")], answer: 0, why: t("Telnet has no encryption — use SSH (22) instead.", "Telnet tiada penyulitan — guna SSH (22).", "Telnet 没有加密——改用 SSH（22）。") },
    ],
  },

  // ─────────────── PRO (university & work) ───────────────
  {
    id: "login-audit",
    district: "cyber",
    tier: 2,
    emoji: "🕵️",
    ticket: "CF-301",
    title: t("Login Page Security Audit", "Audit Keselamatan Halaman Log Masuk", "登录页安全审计"),
    brief: t(
      "You've joined 'NasiKu Delivery' (a made-up startup) as a junior security engineer. Before launch, audit their login code and find every weakness — in this safe practice copy.",
      "Anda menyertai 'NasiKu Delivery' (syarikat rekaan) sebagai jurutera keselamatan junior. Sebelum pelancaran, audit kod log masuk dan cari setiap kelemahan — dalam salinan latihan yang selamat.",
      "你作为初级安全工程师加入“NasiKu Delivery”（虚构的初创公司）。上线前，在这份安全的练习副本中审计登录代码，找出所有弱点。",
    ),
    learn: {
      points: [
        t("SQL injection: building a query by gluing user text into SQL lets an attacker change the query. Fix: parameterised queries.", "Suntikan SQL: membina query dengan melekatkan teks pengguna ke SQL membolehkan penyerang mengubah query. Penyelesaian: query berparameter.", "SQL 注入：把用户输入直接拼进 SQL，攻击者就能改写查询。修复：参数化查询。"),
        t("Never store plain-text passwords. Store a slow, salted hash (bcrypt/Argon2), not MD5.", "Jangan simpan kata laluan teks biasa. Simpan hash perlahan bergaram (bcrypt/Argon2), bukan MD5.", "绝不存明文密码。要存慢速加盐哈希（bcrypt/Argon2），不要用 MD5。"),
        t("Limit login attempts, use HTTPS, and show one vague error ('Wrong email or password') so attackers can't learn which emails exist.", "Hadkan cubaan log masuk, guna HTTPS, dan tunjuk satu ralat umum ('E-mel atau kata laluan salah') supaya penyerang tak tahu e-mel mana wujud.", "限制登录次数、使用 HTTPS，并只显示一个模糊错误（“邮箱或密码错误”），让攻击者无法知道哪些邮箱存在。"),
      ],
    },
    tasks: [
      {
        kind: "spot",
        view: "code",
        header: "login.js  (practice copy)",
        prompt: t("Tap all 5 security weaknesses in this code.", "Tekan kesemua 5 kelemahan keselamatan dalam kod ini.", "点出这段代码中全部 5 个安全弱点。"),
        lines: [
          [{ text: "app.post(" }, { text: "\"http://nasiku.example/login\"", flag: t("Plain HTTP — passwords travel unencrypted. Use HTTPS.", "HTTP biasa — kata laluan dihantar tanpa penyulitan. Guna HTTPS.", "纯 HTTP——密码明文传输。要用 HTTPS。") }, { text: ", async (req, res) => {" }],
          [{ text: "  // no limit on attempts", flag: t("No rate limiting — attackers can try millions of passwords.", "Tiada had cubaan — penyerang boleh cuba berjuta kata laluan.", "没有限速——攻击者可以试上百万个密码。") }],
          [{ text: "  const q = " }, { text: "\"SELECT * FROM users WHERE email = '\" + req.body.email + \"'\"", flag: t("SQL injection — user input glued into the query.", "Suntikan SQL — input pengguna dilekatkan ke query.", "SQL 注入——用户输入直接拼进查询。") }, { text: ";" }],
          [{ text: "  const user = await db.query(q);" }],
          [{ text: "  if (!user) return res.send(" }, { text: "\"No account with that email\"", flag: t("Reveals which emails exist (user enumeration).", "Mendedahkan e-mel mana yang wujud (enumerasi pengguna).", "暴露哪些邮箱存在（用户枚举）。") }, { text: ");" }],
          [{ text: "  if (" }, { text: "user.password === req.body.password", flag: t("Passwords stored and compared in plain text — store a bcrypt hash.", "Kata laluan disimpan dan dibanding dalam teks biasa — simpan hash bcrypt.", "密码以明文存储和比较——应存 bcrypt 哈希。") }, { text: ") login(user);" }],
          [{ text: "});" }],
        ],
      },
      {
        kind: "fill",
        prompt: t("Fix the query with a parameterised statement.", "Betulkan query dengan pernyataan berparameter.", "用参数化语句修复这个查询。"),
        lines: [
          ["const user = await db.query("],
          ["  \"SELECT * FROM users WHERE email = ", { options: ["$1", "' + email + '", "*"], answer: "$1" }, "\","],
          ["  [", { options: ["req.body.email", "\"admin\"", "q"], answer: "req.body.email" }, "]"],
          [");"],
        ],
        why: t("The database treats $1 as data, never as SQL code, so injection can't change the query.", "Pangkalan data menganggap $1 sebagai data, bukan kod SQL, jadi suntikan tak boleh ubah query.", "数据库把 $1 当成数据而不是 SQL 代码，注入就改不了查询。"),
      },
    ],
    boss: [
      { kind: "choice", prompt: t("Which is the right way to store user passwords?", "Cara yang betul untuk menyimpan kata laluan pengguna?", "存储用户密码的正确方式是？"), options: ["Plain text", "MD5(password)", "bcrypt(password + salt)", "Base64(password)"], answer: 2, why: t("bcrypt is slow and salted; MD5 is fast to crack and Base64 is just encoding.", "bcrypt perlahan dan bergaram; MD5 cepat dipecahkan dan Base64 hanya pengekodan.", "bcrypt 慢且加盐；MD5 很快被破解，Base64 只是编码。") },
      { kind: "choice", prompt: t("An attacker types  ' OR '1'='1  as the email in the original code. What happens?", "Penyerang menaip  ' OR '1'='1  sebagai e-mel dalam kod asal. Apa berlaku?", "攻击者在原始代码的邮箱栏输入  ' OR '1'='1 ，会怎样？"), options: [t("The query becomes always true and returns users", "Query menjadi sentiasa benar dan memulangkan pengguna", "查询永远为真，返回用户资料"), t("Nothing — it's just text", "Tiada apa — ia hanya teks", "什么都不会发生——只是文字"), t("The server shuts down", "Pelayan ditutup", "服务器关机")], answer: 0, why: t("'1'='1' is always true, so the WHERE filter disappears. That's why we parameterise.", "'1'='1' sentiasa benar, jadi penapis WHERE hilang. Sebab itu kita guna parameter.", "'1'='1' 永远为真，WHERE 条件失效。所以要用参数化。") },
      { kind: "choice", prompt: t("Best response to repeated failed logins from one IP?", "Tindak balas terbaik terhadap kegagalan log masuk berulang dari satu IP?", "同一个 IP 不断登录失败，最好的应对是？"), options: [t("Rate-limit / temporarily lock and alert", "Hadkan kadar / kunci sementara dan beri amaran", "限速/暂时锁定并发出警报"), t("Show the correct password hint", "Tunjuk petunjuk kata laluan betul", "显示正确密码的提示"), t("Do nothing", "Tidak buat apa-apa", "什么都不做")], answer: 0, why: t("Slowing attempts makes brute-force attacks useless.", "Memperlahankan cubaan menjadikan serangan brute-force sia-sia.", "放慢尝试速度让暴力破解失效。") },
    ],
  },
  {
    id: "soc-log-hunt",
    district: "cyber",
    tier: 2,
    emoji: "📟",
    ticket: "CF-302",
    title: t("SOC Analyst: Log Hunt", "Penganalisis SOC: Buru Log", "SOC 分析师：日志追踪"),
    brief: t(
      "Night shift at the Security Operations Centre. A server's authentication log looks busy — find the suspicious events, then run the incident response playbook.",
      "Syif malam di Pusat Operasi Keselamatan. Log pengesahan pelayan nampak sibuk — cari peristiwa mencurigakan, kemudian jalankan buku panduan tindak balas insiden.",
      "安全运营中心夜班。一台服务器的认证日志很忙——找出可疑事件，然后执行事件响应流程。",
    ),
    learn: {
      points: [
        t("A SOC watches logs 24/7. Analysts look for patterns: many failures then a success, odd hours, impossible travel, privilege changes.", "SOC memantau log 24/7. Penganalisis mencari corak: banyak kegagalan kemudian berjaya, waktu pelik, perjalanan mustahil, perubahan keistimewaan.", "SOC 全天候监控日志。分析师寻找规律：多次失败后成功、奇怪时间、不可能的异地登录、权限变更。"),
        t("Incident response steps (NIST): Preparation → Detection & Analysis → Containment → Eradication → Recovery → Lessons learned.", "Langkah tindak balas insiden (NIST): Persediaan → Pengesanan & Analisis → Pembendungan → Pembasmian → Pemulihan → Pengajaran.", "事件响应步骤（NIST）：准备 → 检测与分析 → 遏制 → 根除 → 恢复 → 经验总结。"),
      ],
    },
    tasks: [
      {
        kind: "spot",
        view: "log",
        header: "auth.log — srv-web-01",
        prompt: t("Tap the 4 suspicious log lines.", "Tekan 4 baris log yang mencurigakan.", "点出 4 行可疑日志。"),
        lines: [
          [{ text: "09:02  login OK     user=aina      ip=10.0.0.15 (office)" }],
          [{ text: "02:14  login FAIL   user=admin     ip=185.220.x.x (abroad) ×38", flag: t("38 failures in a row — a brute-force attack.", "38 kegagalan berturut — serangan brute-force.", "连续失败 38 次——暴力破解攻击。") }],
          [{ text: "02:15  login OK     user=admin     ip=185.220.x.x (abroad)", flag: t("Success right after the brute force — the account is likely compromised.", "Berjaya sejurus selepas brute force — akaun mungkin dicerobohi.", "暴力破解后立刻成功——账号很可能已被攻破。") }],
          [{ text: "02:17  role CHANGE  user=temp01 → admin  by=admin", flag: t("New admin created at 2am — attacker keeping access.", "Admin baharu dicipta pukul 2 pagi — penyerang mengekalkan akses.", "凌晨 2 点新建管理员——攻击者在保留访问权。") }],
          [{ text: "10:30  login OK     user=ravi      ip=10.0.0.22 (office)" }],
          [{ text: "10:31  login OK     user=ravi      ip=41.x.x.x (another country)", flag: t("Impossible travel — two countries one minute apart.", "Perjalanan mustahil — dua negara dalam satu minit.", "不可能的异地登录——一分钟内出现在两个国家。") }],
          [{ text: "11:00  logout       user=aina" }],
        ],
      },
      {
        kind: "order",
        prompt: t("Put the incident response steps in order.", "Susun langkah tindak balas insiden mengikut turutan.", "把事件响应步骤排好顺序。"),
        steps: [
          t("Detect & analyse: confirm the alert is a real attack", "Kesan & analisis: sahkan amaran ialah serangan sebenar", "检测与分析：确认警报是真实攻击"),
          t("Contain: disable the 'admin' and 'temp01' accounts, block the IP", "Bendung: nyahaktifkan akaun 'admin' dan 'temp01', sekat IP", "遏制：停用“admin”和“temp01”账号，封锁 IP"),
          t("Eradicate: remove backdoors, reset all passwords", "Basmi: buang pintu belakang, set semula semua kata laluan", "根除：清除后门，重置所有密码"),
          t("Recover: restore service and monitor closely", "Pulih: pulihkan perkhidmatan dan pantau rapi", "恢复：恢复服务并密切监控"),
          t("Lessons learned: write the report and add 2FA", "Pengajaran: tulis laporan dan tambah 2FA", "经验总结：写报告并加上双重验证"),
        ],
        why: t("You must contain before cleaning up, and recover only after the threat is removed.", "Anda mesti membendung sebelum membersihkan, dan memulihkan hanya selepas ancaman dibuang.", "必须先遏制再清理，威胁清除后才恢复。"),
      },
    ],
    boss: [
      { kind: "choice", prompt: t("Many failed logins on many DIFFERENT accounts with one common password is called…", "Banyak kegagalan log masuk pada banyak akaun BERBEZA dengan satu kata laluan biasa dipanggil…", "用同一个常见密码去试很多“不同”账号，叫做…"), options: ["Password spraying", "Phishing", "DDoS"], answer: 0, why: t("Spraying tries one password across many users to avoid account lockouts.", "Spraying mencuba satu kata laluan pada ramai pengguna untuk elak akaun dikunci.", "喷洒攻击用一个密码试很多用户，避开账号锁定。") },
      { kind: "choice", prompt: t("During containment, should you immediately wipe the hacked server?", "Semasa pembendungan, patutkah anda terus padam pelayan yang digodam?", "遏制阶段，应该立刻把被黑的服务器清空吗？"), options: [t("Yes, delete everything now", "Ya, padam semua sekarang", "要，马上全部删除"), t("No — isolate it first and keep evidence for investigation", "Tidak — asingkan dahulu dan simpan bukti untuk siasatan", "不——先隔离并保留证据用于调查")], answer: 1, why: t("Wiping destroys the evidence you need to learn how they got in.", "Memadam memusnahkan bukti yang diperlukan untuk tahu cara mereka masuk.", "清空会毁掉查明入侵方式所需的证据。") },
      { kind: "input", prompt: t("In the log, how many failed attempts came before the attacker got in?", "Dalam log, berapa cubaan gagal sebelum penyerang berjaya masuk?", "日志里，攻击者成功登录前失败了多少次？"), answer: "38", why: t("The 02:14 line shows ×38 failures.", "Baris 02:14 menunjukkan ×38 kegagalan.", "02:14 那行显示失败 ×38 次。") },
    ],
  },
  {
    id: "crypto-vault",
    district: "cyber",
    tier: 2,
    emoji: "🗝️",
    ticket: "CF-303",
    title: t("Crypto Vault: Encryption & Hashing", "Bilik Kebal Kripto: Penyulitan & Hashing", "加密金库：加密与哈希"),
    brief: t(
      "A fintech team asks you to design how they protect passwords, messages and files. Pick the right tool for each job — mistakes here cost millions.",
      "Pasukan fintech minta anda reka cara melindungi kata laluan, mesej dan fail. Pilih alat yang betul untuk setiap tugas — kesilapan di sini menelan berjuta.",
      "一个金融科技团队请你设计如何保护密码、信息和文件。为每项工作选对工具——这里出错会损失数百万。",
    ),
    learn: {
      points: [
        t("Hashing is one-way (can't be reversed): perfect for passwords and checking file integrity. Examples: SHA-256, bcrypt.", "Hashing sehala (tak boleh diterbalikkan): sesuai untuk kata laluan dan semak integriti fail. Contoh: SHA-256, bcrypt.", "哈希是单向的（无法还原）：适合密码和检查文件完整性。例如 SHA-256、bcrypt。"),
        t("Symmetric encryption uses ONE shared key (fast, e.g. AES) — good for big files.", "Penyulitan simetri guna SATU kunci dikongsi (laju, cth. AES) — sesuai untuk fail besar.", "对称加密用“一把”共享密钥（快，例如 AES）——适合大文件。"),
        t("Asymmetric encryption uses a PUBLIC key to lock and a PRIVATE key to unlock (e.g. RSA) — how HTTPS starts a secure chat with a stranger.", "Penyulitan asimetri guna kunci AWAM untuk mengunci dan kunci PERSENDIRIAN untuk membuka (cth. RSA) — cara HTTPS memulakan sambungan selamat.", "非对称加密用“公钥”加锁、“私钥”解锁（例如 RSA）——HTTPS 就是这样和陌生人建立安全连接的。"),
        t("Encoding (Base64) is NOT security — anyone can decode it.", "Pengekodan (Base64) BUKAN keselamatan — sesiapa boleh menyahkodnya.", "编码（Base64）不是安全措施——任何人都能解码。"),
      ],
    },
    tasks: [
      {
        kind: "sort",
        prompt: t("Choose the right tool for each job.", "Pilih alat yang betul untuk setiap tugas.", "为每项工作选对工具。"),
        buckets: [
          { id: "hash", label: t("Hashing", "Hashing", "哈希") },
          { id: "sym", label: t("Symmetric (AES)", "Simetri (AES)", "对称加密（AES）") },
          { id: "asym", label: t("Asymmetric (RSA)", "Asimetri (RSA)", "非对称加密（RSA）") },
        ],
        items: [
          { text: t("Store user passwords in the database", "Simpan kata laluan pengguna dalam pangkalan data", "在数据库里存用户密码"), bucket: "hash" },
          { text: t("Encrypt a 5 GB backup drive", "Sulitkan pemacu sandaran 5 GB", "加密一个 5 GB 备份硬盘"), bucket: "sym" },
          { text: t("Let a stranger send you a secret without meeting first", "Benarkan orang asing hantar rahsia tanpa berjumpa dahulu", "让陌生人不用先见面就能发秘密给你"), bucket: "asym" },
          { text: t("Check a downloaded installer wasn't changed", "Semak pemasang dimuat turun tidak diubah", "检查下载的安装文件没被改动"), bucket: "hash" },
          { text: t("Digitally sign a contract to prove it's from you", "Tandatangan kontrak secara digital untuk buktikan ia daripada anda", "数字签名合同，证明是你发的"), bucket: "asym" },
        ],
      },
    ],
    boss: [
      { kind: "choice", prompt: t("Ali wants to send Mei an encrypted message using RSA. Which key does he use to encrypt?", "Ali mahu hantar mesej disulitkan kepada Mei guna RSA. Kunci mana untuk menyulitkan?", "阿里要用 RSA 给美美发加密信息，他用哪把钥匙加密？"), options: [t("Mei's public key", "Kunci awam Mei", "美美的公钥"), t("Mei's private key", "Kunci persendirian Mei", "美美的私钥"), t("Ali's private key", "Kunci persendirian Ali", "阿里的私钥")], answer: 0, why: t("Anyone can lock with Mei's public key; only Mei's private key unlocks it.", "Sesiapa boleh kunci dengan kunci awam Mei; hanya kunci persendirian Mei boleh membukanya.", "谁都能用美美的公钥加锁，只有美美的私钥能解开。") },
      { kind: "choice", prompt: t("Why add a random 'salt' before hashing passwords?", "Kenapa tambah 'garam' rawak sebelum hash kata laluan?", "为什么在哈希密码前要加随机“盐”？"), options: [t("So two users with the same password get different hashes", "Supaya dua pengguna dengan kata laluan sama dapat hash berbeza", "让密码相同的两个用户得到不同的哈希"), t("To make the hash shorter", "Supaya hash lebih pendek", "让哈希更短"), t("So it can be decrypted later", "Supaya boleh dinyahsulit kemudian", "以便之后能解密")], answer: 0, why: t("Salts stop attackers using pre-computed 'rainbow tables'.", "Garam menghalang penyerang guna 'jadual pelangi' yang dikira awal.", "加盐能阻止攻击者使用预先算好的“彩虹表”。") },
      { kind: "choice", prompt: t("A developer 'protects' API keys with Base64. Is that secure?", "Pembangun 'melindungi' kunci API dengan Base64. Selamatkah?", "开发者用 Base64“保护”API 密钥，安全吗？"), options: [t("Yes", "Ya", "安全"), t("No — Base64 is encoding, anyone can decode it", "Tidak — Base64 ialah pengekodan, sesiapa boleh menyahkod", "不安全——Base64 只是编码，谁都能解码")], answer: 1, why: t("Use a secrets manager or environment variables, never 'hidden' encodings.", "Guna pengurus rahsia atau pemboleh ubah persekitaran, bukan pengekodan 'tersembunyi'.", "要用密钥管理器或环境变量，而不是“藏起来”的编码。") },
    ],
  },
];
