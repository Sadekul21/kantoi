import type { DistrictId } from "./types";

// Colours for each district card and banner (shared by server pages and client maps).
export const districtStyle: Record<DistrictId, { card: string; soft: string; accent: string }> = {
  code: { card: "bg-gradient-to-br from-[#2E1065] to-[#4C1D95] text-white", soft: "text-[#DDD6FE]", accent: "#A78BFA" },
  cyber: { card: "bg-[#0B1F24] text-white", soft: "text-[#C8E6EA]", accent: "#5EEAD4" },
  data: { card: "bg-cyan-soft text-ink", soft: "text-[#0B3B45]", accent: "#0E7490" },
};

