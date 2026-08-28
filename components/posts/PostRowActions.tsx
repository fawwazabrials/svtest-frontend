"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { Eye, Pencil, Trash2, RotateCcw } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { updatePostAction, deletePostAction } from "@/lib/actions/posts";
import type { Article } from "@/lib/schemas/post";

export function PostRowActions({ article }: { article: Article }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [deleteOpen, setDeleteOpen] = useState(false);

  const isTrashed = article.status === "trash";

  function handleTrash() {
    startTransition(async () => {
      try {
        await updatePostAction(article.id, {
          title: article.title,
          content: article.content,
          category: article.category,
          status: "trash",
        });
        router.refresh();
        toast.success("Post moved to trash");
      } catch {
        toast.error("Failed to move post to trash");
      }
    });
  }

  function handleRestore() {
    startTransition(async () => {
      try {
        await updatePostAction(article.id, {
          title: article.title,
          content: article.content,
          category: article.category,
          status: "draft",
        });
        router.refresh();
        toast.success("Post restored to drafts");
      } catch {
        toast.error("Failed to restore post");
      }
    });
  }

  function handleDelete() {
    startTransition(async () => {
      try {
        await deletePostAction(article.id);
        setDeleteOpen(false);
        router.refresh();
        toast.success("Post permanently deleted");
      } catch {
        toast.error("Failed to delete post");
      }
    });
  }

  return (
    <div className="flex justify-end gap-1">
      <Link
        href={`/${article.id}`}
        aria-label={`View ${article.title}`}
        className={buttonVariants({ variant: "ghost", size: "icon" })}
      >
        <Eye />
      </Link>

      {!isTrashed && (
        <>
          <Link
            href={`/${article.id}/edit`}
            aria-label={`Edit ${article.title}`}
            className={buttonVariants({ variant: "ghost", size: "icon" })}
          >
            <Pencil />
          </Link>
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Move ${article.title} to trash`}
            disabled={isPending}
            onClick={handleTrash}
          >
            <Trash2 />
          </Button>
        </>
      )}

      {isTrashed && (
        <>
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Restore ${article.title}`}
            disabled={isPending}
            onClick={handleRestore}
          >
            <RotateCcw />
          </Button>

          <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
            <AlertDialogTrigger
              render={
                <Button
                  variant="destructive"
                  size="icon"
                  aria-label={`Delete ${article.title} permanently`}
                />
              }
            >
              <Trash2 />
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete permanently?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will permanently delete &ldquo;{article.title}&rdquo;. This
                  action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction disabled={isPending} onClick={handleDelete}>
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </>
      )}
    </div>
  );
}
