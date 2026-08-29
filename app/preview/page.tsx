import Link from "next/link";

import { Pagination } from "@/components/posts/Pagination";
import { listPosts } from "@/lib/api/posts";

const PAGE_SIZE = 9;
const EXCERPT_LENGTH = 160;

function excerpt(content: string) {
  if (content.length <= EXCERPT_LENGTH) return content;
  return `${content.slice(0, EXCERPT_LENGTH).trimEnd()}...`;
}

export default async function PreviewPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);
  const limit = PAGE_SIZE;
  const offset = (page - 1) * limit;

  const { data, total } = await listPosts({ status: "publish", limit, offset });
  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 p-6 sm:p-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-semibold">Blog</h1>
        <p className="text-muted-foreground">Latest published articles</p>
      </div>

      {data.length === 0 ? (
        <div className="rounded-lg border border-dashed py-16 text-center text-sm text-muted-foreground">
          No published posts yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((article) => (
            <Link
              key={article.id}
              href={`/${article.id}`}
              className="flex flex-col gap-2 rounded-lg border p-5 transition-colors hover:bg-muted/50"
            >
              <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {article.category}
              </span>
              <h2 className="text-lg font-semibold leading-snug">{article.title}</h2>
              <p className="text-sm text-muted-foreground">{excerpt(article.content)}</p>
            </Link>
          ))}
        </div>
      )}

      <Pagination currentPage={page} totalPages={totalPages} basePath="/preview" />
    </div>
  );
}
