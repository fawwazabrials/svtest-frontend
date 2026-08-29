"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { PostForm } from "@/components/posts/PostForm";
import { updatePostAction } from "@/lib/actions/posts";
import type { PostForm as PostFormValues } from "@/lib/schemas/post";

export function EditPostForm({
  id,
  defaultValues,
}: {
  id: number;
  defaultValues: PostFormValues;
}) {
  const router = useRouter();

  async function handleUpdate(values: PostFormValues) {
    try {
      await updatePostAction(id, values);
      toast.success("Post updated");
      router.push("/");
    } catch {
      toast.error("Failed to update post");
    }
  }

  return (
    <PostForm mode="edit" defaultValues={defaultValues} onSubmit={handleUpdate} />
  );
}
