// "Restore the Digital City": toy SOC logs and a first-match firewall, tested in a sandbox.
// Only documentation/private IP ranges are used (203.0.113.x, 10.x, example customers).

export type LogLine = { time: string; src: string; port: number; request: string; status: string };
export type Packet = { src: string; port: number; who: "customer" | "admin" | "attacker" | "stranger"; legit: boolean };
export type Rule = { action: "allow" | "deny"; src: string; port: number | "any" };
export type Verdict = { packet: Packet; action: "allow" | "deny"; ok: boolean; rule: number }; // rule -1 = default policy

export const matches = (r: Rule, p: Packet) => (r.src.trim() === "any" || r.src.trim() === p.src) && (r.port === "any" || r.port === p.port);

export function decide(rules: Rule[], fallback: "allow" | "deny", p: Packet): { action: "allow" | "deny"; rule: number } {
  const i = rules.findIndex((r) => matches(r, p));
  return i < 0 ? { action: fallback, rule: -1 } : { action: rules[i].action, rule: i };
}

export function sandbox(rules: Rule[], fallback: "allow" | "deny", packets: Packet[]): Verdict[] {
  return packets.map((packet) => {
    const d = decide(rules, fallback, packet);
    return { packet, ...d, ok: (d.action === "allow") === packet.legit };
  });
}

// Per-source summary that helps an analyst spot the attacker.
export function topTalkers(logs: LogLine[]) {
  const map = new Map<string, { src: string; total: number; failed: number; ports: Set<number> }>();
  for (const l of logs) {
    const e = map.get(l.src) ?? { src: l.src, total: 0, failed: 0, ports: new Set<number>() };
    e.total++;
    if (/^(401|403)|fail/i.test(l.status)) e.failed++;
    e.ports.add(l.port);
    map.set(l.src, e);
  }
  return [...map.values()].sort((a, b) => b.failed - a.failed || b.total - a.total);
}
