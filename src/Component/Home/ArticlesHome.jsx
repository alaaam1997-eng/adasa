import { ChevronLeft } from "lucide-react";
import data from "../../posts.json";
import ArticleCardHome from "./ArticleCardHome";
import { Link } from "react-router-dom";
export default function articlesHome() {
  return (
    <>
      <section className="py-24 bg-[#0a0a0a] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-linear-to-l from-orange-500/5 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
            <div className="before-label rounded-full py-2 px-4 text-sm font-medium bg-[#f973161a] border border-[#f973164d] inline-flex items-center gap-2 mb-8 animate-fade-in ">
              <span className="relative flex h-2 w-2 ">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
              </span>
              <span className="text-sm font-medium text-neutral-300">مميز</span>
            </div>
            <h2 className="font-bold text-4xl text-white">مقالات مختارة</h2>
            <p className="mt-4 text-2xl text-neutral-400  max-w-lg">محتوى منتقى لبدء رحلة تعلمك</p>
            </div>
            <Link to="/blog" className="group inline-flex items-center gap-2 px-5 py-2.5 bg-linear-to-r from-orange-500 to-orange-600 text-white rounded-xl font-medium transition-all duration-300 hover:-translate-y-0.5">عرض الكل
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            </Link>
          </div>
            <div className="space-y-8 w-full">
              {data.posts.slice(0, 3).map((post) => (
                <ArticleCardHome key={post.id} post={post} />
              ))}
            </div>
        </div>
      </section>
    </>
  );
}
