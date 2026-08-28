import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { StatusTabs } from "@/components/posts/StatusTabs";
import { PostsTable } from "@/components/posts/PostsTable";
import { Pagination } from "@/components/posts/Pagination";
import { listPosts } from "@/lib/api/posts";
import { statusEnum, type Status } from "@/lib/schemas/post";

const PAGE_SIZE = 10;

const EMPTY_MESSAGES: Record<"all" | Status, string> = {
  all: "No posts yet. Create your first post to get started.",
  publish: "No published posts yet.",
  draft: "No drafts yet.",
  trash: "Trash is empty.",
};

export default async function AllPostsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; page?: string }>;
}) {
  const params = await searchParams;

  const statusResult = statusEnum.safeParse(params.status);
  const status = statusResult.success ? statusResult.data : undefined;

  const page = Math.max(1, Number(params.page) || 1);
  const limit = PAGE_SIZE;
  const offset = (page - 1) * limit;

  const { data, total } = await listPosts({ status, limit, offset });
  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">All Posts</h1>
        <div className="flex gap-2">
          <Link href="/preview" className={buttonVariants({ variant: "outline" })}>
            Preview
          </Link>
          <Link href="/new" className={buttonVariants()}>
            + Add Post
          </Link>
        </div>
      </div>

      <StatusTabs activeStatus={status} />

      <PostsTable articles={data} emptyMessage={EMPTY_MESSAGES[status ?? "all"]} />

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        basePath="/"
        params={{ status }}
      />
    </div>
  );
}
