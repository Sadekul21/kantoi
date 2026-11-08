import { BrainCircuit, ChartColumn, CodeXml, Server, ShieldCheck, type LucideProps } from "lucide-react";
import type { DistrictId } from "@/tech";

// One icon per district (the project's icon library, not emoji).
const icons = { code: CodeXml, cyber: ShieldCheck, data: ChartColumn, ai: BrainCircuit, harbor: Server } as const;

export default function ZoneIcon({ zone, ...props }: { zone: DistrictId } & LucideProps) {
  const Icon = icons[zone];
  return <Icon aria-hidden="true" {...props} />;
}
