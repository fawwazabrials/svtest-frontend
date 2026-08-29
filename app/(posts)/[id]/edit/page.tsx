import { notFound } from "next/navigation";

import { EditPostForm } from "@/components/posts/EditPostForm";
import { ArticleNotFoundError, getPost } from "@/lib/api/posts";

export default async function EditPostPage({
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
      <h1 className="text-2xl font-semibold">Edit Post</h1>
      <EditPostForm
        id={article.id}
        defaultValues={{
          title: article.title,
          content: article.content,
          category: article.category,
          status: article.status,
        }}
      />
    </div>
  );
}
