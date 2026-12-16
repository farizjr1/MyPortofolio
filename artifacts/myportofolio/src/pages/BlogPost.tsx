import { useEffect } from "react";
import { Link, useParams } from "wouter";
import { useListContent } from "@workspace/api-client-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Calendar, FileText } from "lucide-react";
import { formatDate } from "./Blog";

export default function BlogPost() {
  const params = useParams<{ id: string }>();
  const { data: contents, isLoading } = useListContent({ published: true });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [params.id]);

  const post = (contents ?? []).find((c) => c.id === params.id && c.published);

  return (
    <div className="container max-w-3xl mx-auto py-12 md:py-20 px-4">
      <Link
        href="/blog"
        className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
      >
        <ArrowLeft className="h-4 w-4" /> Kembali ke Blog
      </Link>

      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-[300px] w-full rounded-xl" />
        </div>
      ) : !post ? (
        <div className="text-center py-20 bg-card/20 rounded-xl border border-dashed border-border">
          <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4 opacity-30" />
          <h3 className="text-lg font-medium text-foreground mb-2">Artikel tidak ditemukan</h3>
          <p className="text-muted-foreground text-sm">
            Artikel ini mungkin belum dipublikasikan atau sudah dihapus.
          </p>
        </div>
      ) : (
        <article>
          <div className="mb-4 flex items-center gap-2">
            <Badge variant="secondary" className="capitalize">{post.section === "custom" && post.sectionLabel ? post.sectionLabel : post.section}</Badge>
            {post.createdAt && (
              <span className="flex items-center gap-1 text-xs text-muted-foreground/70">
                <Calendar className="h-3.5 w-3.5" /> {formatDate(post.createdAt)}
              </span>
            )}
          </div>
          {post.tags && post.tags.length > 0 && (
            <div className="mb-4 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-border/60 bg-secondary/40 px-2.5 py-0.5 text-xs font-medium text-muted-foreground">{tag}</span>
              ))}
            </div>
          )}
          <h1 className="mb-8 text-3xl md:text-4xl font-bold tracking-tight leading-tight">
            {post.title}
          </h1>
          <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
            {post.body
              .split(/\n{2,}/)
              .map((para) => para.trim())
              .filter(Boolean)
              .map((para, i) => (
                <p key={i} className="whitespace-pre-line">{para}</p>
              ))}
          </div>
        </article>
      )}
    </div>
  );
}
