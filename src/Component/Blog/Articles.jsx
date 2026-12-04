import { ChevronLeft, ChevronRight, LayoutGrid, Search, TextAlignJustify } from "lucide-react";
import data from "../../posts.json";
import { useState } from "react";
import ArticleCard from "./ArticlesCard/ArticlesCard";
export default function Articles() {
  const [currentPage, setCurrentPage] = useState(1);

  const articlesPerPage = 6;

  const startIndex = (currentPage - 1) * articlesPerPage;

  const totalPages = Math.ceil(data.posts.length / articlesPerPage);

  const currentArticles = data.posts.slice(
    startIndex,
    startIndex + articlesPerPage,
  );

  return (
    <>
      <div className="sticky top-20 z-40 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="w-full">
            <div className="w-full h-13 bg-[#161616] border border-[#262626] rounded-xl flex items-center px-5 gap-4 focus-within:border-orange-500 transition-all">
              <input
                type="search"
                placeholder="ابحث في المقالات..."
                className="w-full h-full bg-transparent border-none outline-none text-white text-right placeholder:text-[#777777]
    focus:ring-orange-500"
              />
              <Search
                size={18}
                strokeWidth={1.8}
                className="text-[#777777] shrink-0"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 scroll-mt-36.5">
        <div className="mb-8 flex items-center justify-between">
          <p className="text-neutral-400">
            عرض
            <span className="font-bold text-white"> 28 </span>
            مقالات
          </p>
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-[#161616] border border-[#262626] rounded-xl p-1">
              <button className="p-2 rounded-lg transition-all duration-300 bg-orange-500 text-white">
                <LayoutGrid className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-lg transition-all duration-300 text-neutral-400 hover:text-white">
                <TextAlignJustify className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentArticles.map((post) => (
            <ArticleCard key={post.id} post={post} />
          ))}
        </div>
        <div className="flex justify-center items-center gap-3 mt-10">
          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded-lg border border-[#333] text-white disabled:opacity-30"
          >
            <ChevronRight />
          </button>

          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index}
              onClick={() => setCurrentPage(index + 1)}
              className={`px-4 py-2 rounded-lg border ${
                currentPage === index + 1
                  ? "bg-orange-500 text-white border-orange-500"
                  : "border-[#333] text-white"
              }`}
            >
              {index + 1}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded-lg border border-[#333] text-white disabled:opacity-30"
          >
            <ChevronLeft />
          </button>
        </div>
      </div>
    </>
  );
}
