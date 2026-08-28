import { Badge } from "@/components/ui/badge";
import type { Status } from "@/lib/schemas/post";

const STATUS_CONFIG: Record<Status, { label: string; variant: "default" | "secondary" | "destructive" }> = {
  publish: { label: "Published", variant: "default" },
  draft: { label: "Draft", variant: "secondary" },
  trash: { label: "Trashed", variant: "destructive" },
};

export function StatusBadge({ status }: { status: Status }) {
  const config = STATUS_CONFIG[status];
  return <Badge variant={config.variant}>{config.label}</Badge>;
}
