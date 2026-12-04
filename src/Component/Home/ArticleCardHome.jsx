import { Card } from "flowbite-react";
import { Clock, MoveLeft, Star } from "lucide-react";

export default function ArticleCardHome({ post }) {
  return (
    <Card className="[&>div]:p-0! [&>div]max-w-sm group relative bg-[#161616] rounded-3xl overflow-hidden border border-[#262626] hover:border-orange-500/30 transition-all duration-500 ">
      <a href="">
        <div className="grid md:grid-cols-2 gap-0">

        <div className="relative h-72 md:h-100 overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
          <div className="absolute top-4 right-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-linear-to-r from-orange-500 to-yellow-500 text-white text-xs font-semibold rounded-full">
              <Star className="fill-white w-3.5 h-3.5" />
              مميز{" "}
            </span>
          </div>
        </div>
        <div className="p-8 md:p-10 flex flex-col justify-center bg-[#161616]">
          <div className="flex items-center gap-3 text-sm text-neutral-500 mb-3">
            <span className="px-3 py-1 bg-orange-500/10 text-orange-500 text-xs font-semibold rounded-full border border-orange-500/20">
              {post.category}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {post.readTime}
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-orange-500 transition-colors duration-300 leading-tight">
            {post.title}
          </h2>

          <p className="text-neutral-400 mb-6 line-clamp-3 leading-relaxed">
            {post.excerpt}
          </p>
          <div className="flex items-center justify-between mt-auto">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-[#262626] shadow-md"
                />
                <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-orange-500 rounded-full border-2 border-[#161616]"></div>
              </div>

              <div>
                <p className="text-sm font-semibold text-white">
                  {post.author.name}
                </p>

                <p className="text-xs text-neutral-500">
                  {new Date(post.date).toLocaleDateString("ar-EG", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 text-orange-500 font-semibold text-sm group-hover:gap-3 transition-all duration-300">
              اقرأ المقال
              <MoveLeft className="w-5 h-5" />
            </span>
          </div>
        </div>
        </div>
      </a>
    </Card>
  );
}
