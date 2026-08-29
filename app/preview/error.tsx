"use client";

import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";

export default function PreviewError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-4 p-6 py-24 text-center sm:p-8">
      <h2 className="text-xl font-semibold">Something went wrong</h2>
      <p className="max-w-md text-sm text-muted-foreground">
        {error.message || "Failed to load the blog. Please try again."}
      </p>
      <div className="flex gap-2">
        <Button onClick={() => retry()}>Try again</Button>
        <Link href="/" className={buttonVariants({ variant: "outline" })}>
          Back to All Posts
        </Link>
      </div>
    </div>
  );
}
