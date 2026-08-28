import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function buildHref(
  basePath: string,
  params: Record<string, string | undefined>,
  page: number
) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value) search.set(key, value);
  }
  if (page > 1) search.set("page", String(page));
  const qs = search.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

export function Pagination({
  currentPage,
  totalPages,
  basePath,
  params = {},
}: {
  currentPage: number;
  totalPages: number;
  basePath: string;
  params?: Record<string, string | undefined>;
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-1">
      <PageLink
        page={currentPage - 1}
        disabled={currentPage <= 1}
        basePath={basePath}
        params={params}
        label="Previous page"
      >
        Previous
      </PageLink>

      {pages.map((page) => (
        <Link
          key={page}
          href={buildHref(basePath, params, page)}
          aria-current={page === currentPage ? "page" : undefined}
          aria-label={`Page ${page}`}
          className={cn(
            buttonVariants({
              variant: page === currentPage ? "default" : "outline",
              size: "icon",
            })
          )}
        >
          {page}
        </Link>
      ))}

      <PageLink
        page={currentPage + 1}
        disabled={currentPage >= totalPages}
        basePath={basePath}
        params={params}
        label="Next page"
      >
        Next
      </PageLink>
    </nav>
  );
}

function PageLink({
  page,
  disabled,
  basePath,
  params,
  label,
  children,
}: {
  page: number;
  disabled: boolean;
  basePath: string;
  params: Record<string, string | undefined>;
  label: string;
  children: React.ReactNode;
}) {
  if (disabled) {
    return (
      <span
        aria-disabled="true"
        aria-label={label}
        className={cn(
          buttonVariants({ variant: "outline" }),
          "pointer-events-none opacity-50"
        )}
      >
        {children}
      </span>
    );
  }

  return (
    <Link
      href={buildHref(basePath, params, page)}
      aria-label={label}
      className={buttonVariants({ variant: "outline" })}
    >
      {children}
    </Link>
  );
}
