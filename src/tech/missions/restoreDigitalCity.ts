import type { Text } from "@/i18n/config";
import type { LogLine, Packet } from "../engine/firewall";
import type { LabMission } from "./types";

const t = (en: string, ms: string, zh: string): Text => ({ en, ms, zh });

// Toy log of the fictional Bank XYZ. 203.0.113.66 (documentation range) is the attacker.
const logs: LogLine[] = [
  { time: "09:00:01", src: "175.136.20.4", port: 443, request: "GET /", status: "200 OK" },
  { time: "09:00:03", src: "203.0.113.66", port: 443, request: "POST /login", status: "401 Unauthorized" },
  { time: "09:00:04", src: "203.0.113.66", port: 443, request: "POST /login", status: "401 Unauthorized" },
  { time: "09:00:05", src: "175.136.20.4", port: 443, request: "GET /balance", status: "200 OK" },
  { time: "09:00:05", src: "203.0.113.66", port: 443, request: "POST /login", status: "401 Unauthorized" },
  { time: "09:00:06", src: "60.53.11.8", port: 443, request: "POST /login", status: "200 OK" },
  { time: "09:00:06", src: "203.0.113.66", port: 443, request: "POST /login", status: "401 Unauthorized" },
  { time: "09:00:07", src: "175.136.20.4", port: 443, request: "GET /cards", status: "200 OK" },
  { time: "09:00:08", src: "203.0.113.66", port: 22, request: "SSH root login", status: "FAILED password" },
  { time: "09:00:09", src: "10.0.0.5", port: 22, request: "SSH admin login", status: "Accepted key" },
  { time: "09:00:09", src: "203.0.113.66", port: 22, request: "SSH root login", status: "FAILED password" },
  { time: "09:00:10", src: "175.136.20.4", port: 443, request: "GET /transfer", status: "200 OK" },
  { time: "09:00:11", src: "203.0.113.66", port: 3389, request: "RDP connect", status: "FAILED" },
  { time: "09:00:12", src: "113.210.5.2", port: 443, request: "POST /transfer", status: "200 OK" },
  { time: "09:00:12", src: "175.136.20.4", port: 443, request: "GET /logout", status: "200 OK" },
  { time: "09:00:13", src: "203.0.113.66", port: 443, request: "POST /login", status: "401 Unauthorized" },
];

// Sandbox traffic includes people who are NOT in the log, so rules must be general.
const packets: Packet[] = [
  { src: "175.136.20.4", port: 443, who: "customer", legit: true },
  { src: "118.100.1.9", port: 443, who: "customer", legit: true },
  { src: "60.53.11.8", port: 443, who: "customer", legit: true },
  { src: "10.0.0.5", port: 22, who: "admin", legit: true },
  { src: "203.0.113.66", port: 443, who: "attacker", legit: false },
  { src: "203.0.113.66", port: 22, who: "attacker", legit: false },
  { src: "203.0.113.66", port: 3389, who: "attacker", legit: false },
  { src: "45.9.9.9", port: 22, who: "stranger", legit: false },
  { src: "45.9.9.9", port: 3389, who: "stranger", legit: false },
];

