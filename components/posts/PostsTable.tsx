import Link from "next/link";
import { Eye, Pencil } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { buttonVariants } from "@/components/ui/button";
import { StatusBadge } from "@/components/posts/StatusBadge";
import type { Article } from "@/lib/schemas/post";

export function PostsTable({
  articles,
  emptyMessage,
}: {
  articles: Article[];
  emptyMessage: string;
}) {
  if (articles.length === 0) {
    return (
      <div className="rounded-lg border border-dashed py-16 text-center text-sm text-muted-foreground">
        {emptyMessage}
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Title</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {articles.map((article) => (
          <TableRow key={article.id}>
            <TableCell className="max-w-xs truncate font-medium">
              {article.title}
            </TableCell>
            <TableCell>{article.category}</TableCell>
            <TableCell>
              <StatusBadge status={article.status} />
            </TableCell>
            <TableCell className="text-right">
              <div className="flex justify-end gap-1">
                <Link
                  href={`/${article.id}`}
                  aria-label={`View ${article.title}`}
                  className={buttonVariants({ variant: "ghost", size: "icon" })}
                >
                  <Eye />
                </Link>
                <Link
                  href={`/${article.id}/edit`}
                  aria-label={`Edit ${article.title}`}
                  className={buttonVariants({ variant: "ghost", size: "icon" })}
                >
                  <Pencil />
                </Link>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
