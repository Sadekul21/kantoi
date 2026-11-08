import type { DistrictId } from "./types";
import { zones } from "./zones";

// Colours for each zone card and banner (shared by server pages and client maps).
export const districtStyle = Object.fromEntries(zones.map((z) => [z.id, z.colors])) as Record<DistrictId, (typeof zones)[number]["colors"]>;
