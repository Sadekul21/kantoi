import type { Level } from "@/math";

// Tailwind needs full class names written out, so each level's colours live here.
export const levelStyle: Record<Level, { solid: string; soft: string; text: string; ring: string; shadow: string }> = {
  0: { solid: "bg-leaf", soft: "bg-leaf-soft", text: "text-[#166534]", ring: "border-leaf", shadow: "shadow-[0_4px_0_#166534]" },
  1: { solid: "bg-cyan", soft: "bg-cyan-soft", text: "text-[#0B5566]", ring: "border-cyan", shadow: "shadow-[0_4px_0_#0B5566]" },
  2: { solid: "bg-orange", soft: "bg-orange-soft", text: "text-[#9A3412]", ring: "border-orange", shadow: "shadow-[0_4px_0_#C2410C]" },
  3: { solid: "bg-berry", soft: "bg-berry-soft", text: "text-[#831843]", ring: "border-berry", shadow: "shadow-[0_4px_0_#6B0F35]" },
  4: { solid: "bg-teal", soft: "bg-cyan-soft", text: "text-teal", ring: "border-teal", shadow: "shadow-[0_4px_0_#0B2A30]" },
};
