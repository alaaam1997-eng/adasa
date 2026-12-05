import { FolderOpen, Newspaper, PenTool, UserGroup } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#0a0a0a]">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-size-[60px_60px]"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl blob"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl blob"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-orange-500/5 rounded-full blur-3xl"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="before-label rounded-full py-2 px-4 text-sm font-medium bg-[#f973161a] border border-[#f973164d] inline-flex items-center gap-2 mb-8 animate-fade-in ">
            <span className="relative flex h-2 w-2 ">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            <span className="text-sm font-medium text-neutral-300">
              مرحباً بك في عدسة
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
            اكتشف <span className="gradient-text">فن</span>
            <br />
            التصوير الفوتوغرافي
          </h1>
          <p className="text-xl md:text-2xl text-neutral-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
            <Link
              to="/blog"
              className="btn-primary inline-flex items-center justify-center gap-2 group hover:-translate-y-0.5"
            >
              <span>استكشف المقالات</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="lucide lucide-move-left preview-icon w-5 h-5 group-hover:-translate-x-1"
              >
                <path d="M6 8L2 12L6 16" />
                <path d="M2 12H22" />
              </svg>
            </Link>
            <Link
              to="/about"
              className="text-white font-bold border border-[#333] duration-300 hover:text-[#f97316] hover:border-[#f97316] hover:bg-[#f973161a] rounded-full px-8 py-4 inline-flex items-center justify-center gap-2 group"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="lucide lucide-circle-exclamation-point preview-icon"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" x2="12" y1="8" y2="12" />
                <line x1="12" x2="12.01" y1="16" y2="16" />
              </svg>{" "}
              <span>اعرف المزيد</span>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            <div className="bg-[#161616cc] rounded-3xl border border-[#262626] p-4 hover:scale-105 transition-transform duration-300">
              <div className="flex justify-center items-center">
                <Newspaper className="w-7 h-7 text-orange-500 mb-2"/>
              </div>
              <p className="text-2xl md:text-3xl font-bold gradient-text">
                +50
              </p>
              <p className="text-neutral-500 text-sm">مقالة</p>
            </div>
            <div className="bg-[#161616cc] rounded-3xl border border-[#262626] p-4 hover:scale-105 transition-transform duration-300">
              <div className="flex justify-center items-center">
                <UserGroup className="w-7 h-7 text-orange-500 mb-2"/>
              </div>
              <p className="text-2xl md:text-3xl font-bold gradient-text">
                +10 ألف
              </p>
              <p className="text-neutral-500 text-sm">قارئ</p>
            </div>
            <div className="bg-[#161616cc] rounded-3xl border border-[#262626] p-4 hover:scale-105 transition-transform duration-300">
              <div className="flex justify-center items-center">
                <FolderOpen className="w-7 h-7 text-orange-500 mb-2"/>
              </div>
              <p className="text-2xl md:text-3xl font-bold gradient-text">4</p>
              <p className="text-neutral-500 text-sm">تصنيفات</p>
            </div>
            <div className="bg-[#161616cc] rounded-3xl border border-[#262626] p-4 hover:scale-105 transition-transform duration-300">
              <div className="flex justify-center items-center">
                <PenTool className="w-7 h-7 text-orange-500 mb-2 rotate-x-900"/>
              </div>
              <p className="text-2xl md:text-3xl font-bold gradient-text">6</p>
              <p className="text-neutral-500 text-sm">كاتب</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
