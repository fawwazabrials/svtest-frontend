import "server-only";

import type { Article, PostForm, Status } from "@/lib/schemas/post";

const API_URL = process.env.API_URL;

export class ArticleNotFoundError extends Error {
  constructor(id: number | string) {
    super(`Article ${id} not found`);
    this.name = "ArticleNotFoundError";
  }
}

async function extractErrorMessage(res: Response, fallback: string) {
  try {
    const body = (await res.json()) as { message?: string };
    return body.message ?? fallback;
  } catch {
    return fallback;
  }
}

export async function listPosts({
  status,
  limit,
  offset,
}: {
  status?: Status;
  limit: number;
  offset: number;
}): Promise<{ data: Article[]; total: number }> {
  const url = new URL(`${API_URL}/article/${limit}/${offset}`);
  if (status) url.searchParams.set("status", status);

  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(await extractErrorMessage(res, "Failed to list articles"));
  }

  const data = (await res.json()) as Article[];
  const total = Number(res.headers.get("X-Total-Count") ?? data.length);

  return { data, total };
}

export async function getPost(id: number | string): Promise<Article> {
  const res = await fetch(`${API_URL}/article/${id}`, { cache: "no-store" });

  if (res.status === 404) {
    throw new ArticleNotFoundError(id);
  }
  if (!res.ok) {
    throw new Error(await extractErrorMessage(res, "Failed to fetch article"));
  }

  return (await res.json()) as Article;
}

export async function createPost(body: PostForm): Promise<Article> {
  const res = await fetch(`${API_URL}/article/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(await extractErrorMessage(res, "Failed to create article"));
  }

  return (await res.json()) as Article;
}

export async function updatePost(
  id: number | string,
  body: PostForm
): Promise<Article> {
  const res = await fetch(`${API_URL}/article/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  if (res.status === 404) {
    throw new ArticleNotFoundError(id);
  }
  if (!res.ok) {
    throw new Error(await extractErrorMessage(res, "Failed to update article"));
  }

  return (await res.json()) as Article;
}

export async function deletePost(id: number | string): Promise<void> {
  const res = await fetch(`${API_URL}/article/${id}`, {
    method: "DELETE",
    cache: "no-store",
  });

  if (res.status === 404) {
    throw new ArticleNotFoundError(id);
  }
  if (!res.ok) {
    throw new Error(await extractErrorMessage(res, "Failed to delete article"));
  }
}
