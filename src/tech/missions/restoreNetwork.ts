import type { Text } from "@/i18n/config";
import type { LabMission } from "./types";

const t = (en: string, ms: string, zh: string): Text => ({ en, ms, zh });

// TECH HARBOR · Explorer · Level 3 — starts broken: PC3 unplugged, PC2 wrong IP, PC1 wrong gateway.
export const restoreNetwork: LabMission = {
  id: "restore-network",
  zone: "harbor",
  stage: 0,
  level: 3,
  emoji: "🔌",
  title: t("Restore the Network", "Pulihkan Rangkaian", "恢复网络"),
  story: t(
    "Exam results go live in an hour and the computer lab can't reach the school server. Kak Siti says four things are broken. Find them, fix them and prove it with ping.",
    "Keputusan peperiksaan keluar dalam sejam dan makmal komputer tidak dapat mencapai pelayan sekolah. Kak Siti kata empat perkara rosak. Cari, baiki dan buktikan dengan ping.",
    "考试成绩一小时后公布，电脑室却连不上学校服务器。Siti 姐说有四处坏了。找出来、修好，并用 ping 证明。",
  ),
  objectives: [
    t("Connect every PC with a cable", "Sambung setiap PC dengan kabel", "给每台电脑接上网线"),
    t("Fix the wrong IP address, gateway and DNS server", "Baiki alamat IP, gateway dan pelayan DNS yang salah", "修正错误的 IP 地址、网关和 DNS 服务器"),
    t("Ping the server successfully from all 3 PCs", "Ping pelayan dengan berjaya dari kesemua 3 PC", "从 3 台电脑都成功 ping 通服务器"),
  ],
  minutes: 12,
  learn: {
    points: [
      t("Every device needs a unique IP address. The subnet mask says which addresses are on the same local network.", "Setiap peranti perlukan alamat IP unik. Subnet mask menentukan alamat mana dalam rangkaian tempatan yang sama.", "每台设备都需要唯一的 IP 地址。子网掩码决定哪些地址在同一个局域网。"),
      t("To reach another network the PC sends traffic to its default gateway — the router's address on the PC's own network.", "Untuk sampai ke rangkaian lain, PC menghantar trafik ke gateway lalai — alamat penghala dalam rangkaian PC sendiri.", "要到别的网络，电脑把数据交给默认网关——也就是路由器在本网络的地址。"),
      t("DNS turns names (exams.harapan.local) into IP addresses. A wrong DNS server means names don't work even if IPs do.", "DNS menukar nama (exams.harapan.local) kepada alamat IP. Pelayan DNS yang salah bermakna nama tidak berfungsi walaupun IP berfungsi.", "DNS 把名字（exams.harapan.local）转换成 IP。DNS 服务器设错了，名字就用不了，即使 IP 能通。"),
    ],
    example: { label: t("A healthy PC configuration", "Konfigurasi PC yang sihat", "一台正常电脑的设置"), body: "IP address   192.168.1.20\nSubnet mask  255.255.255.0   → local net 192.168.1.x\nGateway      192.168.1.1     → router (same subnet ✓)\nDNS server   10.0.0.10       → resolves exams.harapan.local", note: t("Diagnose in order: cable → IP → gateway → DNS. Ping tells you which step fails.", "Diagnosis mengikut urutan: kabel → IP → gateway → DNS. Ping memberitahu langkah mana yang gagal.", "按顺序诊断：网线 → IP → 网关 → DNS。Ping 会告诉你哪一步出错。") },
  },
  prerequisites: [],
  difficulty: 2,
  xp: 130,
  points: 15,
  validator: "network",
  steps: [
    {
      title: t("Fix the computer lab", "Baiki makmal komputer", "修好电脑室"),
      goal: t("Every PC must reach the exam server by name: exams.harapan.local. Ping from each PC to check.", "Setiap PC mesti sampai ke pelayan peperiksaan dengan nama: exams.harapan.local. Ping dari setiap PC untuk menyemak.", "每台电脑都必须用名字连到考试服务器：exams.harapan.local。从每台电脑 ping 一次来检查。"),
      game: {
        type: "network",
        target: "10.0.0.10",
        hostName: "exams.harapan.local",
        state: {
          devices: [
            { id: "pc1", kind: "pc", label: "PC1", x: 70, y: 60, ip: "192.168.1.11", mask: "255.255.255.0", gateway: "192.168.1.254", dns: "10.0.0.10" },
            { id: "pc2", kind: "pc", label: "PC2", x: 70, y: 180, ip: "192.168.2.12", mask: "255.255.255.0", gateway: "192.168.1.1", dns: "10.0.0.10" },
            { id: "pc3", kind: "pc", label: "PC3", x: 70, y: 300, ip: "192.168.1.13", mask: "255.255.255.0", gateway: "192.168.1.1", dns: "10.0.0.99" },
            { id: "sw", kind: "switch", label: "Switch", x: 235, y: 180 },
            { id: "rt", kind: "router", label: "Router", x: 390, y: 180, lanIp: "192.168.1.1", lanMask: "255.255.255.0", wanIp: "10.0.0.1", wanMask: "255.255.255.0" },
            { id: "srv", kind: "server", label: "Server", x: 530, y: 180, ip: "10.0.0.10", mask: "255.255.255.0", gateway: "10.0.0.1" },
          ],
          cables: [
            ["pc1", "sw"],
            ["pc2", "sw"],
            ["sw", "rt"],
            ["rt", "srv"],
          ],
        },
      },
      hints: [
        t("Ping from each PC first — the error message tells you what is wrong.", "Ping dari setiap PC dahulu — mesej ralat memberitahu apa yang salah.", "先从每台电脑 ping 一次——错误信息会告诉你哪里有问题。"),
        t("PC3 needs a cable to the switch. PCs on this LAN must use 192.168.1.x and the gateway must be the router's LAN address.", "PC3 perlukan kabel ke suis. PC dalam LAN ini mesti guna 192.168.1.x dan gateway mesti alamat LAN penghala.", "PC3 需要接到交换机。这个局域网的电脑必须用 192.168.1.x，网关必须是路由器的局域网地址。"),
        t("Drag PC3 → Switch and set its DNS to 10.0.0.10. Set PC2's IP to 192.168.1.12. Set PC1's gateway to 192.168.1.1.", "Seret PC3 → Suis dan tetapkan DNS kepada 10.0.0.10. Tetapkan IP PC2 kepada 192.168.1.12. Tetapkan gateway PC1 kepada 192.168.1.1.", "把 PC3 拖到交换机，并把它的 DNS 设为 10.0.0.10。把 PC2 的 IP 改成 192.168.1.12。把 PC1 的网关改成 192.168.1.1。"),
      ],
    },
  ],
  quiz: [
    {
      prompt: t("A PC has IP 192.168.1.20 and mask 255.255.255.0. Which gateway can it use?", "PC ada IP 192.168.1.20 dan mask 255.255.255.0. Gateway mana boleh digunakan?", "电脑 IP 是 192.168.1.20，掩码 255.255.255.0。它能用哪个网关？"),
      options: [t("192.168.1.1", "192.168.1.1", "192.168.1.1"), t("192.168.2.1", "192.168.2.1", "192.168.2.1"), t("10.0.0.1", "10.0.0.1", "10.0.0.1")],
      answer: 0,
      why: t("The gateway must be inside the PC's own subnet: 192.168.1.0 – 192.168.1.255.", "Gateway mesti berada dalam subnet PC sendiri: 192.168.1.0 – 192.168.1.255.", "网关必须在电脑自己的子网内：192.168.1.0 – 192.168.1.255。"),
    },
    {
      prompt: t("What does a switch do in this network?", "Apakah fungsi suis dalam rangkaian ini?", "交换机在这个网络里做什么？"),
      options: [t("Connects devices inside the same local network", "Menyambung peranti dalam rangkaian tempatan yang sama", "连接同一局域网内的设备"), t("Connects different networks together", "Menyambung rangkaian berbeza", "连接不同的网络"), t("Gives out internet passwords", "Memberi kata laluan internet", "发放上网密码")],
      answer: 0,
      why: t("Switches link devices on one LAN; routers move traffic between networks.", "Suis menyambung peranti dalam satu LAN; penghala memindahkan trafik antara rangkaian.", "交换机连接同一局域网的设备；路由器在不同网络之间转发流量。"),
    },
    {
      prompt: t("Two PCs both have IP 192.168.1.12. What happens?", "Dua PC sama-sama ada IP 192.168.1.12. Apa yang berlaku?", "两台电脑的 IP 都是 192.168.1.12。会怎样？"),
      options: [t("An IP conflict — replies go to the wrong PC or get lost", "Konflik IP — balasan pergi ke PC salah atau hilang", "IP 冲突——回复发错电脑或丢失"), t("Internet becomes twice as fast", "Internet jadi dua kali laju", "网速翻倍"), t("Nothing, it's normal", "Tiada apa-apa, ia biasa", "没事，很正常")],
      answer: 0,
      why: t("Every device on a network needs a unique address, just like houses on a street.", "Setiap peranti dalam rangkaian perlukan alamat unik, seperti rumah di satu jalan.", "网络中每台设备都需要唯一地址，就像一条街上的门牌号。"),
    },
  ],
};
