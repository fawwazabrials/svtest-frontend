"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { PostForm } from "@/components/posts/PostForm";
import { createPostAction } from "@/lib/actions/posts";
import type { PostForm as PostFormValues } from "@/lib/schemas/post";

export default function NewPostPage() {
  const router = useRouter();

  async function handleCreate(values: PostFormValues) {
    try {
      await createPostAction(values);
      toast.success(
        values.status === "publish" ? "Post published" : "Post saved as draft"
      );
      router.push("/");
    } catch {
      toast.error("Failed to create post");
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-6 sm:p-8">
      <h1 className="text-2xl font-semibold">Add New Post</h1>
      <PostForm mode="create" onSubmit={handleCreate} />
    </div>
  );
}
