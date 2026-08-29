import Link from "next/link";
import { notFound } from "next/navigation";

import { buttonVariants } from "@/components/ui/button";
import { StatusBadge } from "@/components/posts/StatusBadge";
import { ArticleNotFoundError, getPost } from "@/lib/api/posts";

export default async function ArticleViewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let article;
  try {
    article = await getPost(id);
  } catch (error) {
    if (error instanceof ArticleNotFoundError) notFound();
    throw error;
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <Link href="/" className={buttonVariants({ variant: "outline" })}>
          Back to All Posts
        </Link>
        <Link
          href={`/${article.id}/edit`}
          className={buttonVariants()}
        >
          Edit
        </Link>
      </div>

      <article className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={article.status} />
          <span className="text-sm text-muted-foreground">{article.category}</span>
        </div>
        <h1 className="text-3xl font-semibold">{article.title}</h1>
        <div className="whitespace-pre-wrap text-base leading-relaxed text-foreground/90">
          {article.content}
        </div>
      </article>
    </div>
  );
}
