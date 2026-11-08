// "Restore the Network": deterministic ping logic for a tiny LAN.
// PCs → switch → router (LAN side) → router (server side) → server.

export type DeviceKind = "pc" | "switch" | "router" | "server";
export type Device = { id: string; kind: DeviceKind; label: string; x: number; y: number; ip?: string; mask?: string; gateway?: string; dns?: string; lanIp?: string; lanMask?: string; wanIp?: string; wanMask?: string; editable?: boolean };
export type Cable = [string, string];
export type NetState = { devices: Device[]; cables: Cable[] };

export type PingFail =
  | "noCable"
  | "badIp"
  | "badMask"
  | "badGateway"
  | "ipConflict"
  | "gatewayOutside"
  | "localOnly"
  | "gatewayMissing"
  | "uplinkMissing"
  | "serverCable"
  | "returnPath"
  | "dnsFail";
export type PingResult = { ok: true; hops: string[] } | { ok: false; reason: PingFail; hops: string[]; detail?: string };

const parse = (ip?: string) => {
  const m = ip?.trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (!m) return null;
  const parts = m.slice(1).map(Number);
  return parts.every((p) => p <= 255) ? parts : null;
};
const toInt = (p: number[]) => ((p[0] << 24) >>> 0) + (p[1] << 16) + (p[2] << 8) + p[3];
export const validIp = (ip?: string) => {
  const p = parse(ip);
  return Boolean(p && p[0] !== 0 && p[3] !== 0 && p[3] !== 255);
};
export function validMask(mask?: string) {
  const p = parse(mask);
  if (!p) return false;
  const bits = toInt(p).toString(2).padStart(32, "0");
  return /^1+0+$/.test(bits);
}
export function sameSubnet(a: string, b: string, mask: string) {
  const pa = parse(a), pb = parse(b), pm = parse(mask);
  if (!pa || !pb || !pm) return false;
  const m = toInt(pm);
  return ((toInt(pa) & m) >>> 0) === ((toInt(pb) & m) >>> 0);
}

export const linked = (s: NetState, a: string, b: string) => s.cables.some(([x, y]) => (x === a && y === b) || (x === b && y === a));

// Which cables make sense: PCs into the switch, switch to the router, router to the server.
export function canConnect(s: NetState, a: string, b: string): boolean {
  const da = s.devices.find((d) => d.id === a);
  const db = s.devices.find((d) => d.id === b);
  if (!da || !db || a === b) return false;
  const pair = [da.kind, db.kind].sort().join("-");
  return pair === "pc-switch" || pair === "router-switch" || pair === "router-server";
}

// target can be an IP or a host name; names are resolved by the DNS server set on the PC.
export function ping(s: NetState, fromId: string, target: string, hostName?: string): PingResult {
  const targetIp = target;
  const pc = s.devices.find((d) => d.id === fromId)!;
  const sw = s.devices.find((d) => d.kind === "switch")!;
  const router = s.devices.find((d) => d.kind === "router")!;
  const server = s.devices.find((d) => d.kind === "server")!;
  const hops = [pc.id];
  if (!linked(s, pc.id, sw.id)) return { ok: false, reason: "noCable", hops };
  if (!validIp(pc.ip)) return { ok: false, reason: "badIp", hops, detail: pc.ip };
  if (!validMask(pc.mask)) return { ok: false, reason: "badMask", hops, detail: pc.mask };
  const clash = s.devices.find((d) => d.id !== pc.id && (d.ip === pc.ip || d.lanIp === pc.ip || d.wanIp === pc.ip));
  if (clash) return { ok: false, reason: "ipConflict", hops, detail: clash.label };
  hops.push(sw.id);
  // Same subnet as the target? (never true here: the server lives behind the router)
  if (sameSubnet(pc.ip!, targetIp, pc.mask!)) return { ok: false, reason: "localOnly", hops, detail: targetIp };
  if (!validIp(pc.gateway)) return { ok: false, reason: "badGateway", hops, detail: pc.gateway };
  if (!sameSubnet(pc.ip!, pc.gateway!, pc.mask!)) return { ok: false, reason: "gatewayOutside", hops, detail: pc.gateway };
  if (!linked(s, sw.id, router.id)) return { ok: false, reason: "uplinkMissing", hops };
  if (pc.gateway !== router.lanIp) return { ok: false, reason: "gatewayMissing", hops, detail: pc.gateway };
  hops.push(router.id);
  if (!linked(s, router.id, server.id) || targetIp !== server.ip) return { ok: false, reason: "serverCable", hops };
  hops.push(server.id);
  // The reply must find its way back: the router only knows its own LAN subnet.
  if (!sameSubnet(pc.ip!, router.lanIp!, router.lanMask!)) return { ok: false, reason: "returnPath", hops, detail: pc.ip };
  // Using a name: the PC must ask the right DNS server (here the school server) first.
  if (hostName && pc.dns?.trim() !== server.ip) return { ok: false, reason: "dnsFail", hops: [pc.id], detail: pc.dns || "—" };
  return { ok: true, hops };
}
