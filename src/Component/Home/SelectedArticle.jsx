import data from "../../posts.json";
import ArticleCard from "../Blog/ArticlesCard/ArticlesCard";
import { ChevronLeft } from "lucide-react";

export default function SelectedArticle() {
  return (
    <>
      <section className="py-24 bg-[#0a0a0a] relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-1/3 h-full bg-linear-to-r from-orange-500/5 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <div className="before-label rounded-full py-2 px-4 text-sm font-medium bg-[#f973161a] border border-[#f973164d] inline-flex items-center gap-2 mb-8 animate-fade-in ">
                <span className="relative flex h-2 w-2 ">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                </span>
                <span className="text-sm font-medium text-neutral-300">
                  الأحدث
                </span>
              </div>
              <h2 className="font-bold text-4xl text-white">مقالات مختارة</h2>
              <p className="mt-4 text-2xl text-neutral-400  max-w-lg">
                محتوى منتقى لبدء رحلة تعلمك
              </p>
            </div>
            <a
              href="/blog"
              className="group inline-flex items-center gap-2 text-orange-500 font-semibold hover:text-orange-400 transition-colors"
            >
              عرض جميع المقالات
              <ChevronLeft className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" />
            </a>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.posts.slice(3, 6).map((post) => (
              <ArticleCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