// CYBER FORT · Builder · Level 4 — the sample mission from the curriculum.
export const restoreDigitalCity: LabMission = {
  id: "restore-digital-city",
  zone: "cyber",
  stage: 1,
  level: 4,
  emoji: "🏙️",
  title: t("Restore the Digital City", "Pulihkan Bandar Digital", "恢复数字城市"),
  story: t(
    "Bank XYZ reports strange traffic and customers can't log in. As the SOC analyst on duty, find the source in the logs, write a firewall rule, prove it in the sandbox — without locking out real customers.",
    "Bank XYZ melaporkan trafik pelik dan pelanggan tidak dapat log masuk. Sebagai penganalisis SOC bertugas, cari sumbernya dalam log, tulis peraturan firewall, buktikan dalam kotak pasir — tanpa menyekat pelanggan sebenar.",
    "Bank XYZ 报告流量异常，客户登录不了。作为值班 SOC 分析员，在日志里找出来源、写防火墙规则、在沙盒中验证——同时不能挡住真实客户。",
  ),
  objectives: [
    t("Read a server log and identify the suspicious source", "Baca log pelayan dan kenal pasti sumber yang mencurigakan", "阅读服务器日志，找出可疑来源"),
    t("Write first-match firewall rules using least privilege", "Tulis peraturan firewall padanan-pertama dengan keistimewaan minimum", "按最小权限原则编写先匹配防火墙规则"),
    t("Test the rules in a sandbox and explain the decision", "Uji peraturan dalam kotak pasir dan terangkan keputusan", "在沙盒中测试规则并解释决定"),
  ],
  minutes: 15,
  learn: {
    points: [
      t("A log records every request: when, from which IP, to which port, and whether it worked.", "Log merekod setiap permintaan: bila, dari IP mana, ke port mana, dan sama ada berjaya.", "日志记录每个请求：时间、来源 IP、目标端口、是否成功。"),
      t("Attack signs: many failures from one source, and one source touching many different ports.", "Tanda serangan: banyak kegagalan dari satu sumber, dan satu sumber menyentuh banyak port berbeza.", "攻击迹象：同一来源大量失败，以及同一来源碰很多不同端口。"),
      t("A firewall checks rules top to bottom; the first match wins. Least privilege: allow only what is needed, deny the rest.", "Firewall menyemak peraturan dari atas; padanan pertama menang. Keistimewaan minimum: benarkan yang perlu sahaja, sekat yang lain.", "防火墙从上到下检查规则，先匹配的生效。最小权限：只允许必要的，其余拒绝。"),
    ],
    example: { label: t("Order matters", "Susunan penting", "顺序很重要"), body: "1  allow  any           port 443\n2  deny   203.0.113.66  any\n\nA packet from 203.0.113.66 to 443 matches rule 1 first → ALLOWED ✗\nSwap them: deny the attacker first, then allow 443 ✓", note: t("Put specific deny rules above general allow rules, and finish with a deny-by-default policy.", "Letakkan peraturan sekat yang khusus di atas peraturan benarkan yang umum, dan akhiri dengan polisi sekat secara lalai.", "把具体的拒绝规则放在通用允许规则之上，最后用默认拒绝策略收尾。") },
  },
  prerequisites: ["port-patrol"],
  difficulty: 3,
  xp: 150,
  points: 20,
  validator: "soc",
  steps: [
    {
      title: t("Investigate the logs", "Siasat log", "调查日志"),
      goal: t("Compare the sources and flag the one that is attacking.", "Bandingkan sumber dan tandakan yang menyerang.", "比较各个来源，标记正在攻击的那个。"),
      game: { type: "logs", logs, attacker: "203.0.113.66", busy: "175.136.20.4" },
      hints: [
        t("A busy source is not automatically bad. Look at the failed column.", "Sumber yang sibuk tidak semestinya jahat. Lihat lajur gagal.", "请求多不一定是坏人。看失败次数。"),
        t("Which IP tries 443, 22 and 3389 and fails every time?", "IP mana mencuba 443, 22 dan 3389 dan gagal setiap kali?", "哪个 IP 尝试了 443、22 和 3389，而且每次都失败？"),
        t("The attacker is 203.0.113.66.", "Penyerang ialah 203.0.113.66.", "攻击者是 203.0.113.66。"),
      ],
    },
    {
      title: t("Defend and test", "Pertahan dan uji", "防御并测试"),
      goal: t("Block the attacker, keep the website open, allow SSH only from the admin, then test.", "Sekat penyerang, kekalkan laman web terbuka, benarkan SSH hanya dari admin, kemudian uji.", "拦截攻击者，保持网站开放，只允许管理员用 SSH，然后测试。"),
      game: { type: "firewall", logs, packets, ports: [22, 80, 443, 3389] },
      hints: [
        t("Start with a rule that denies 203.0.113.66 on any port.", "Mula dengan peraturan yang menyekat 203.0.113.66 pada mana-mana port.", "先写一条拒绝 203.0.113.66 所有端口的规则。"),
        t("Customers you haven't seen must still reach 443, so allow 'any' on 443. Allow 10.0.0.5 on 22.", "Pelanggan yang belum dilihat masih perlu sampai ke 443, jadi benarkan 'mana-mana' pada 443. Benarkan 10.0.0.5 pada 22.", "没见过的客户也要能访问 443，所以 443 允许“任意”。22 只允许 10.0.0.5。"),
        t("1 deny 203.0.113.66 any · 2 allow any 443 · 3 allow 10.0.0.5 22 · default: deny.", "1 sekat 203.0.113.66 mana-mana · 2 benarkan mana-mana 443 · 3 benarkan 10.0.0.5 22 · lalai: sekat.", "1 拒绝 203.0.113.66 任意 · 2 允许 任意 443 · 3 允许 10.0.0.5 22 · 默认：拒绝。"),
      ],
    },
  ],
  quiz: [
    {
      prompt: t("Why not just block every IP that appears many times in the log?", "Mengapa tidak sekat sahaja setiap IP yang muncul banyak kali dalam log?", "为什么不直接封掉日志里出现很多次的 IP？"),
      options: [t("Busy customers would be locked out — volume alone isn't evidence", "Pelanggan yang sibuk akan disekat — jumlah sahaja bukan bukti", "忙碌的客户会被挡在外面——次数多不等于证据"), t("Firewalls can't block IPs", "Firewall tidak boleh menyekat IP", "防火墙不能封 IP"), t("Logs are always wrong", "Log sentiasa salah", "日志总是错的")],
      answer: 0,
      why: t("Good analysts combine signals: failures, ports touched and behaviour — not just how often an IP appears.", "Penganalisis yang baik menggabungkan isyarat: kegagalan, port yang disentuh dan tingkah laku — bukan sekadar kekerapan IP muncul.", "好的分析员会综合多种信号：失败次数、触及的端口和行为——而不只是 IP 出现的频率。"),
    },
    {
      prompt: t("Your rules are: 1 allow any 443, 2 deny 203.0.113.66 any. What happens to the attacker on port 443?", "Peraturan anda: 1 benarkan mana-mana 443, 2 sekat 203.0.113.66 mana-mana. Apa berlaku kepada penyerang pada port 443?", "规则是：1 允许任意 443，2 拒绝 203.0.113.66 任意。攻击者访问 443 会怎样？"),
      options: [t("Allowed — rule 1 matches first", "Dibenarkan — peraturan 1 sepadan dahulu", "放行——规则 1 先匹配"), t("Blocked — deny always wins", "Disekat — sekat sentiasa menang", "拦截——拒绝总是优先"), t("The firewall crashes", "Firewall rosak", "防火墙崩溃")],
      answer: 0,
      why: t("First match wins, so specific deny rules must come before broad allow rules.", "Padanan pertama menang, jadi peraturan sekat yang khusus mesti sebelum peraturan benarkan yang luas.", "先匹配的生效，所以具体的拒绝规则必须放在宽泛的允许规则之前。"),
    },
    {
      prompt: t("Blocking the IP stops this attack. What should the SOC do next?", "Menyekat IP menghentikan serangan ini. Apa patut SOC lakukan seterusnya?", "封 IP 阻止了这次攻击。SOC 接下来该做什么？"),
      options: [t("Report it, check affected accounts and add rate limiting/MFA", "Laporkan, semak akaun terjejas dan tambah had kadar/MFA", "上报、检查受影响账户，并加上限速和多重验证"), t("Nothing — the job is done forever", "Tiada apa — kerja selesai selamanya", "什么都不做——一劳永逸"), t("Attack the attacker back", "Serang balik penyerang", "反击攻击者")],
      answer: 0,
      why: t("Attackers change IPs. Defence in depth — MFA, rate limits, monitoring and reporting — protects better than one rule.", "Penyerang menukar IP. Pertahanan berlapis — MFA, had kadar, pemantauan dan pelaporan — melindungi lebih baik daripada satu peraturan.", "攻击者会换 IP。纵深防御——多重验证、限速、监控和上报——比一条规则更可靠。"),
    },
  ],
};
