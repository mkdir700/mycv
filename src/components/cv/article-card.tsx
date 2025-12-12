import Link from "next/link";

import type { Article } from "@/lib/types/cv";

type ArticleCardProps = {
  article: Article;
};

export const ArticleCard = ({ article }: ArticleCardProps) => (
  <Link href="#" className="group block space-y-3">
    <div className="aspect-video overflow-hidden rounded-xl bg-gray-200 dark:bg-[#1c2b18]">
      <div
        className={`h-full w-full bg-gradient-to-br ${article.previewGradient} transition-transform duration-500 group-hover:scale-105`}
      />
    </div>
    <div>
      <p className="mb-1 text-xs font-bold text-[#53d22d]">
        {article.category}
      </p>
      <h3 className="text-lg leading-tight font-bold transition-colors group-hover:text-[#53d22d]">
        {article.title}
      </h3>
      <p className="mt-2 line-clamp-2 text-sm text-slate-500 dark:text-[#a5b6a0]">
        {article.summary}
      </p>
    </div>
  </Link>
);
