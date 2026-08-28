import { z } from "zod";

export const statusEnum = z.enum(["publish", "draft", "trash"]);
export type Status = z.infer<typeof statusEnum>;

export const postSchema = z.object({
  title: z.string().min(20, "Title must be at least 20 characters"),
  content: z.string().min(200, "Content must be at least 200 characters"),
  category: z.string().min(3, "Category must be at least 3 characters"),
  status: statusEnum,
});

export type PostForm = z.infer<typeof postSchema>;

export type Article = {
  id: number;
  title: string;
  content: string;
  category: string;
  status: Status;
  created_date: string;
  updated_date: string;
};
