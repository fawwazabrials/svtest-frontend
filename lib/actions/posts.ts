"use server";

import { createPost, updatePost, deletePost } from "@/lib/api/posts";
import type { PostForm } from "@/lib/schemas/post";

export async function createPostAction(body: PostForm) {
  return createPost(body);
}

export async function updatePostAction(id: number, body: PostForm) {
  return updatePost(id, body);
}

export async function deletePostAction(id: number) {
  return deletePost(id);
}
