import type { Text } from "@/i18n/config";
import type { LabMission } from "./types";

const t = (en: string, ms: string, zh: string): Text => ({ en, ms, zh });

// TECH HARBOR · Explorer · Level 0 — topology first: which device plugs into which, and why.
export const wireTheCafe: LabMission = {
  id: "wire-the-cafe",
  zone: "harbor",
  stage: 0,
  level: 0,
  emoji: "🔌",
  title: t("Wire the Gaming Café", "Sambung Kafe Permainan", "给游戏咖啡馆接线"),
  story: t(
    "Teh Tarik Go just opened a gaming corner, but the delivery team left every cable in a box. The tournament starts tonight. Kak Siti hands you the cables: connect the café so all three PCs reach the game server.",
    "Teh Tarik Go baru buka sudut permainan, tetapi pasukan penghantaran tinggalkan semua kabel dalam kotak. Kejohanan bermula malam ini. Kak Siti beri anda kabel: sambungkan kafe supaya ketiga-tiga PC sampai ke pelayan permainan.",
    "Teh Tarik Go 刚开了游戏区，但送货团队把所有网线都留在箱子里。比赛今晚开始。Siti 姐把网线交给你：把咖啡馆连好，让三台电脑都能连到游戏服务器。",
  ),
  objectives: [
    t("Know what a PC, switch, router and server each do", "Tahu fungsi PC, suis, penghala dan pelayan", "了解电脑、交换机、路由器和服务器各自的作用"),
    t("Connect five cables in the right places", "Sambung lima kabel di tempat yang betul", "把五根网线接在正确的位置"),
    t("Prove it: ping the game server from every PC", "Buktikan: ping pelayan permainan dari setiap PC", "证明它：从每台电脑 ping 游戏服务器"),
  ],
  minutes: 8,
  learn: {
    points: [
      t("A switch connects devices inside one local network (LAN) — like a power strip for data.", "Suis menyambung peranti dalam satu rangkaian tempatan (LAN) — seperti soket berbilang untuk data.", "交换机连接同一个局域网（LAN）里的设备——就像数据的排插。"),
      t("A router connects different networks together and forwards traffic between them.", "Penghala menyambung rangkaian berbeza dan memajukan trafik antara rangkaian.", "路由器把不同的网络连接起来，并在它们之间转发流量。"),
      t("A ping sends a tiny 'are you there?' message. If a reply comes back, the whole path works.", "Ping menghantar mesej kecil 'awak ada?'. Jika balasan kembali, seluruh laluan berfungsi.", "Ping 发送一个小小的“你在吗？”消息。收到回复，就说明整条路径都通。"),
    ],
    example: {
      label: t("The path of one ping", "Laluan satu ping", "一次 ping 的路径"),
      body: "PC1 ──► Switch ──► Router ──► Game server\n         (LAN)      (between      10.0.0.10\n                     networks)\n\nNo cable at any step = Request timed out.",
      note: t("Ping tells you where the path breaks, so read the error message — it names the missing link.", "Ping memberitahu di mana laluan putus, jadi baca mesej ralat — ia menamakan sambungan yang hilang.", "Ping 会告诉你路径在哪里断了，所以要读错误信息——它会指出缺了哪一段。"),
    },
  },
  prerequisites: [],
  difficulty: 1,
  xp: 100,
  points: 10,
  validator: "network",
  steps: [
    {
      title: t("Cable the café", "Pasang kabel kafe", "给咖啡馆接线"),
      goal: t("Every PC must get a reply from the game server 10.0.0.10.", "Setiap PC mesti mendapat balasan daripada pelayan permainan 10.0.0.10.", "每台电脑都必须收到游戏服务器 10.0.0.10 的回复。"),
      game: {
        type: "network",
        target: "10.0.0.10",
        state: {
          devices: [
            { id: "pc1", kind: "pc", label: "PC1", x: 70, y: 60, ip: "192.168.1.11", mask: "255.255.255.0", gateway: "192.168.1.1", dns: "10.0.0.10" },
            { id: "pc2", kind: "pc", label: "PC2", x: 70, y: 180, ip: "192.168.1.12", mask: "255.255.255.0", gateway: "192.168.1.1", dns: "10.0.0.10" },
            { id: "pc3", kind: "pc", label: "PC3", x: 70, y: 300, ip: "192.168.1.13", mask: "255.255.255.0", gateway: "192.168.1.1", dns: "10.0.0.10" },
            { id: "sw", kind: "switch", label: "Switch", x: 235, y: 180 },
            { id: "rt", kind: "router", label: "Router", x: 390, y: 180, lanIp: "192.168.1.1", lanMask: "255.255.255.0", wanIp: "10.0.0.1", wanMask: "255.255.255.0" },
            { id: "srv", kind: "server", label: "Server", x: 530, y: 180, ip: "10.0.0.10", mask: "255.255.255.0", gateway: "10.0.0.1" },
          ],
          cables: [],
        },
      },
      hints: [
        t("Ping first. The message tells you which cable is missing.", "Ping dahulu. Mesej memberitahu kabel mana yang hilang.", "先 ping。信息会告诉你缺了哪根线。"),
        t("PCs never plug straight into the router here — they all go into the switch.", "PC tidak terus dipasang ke penghala di sini — semuanya masuk ke suis.", "这里的电脑不直接插路由器——它们都接到交换机。"),
        t("Drag PC1, PC2 and PC3 → Switch, then Switch → Router, then Router → Server.", "Seret PC1, PC2 dan PC3 → Suis, kemudian Suis → Penghala, kemudian Penghala → Pelayan.", "把 PC1、PC2、PC3 拖到交换机，再把交换机拖到路由器，最后把路由器拖到游戏服务器。"),
      ],
    },
  ],
  quiz: [
    {
      prompt: t("Which device connects the café's PCs to each other inside the same LAN?", "Peranti mana menyambung PC kafe sesama sendiri dalam LAN yang sama?", "哪个设备把咖啡馆的电脑在同一局域网内互相连接？"),
      options: [t("The switch", "Suis", "交换机"), t("The server", "Pelayan", "服务器"), t("The monitor", "Monitor", "显示器")],
      answer: 0,
      why: t("A switch links devices on one local network.", "Suis menyambung peranti dalam satu rangkaian tempatan.", "交换机连接同一局域网内的设备。"),
    },
    {
      prompt: t("PC2 pings and gets 'Request timed out — no cable to the switch'. What do you check first?", "PC2 ping dan dapat 'Request timed out — tiada kabel ke suis'. Apa yang anda semak dahulu?", "PC2 ping 后显示“请求超时——没有网线连到交换机”。你先检查什么？"),
      options: [t("PC2's cable and link light", "Kabel dan lampu sambungan PC2", "PC2 的网线和连接指示灯"), t("Buy a new server", "Beli pelayan baharu", "买一台新服务器"), t("Restart the game", "Mula semula permainan", "重启游戏")],
      answer: 0,
      why: t("Troubleshoot from the bottom up: physical cable first, then settings.", "Selesaikan masalah dari bawah ke atas: kabel fizikal dahulu, kemudian tetapan.", "从底层开始排查：先查物理网线，再查设置。"),
    },
    {
      prompt: t("Why does the game server need the router?", "Mengapa pelayan permainan memerlukan penghala?", "为什么游戏服务器需要路由器？"),
      options: [t("It is on a different network (10.0.0.x), and routers join networks", "Ia dalam rangkaian berbeza (10.0.0.x), dan penghala menyambung rangkaian", "它在不同的网络（10.0.0.x）里，而路由器负责连接网络"), t("Routers make PCs faster", "Penghala menjadikan PC lebih laju", "路由器让电脑更快"), t("It doesn't need one", "Ia tidak perlukannya", "不需要")],
      answer: 0,
      why: t("The PCs are on 192.168.1.x and the server on 10.0.0.x — only a router can move traffic between them.", "PC dalam 192.168.1.x dan pelayan dalam 10.0.0.x — hanya penghala boleh memindahkan trafik antara keduanya.", "电脑在 192.168.1.x，服务器在 10.0.0.x——只有路由器能在它们之间转发流量。"),
    },
  ],
};

