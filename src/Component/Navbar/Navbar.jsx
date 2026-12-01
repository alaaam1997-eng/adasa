import { useState } from "react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <a href="\" className="flex items-center gap-3 group">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden group-hover:scale-105 transition-all duration-300">
                <img
                  src="public/favcon.png"
                  className="w-full h-full object-cover"
                  alt="adasa Logo"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold bg-linear-to-r from-white to-neutral-300 bg-clip-text text-transparent">
                  عدسة
                </span>
                <span className="text-xs text-orange-400/80 hidden sm:block tracking-wide">
                  عالم التصوير الفوتوغرافي
                </span>
              </div>
            </a>
            <div className="hidden md:flex items-center">
              <div className="flex items-center bg-[#161616] rounded-full p-1.5 border border-[#262626]">
                <a
                  href="\"
                  className="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 bg-linear-to-r from-orange-500 to-orange-600 text-white"
                  data-discover="true"
                >
                  الرئيسية
                </a>
                <a
                  href="\blog"
                  className="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 text-neutral-400 hover:text-white"
                  data-discover="true"
                >
                  المدونة
                </a>
                <a
                  href="\about"
                  className="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 text-neutral-400 hover:text-white"
                  data-discover="true"
                >
                  من نحن
                </a>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-3">
              <a
                href="\blog"
                className="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 bg-linear-to-r from-orange-500 to-orange-600 text-white"
                data-discover="true"
              >
                ابدأ القراءة
              </a>
            </div>

            <button
            onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="md:hidden p-3 text-neutral-400 hover:text-white hover:bg-[#161616] rounded-xl transition-all duration-300 border border-transparent hover:border-[#262626]"
              aria-controls="navbar-default"
              aria-expanded={isOpen}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 7h14M5 12h14M5 17h14"
                />
              </svg>
            </button>
          </div>
          <div
            className={`${isOpen ? "block" : "hidden"} md:hidden overflow-hidden transition-all duration-300`}
            id="navbar-default"
          >
            <div className="bg-[#161616] backdrop-blur-xl rounded-2xl p-4 border border-[#262626]">
              <div className="flex flex-col space-y-1">
                <a
                  href="\"
                  data-discover="true"
                  aria-current="page"
                  className="px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 bg-orange-500/10 text-orange-500 border border-orange-500/30"
                >
                  الرئيسية
                </a>
                <a
                  href="\blog"
                  data-discover="true"
                  aria-current="page"
                  className="px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 text-neutral-400 hover:bg-[#1a1a1a] hover:text-white"
                >
                  المدونة
                </a>
                <a
                  href="\about"
                  data-discover="true"
                  aria-current="page"
                  className="px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 text-neutral-400 hover:bg-[#1a1a1a] hover:text-white"
                >
                  من نحن
                </a>
                <a
                  href="\blog"
                  data-discover="true"
                  aria-current="page"
                  className="px-5 py-4 rounded-full text-center text-sm font-medium transition-all duration-300 bg-linear-to-r from-orange-500 to-orange-600 text-white"
                >
                  ابدأ القراءة
                </a>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
