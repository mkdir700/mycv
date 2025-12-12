import { ArticleCard } from "@/components/cv/article-card";
import type { Article } from "@/lib/types/cv";

type BlogSectionProps = {
  articles: Article[];
};

export const BlogSection = ({ articles }: BlogSectionProps) => {
  return (
    <section id="blog" className="scroll-mt-24 space-y-6">
      <div className="flex items-center gap-4">
        <h2 className="pr-4 text-2xl font-bold">Recent Writing</h2>
        <div className="h-px flex-1 bg-gray-200 dark:bg-[#2d372a]" />
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.title} article={article} />
        ))}
      </div>
    </section>
  );
};
