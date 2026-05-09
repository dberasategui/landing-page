import { GitBranch, LineChart, Shield, Users } from "lucide-react";
import type { FeatureIcon } from "@/lib/site";

const map = {
  workflow: GitBranch,
  users: Users,
  chart: LineChart,
  shield: Shield,
} as const;

export function FeatureIcon({ name }: { name: FeatureIcon }) {
  const Icon = map[name];
  return (
    <div className="bg-background ring-border inline-flex size-11 items-center justify-center rounded-xl shadow-sm ring-1">
      <Icon className="size-5" aria-hidden />
    </div>
  );
}
