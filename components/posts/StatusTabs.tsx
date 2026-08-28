import Link from "next/link";
import { cn } from "@/lib/utils";
import type { Status } from "@/lib/schemas/post";

const TABS: { label: string; status?: Status }[] = [
  { label: "All", status: undefined },
  { label: "Published", status: "publish" },
  { label: "Drafts", status: "draft" },
  { label: "Trashed", status: "trash" },
];

export function StatusTabs({ activeStatus }: { activeStatus?: Status }) {
  return (
    <nav
      aria-label="Post status"
      className="inline-flex w-fit items-center gap-1 rounded-lg bg-muted p-1 text-muted-foreground"
    >
      {TABS.map(({ label, status }) => {
        const isActive = activeStatus === status;
        const href = status ? `/?status=${status}` : "/";
        return (
          <Link
            key={label}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "rounded-md px-3 py-1 text-sm font-medium transition-colors",
              isActive
                ? "bg-background text-foreground shadow-sm"
                : "hover:text-foreground"
            )}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
