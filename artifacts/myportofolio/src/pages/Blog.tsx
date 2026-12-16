import { useEffect } from "react";
import { Link } from "wouter";
import { useListContent } from "@workspace/api-client-react";
import type { ContentItem } from "@workspace/api-client-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { FileText, ArrowRight, Calendar } from "lucide-react";

export function formatDate(value?: string) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

export function excerpt(body: string, max = 180) {
  const text = body.replace(/\s+/g, " ").trim();
  return text.length > max ? text.slice(0, max).trimEnd() + "\u2026" : text;
}

function BlogCard({ post }: { post: ContentItem }) {
  return (
    <Link
      href={`/blog/${post.id}`}
      className="group flex h-full flex-col rounded-xl border border-border/40 bg-card/30 backdrop-blur-sm p-5 transition-all duration-300 hover:-translate-y-1 hover:border-border hover:shadow-xl hover:shadow-black/30"
    >
      <div className="mb-3 flex items-center gap-2">
        <Badge variant="secondary" className="capitalize">{post.section === "custom" && post.sectionLabel ? post.sectionLabel : post.section}</Badge>
        {post.createdAt && (
          <span className="flex items-center gap-1 text-[11px] text-muted-foreground/70">
            <Calendar className="h-3 w-3" /> {formatDate(post.createdAt)}
          </span>
        )}
      </div>
      <h3 className="mb-2 text-base font-semibold leading-snug group-hover:text-primary transition-colors">
        {post.title}
      </h3>
      <p className="flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-3">
        {excerpt(post.body)}
      </p>
      {post.tags && post.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-border/60 bg-secondary/40 px-2 py-0.5 text-[11px] font-medium text-muted-foreground">{tag}</span>
          ))}
        </div>
      )}
      <span className="mt-4 flex items-center gap-1 text-xs font-medium text-primary">
        Baca selengkapnya <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

export default function Blog() {
  const { data: contents, isLoading } = useListContent({ published: true });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const posts = (contents ?? [])
    .filter((c) => c.published)
    .slice()
    .sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""));

  return (
    <div className="container max-w-6xl mx-auto py-12 md:py-20 px-4">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          My <span className="text-primary">Blog</span>
        </h1>
        <p className="text-base text-muted-foreground max-w-xl leading-relaxed">
          Tulisan dan catatan yang saya publikasikan dari panel content.
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="rounded-xl border border-border/40 p-5 space-y-3">
              <Skeleton className="h-5 w-20" />
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-20 bg-card/20 rounded-xl border border-dashed border-border">
          <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4 opacity-30" />
          <h3 className="text-lg font-medium text-foreground mb-2">Belum ada artikel</h3>
          <p className="text-muted-foreground text-sm">
            Artikel yang dipublikasikan akan tampil di sini.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