// TECH HARBOR · Builder · Level 0 — plan and type a full IP configuration from scratch.
export const officeSetup: LabMission = {
  id: "office-network-setup",
  zone: "harbor",
  stage: 1,
  level: 0,
  emoji: "🏢",
  title: t("Set Up the New Office", "Sediakan Pejabat Baharu", "配置新办公室"),
  story: t(
    "QuickParcel MY opens a branch office tomorrow morning. The cables are in, but the three PCs are blank — no IP, no gateway, no DNS. Riders need the tracking system at 8 am. Configure every PC so it reaches track.quickparcel.local.",
    "QuickParcel MY membuka cawangan esok pagi. Kabel sudah dipasang, tetapi tiga PC masih kosong — tiada IP, gateway atau DNS. Penunggang perlukan sistem penjejakan jam 8 pagi. Tetapkan setiap PC supaya sampai ke track.quickparcel.local.",
    "QuickParcel MY 明早开新分店。网线已经接好，但三台电脑一片空白——没有 IP、网关和 DNS。骑手早上 8 点就要用追踪系统。请配置每台电脑，让它能连到 track.quickparcel.local。",
  ),
  objectives: [
    t("Choose a unique IP address for each PC inside the office subnet", "Pilih alamat IP unik untuk setiap PC dalam subnet pejabat", "为每台电脑在办公室子网内选一个唯一的 IP 地址"),
    t("Set the subnet mask, default gateway and DNS server", "Tetapkan subnet mask, gateway lalai dan pelayan DNS", "设置子网掩码、默认网关和 DNS 服务器"),
    t("Reach the tracking server by name from all 3 PCs", "Sampai ke pelayan penjejakan dengan nama dari ketiga-tiga PC", "三台电脑都能用名字连到追踪服务器"),
  ],
  minutes: 12,
  learn: {
    points: [
      t("Every PC needs four settings: IP address (its own), subnet mask (size of the local network), default gateway (the router) and DNS server (turns names into IPs).", "Setiap PC perlukan empat tetapan: alamat IP (miliknya), subnet mask (saiz rangkaian tempatan), gateway lalai (penghala) dan pelayan DNS (tukar nama kepada IP).", "每台电脑需要四个设置：IP 地址（自己的）、子网掩码（局域网大小）、默认网关（路由器）和 DNS 服务器（把名字变成 IP）。"),
      t("With mask 255.255.255.0, the first three numbers name the network and the last number names the device: 172.16.5.x.", "Dengan mask 255.255.255.0, tiga nombor pertama menamakan rangkaian dan nombor terakhir menamakan peranti: 172.16.5.x.", "掩码为 255.255.255.0 时，前三个数字代表网络，最后一个数字代表设备：172.16.5.x。"),
      t("Device numbers must be unique, and .0 and .255 are reserved. The gateway must be inside the same network.", "Nombor peranti mesti unik, dan .0 serta .255 dikhaskan. Gateway mesti dalam rangkaian yang sama.", "设备号必须唯一，.0 和 .255 是保留地址。网关必须在同一个网络里。"),
    ],
    example: {
      label: t("A working plan for a different office", "Pelan yang berfungsi untuk pejabat lain", "另一间办公室的可行方案"),
      body: "Router LAN    192.168.8.1 / 255.255.255.0\nDNS server    10.9.0.2\n\nPC-A  IP 192.168.8.21  mask 255.255.255.0\n      gateway 192.168.8.1   DNS 10.9.0.2\nPC-B  IP 192.168.8.22  (unique!)  same mask, gateway, DNS",
      note: t("Click the router and the server on the map to read their addresses — that is where your plan starts.", "Klik penghala dan pelayan pada peta untuk membaca alamat mereka — di situlah pelan anda bermula.", "在地图上点击路由器和服务器读出它们的地址——这就是你方案的起点。"),
    },
  },
  prerequisites: ["wire-the-cafe", "restore-network"],
  difficulty: 2,
  xp: 140,
  points: 16,
  validator: "network",
  steps: [
    {
      title: t("Configure the branch", "Tetapkan cawangan", "配置分店"),
      goal: t("All three PCs must reach track.quickparcel.local. Ping from each one to prove it.", "Ketiga-tiga PC mesti sampai ke track.quickparcel.local. Ping dari setiap satu untuk membuktikannya.", "三台电脑都必须连到 track.quickparcel.local。从每台 ping 一次来证明。"),
      game: {
        type: "network",
        target: "10.20.0.5",
        hostName: "track.quickparcel.local",
        state: {
          devices: [
            { id: "pc1", kind: "pc", label: "PC1", x: 70, y: 60, ip: "", mask: "", gateway: "", dns: "" },
            { id: "pc2", kind: "pc", label: "PC2", x: 70, y: 180, ip: "", mask: "", gateway: "", dns: "" },
            { id: "pc3", kind: "pc", label: "PC3", x: 70, y: 300, ip: "", mask: "", gateway: "", dns: "" },
            { id: "sw", kind: "switch", label: "Switch", x: 235, y: 180 },
            { id: "rt", kind: "router", label: "Router", x: 390, y: 180, lanIp: "172.16.5.1", lanMask: "255.255.255.0", wanIp: "10.20.0.1", wanMask: "255.255.255.0" },
            { id: "srv", kind: "server", label: "Server", x: 530, y: 180, ip: "10.20.0.5", mask: "255.255.255.0", gateway: "10.20.0.1" },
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
        t("Click the Router: its LAN address shows the office network. Click the Server: its IP is also the DNS server.", "Klik Penghala: alamat LAN menunjukkan rangkaian pejabat. Klik Pelayan: IP-nya juga pelayan DNS.", "点击路由器：它的 LAN 地址就是办公室网络。点击追踪服务器：它的 IP 也是 DNS 服务器。"),
        t("Use 172.16.5.x with a different x for each PC (not 1 — that's the router). Mask 255.255.255.0.", "Guna 172.16.5.x dengan x berbeza untuk setiap PC (bukan 1 — itu penghala). Mask 255.255.255.0.", "用 172.16.5.x，每台电脑的 x 不同（不能是 1——那是路由器）。掩码 255.255.255.0。"),
        t("PC1: 172.16.5.11, PC2: 172.16.5.12, PC3: 172.16.5.13 — all with mask 255.255.255.0, gateway 172.16.5.1 and DNS 10.20.0.5.", "PC1: 172.16.5.11, PC2: 172.16.5.12, PC3: 172.16.5.13 — semua dengan mask 255.255.255.0, gateway 172.16.5.1 dan DNS 10.20.0.5.", "PC1：172.16.5.11，PC2：172.16.5.12，PC3：172.16.5.13——掩码都是 255.255.255.0，网关 172.16.5.1，DNS 10.20.0.5。"),
      ],
    },
  ],
  quiz: [
    {
      prompt: t("A PC has IP 172.16.5.40 and mask 255.255.255.0. Which address could another PC on the same LAN use?", "PC ada IP 172.16.5.40 dan mask 255.255.255.0. Alamat mana boleh digunakan PC lain dalam LAN yang sama?", "一台电脑 IP 是 172.16.5.40，掩码 255.255.255.0。同一局域网的另一台电脑可以用哪个地址？"),
      options: [t("172.16.5.41", "172.16.5.41", "172.16.5.41"), t("172.16.6.40", "172.16.6.40", "172.16.6.40"), t("172.16.5.40", "172.16.5.40", "172.16.5.40")],
      answer: 0,
      why: t("Same first three numbers, different last number. 172.16.6.x is another network; .40 is already taken.", "Tiga nombor pertama sama, nombor terakhir berbeza. 172.16.6.x rangkaian lain; .40 sudah digunakan.", "前三个数字相同、最后一个不同。172.16.6.x 是另一个网络；.40 已被占用。"),
    },
    {
      prompt: t("Ping by IP works, but ping by name fails. Which setting is most likely wrong?", "Ping dengan IP berjaya, tetapi ping dengan nama gagal. Tetapan mana paling mungkin salah?", "用 IP ping 成功，用名字 ping 失败。最可能错的是哪个设置？"),
      options: [t("The DNS server", "Pelayan DNS", "DNS 服务器"), t("The cable", "Kabel", "网线"), t("The default gateway", "Gateway lalai", "默认网关")],
      answer: 0,
      why: t("If the IP path works, the cable and gateway are fine. Only name lookup (DNS) is failing.", "Jika laluan IP berfungsi, kabel dan gateway tiada masalah. Hanya carian nama (DNS) yang gagal.", "IP 路径通了，说明网线和网关没问题。只有名字解析（DNS）失败。"),
    },
    {
      prompt: t("What is the job of the default gateway?", "Apakah tugas gateway lalai?", "默认网关的作用是什么？"),
      options: [t("Send traffic to other networks", "Menghantar trafik ke rangkaian lain", "把流量送到其他网络"), t("Store files", "Menyimpan fail", "存储文件"), t("Give the PC its name", "Memberi nama kepada PC", "给电脑起名字")],
      answer: 0,
      why: t("Anything not on the local subnet goes to the gateway (the router), which forwards it.", "Apa sahaja yang bukan dalam subnet tempatan dihantar ke gateway (penghala) untuk dimajukan.", "不在本地子网的流量都会发给网关（路由器），由它转发。"),
    },
  ],
};
