import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { StatusBadge } from "@/components/posts/StatusBadge";
import { PostRowActions } from "@/components/posts/PostRowActions";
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
              <PostRowActions article={article} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
