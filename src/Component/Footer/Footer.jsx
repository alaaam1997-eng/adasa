import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="relative bg-[#0a0a0a] text-neutral-300 overflow-hidden border-t border-[#262626]">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-4 mb-7">
              <div className="w-11 h-11 bg-linear-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center group-hover:scale-105 transition-all duration-300">
                <span className="text-xl font-bold text-white">ع</span>
              </div>

              <h2 className="text-white font-bold text-xl">عدسة</h2>
            </div>

            <p className="text-neutral-500 leading-relaxed text-sm">
              مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين
              ونصائح عملية لتطوير مهاراتكم.
            </p>

            <div className="flex items-center gap-3 mt-8">
              <a
                href="https://twitter.com/adasah"
                target="_blank"
                aria-label="X"
                className="w-10 h-10 bg-[#161616] border border-[#262626] hover:bg-linear-to-br hover:from-orange-500 hover:to-orange-600 hover:border-transparent rounded-xl flex items-center justify-center text-neutral-500 hover:text-white transition-all duration-300 hover:scale-110"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                  fill="currentColor"
                >
                  <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.38L5.6 22H2.47l7.25-8.3L1.9 2h6.4l4.43 6.76L18.9 2Zm-1.1 18h1.73L7.36 3.88H5.5L17.8 20Z" />
                </svg>
              </a>
              <a
                href="https://github.com/adasah"
                target="_blank"
                aria-label="GitHub"
                className="w-10 h-10 bg-[#161616] border border-[#262626] hover:bg-linear-to-br hover:from-orange-500 hover:to-orange-600 hover:border-transparent rounded-xl flex items-center justify-center text-neutral-500 hover:text-white transition-all duration-300 hover:scale-110"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                  fill="currentColor"
                >
                  <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.51-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.93.1-.72.39-1.21.71-1.49-2.48-.28-5.08-1.24-5.08-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.14a10.7 10.7 0 0 1 5.6 0c2.14-1.44 3.08-1.14 3.08-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.77 1.15 2.99 0 4.29-2.61 5.23-5.1 5.5.4.35.75 1.02.75 2.06v3.06c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com/company/adasah"
                target="_blank"
                aria-label="LinkedIn"
                className="w-10 h-10 bg-[#161616] border border-[#262626] hover:bg-linear-to-br hover:from-orange-500 hover:to-orange-600 hover:border-transparent rounded-xl flex items-center justify-center text-neutral-500 hover:text-white transition-all duration-300 hover:scale-110"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                  fill="currentColor"
                >
                  <path d="M20.45 2H3.55C2.69 2 2 2.69 2 3.55v16.9c0 .86.69 1.55 1.55 1.55h16.9c.86 0 1.55-.69 1.55-1.55V3.55c0-.86-.69-1.55-1.55-1.55ZM8.09 18.34H5.12V9.08h2.97v9.26ZM6.6 7.81a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.12 10.53h-2.96v-4.5c0-1.07-.02-2.44-1.49-2.44-1.49 0-1.72 1.16-1.72 2.36v4.58H9.58V9.08h2.85v1.27h.04c.4-.73 1.37-1.49 2.82-1.49 3.02 0 3.58 1.99 3.58 4.58v4.9Z" />
                </svg>
              </a>
              <a
                href="https://youtube.com/@adasah"
                target="_blank"
                aria-label="YouTube"
                className="w-10 h-10 bg-[#161616] border border-[#262626] hover:bg-linear-to-br hover:from-orange-500 hover:to-orange-600 hover:border-transparent rounded-xl flex items-center justify-center text-neutral-500 hover:text-white transition-all duration-300 hover:scale-110"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                  fill="currentColor"
                >
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
                </svg>
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-linear-to-r from-orange-500 to-yellow-500 rounded-full"></span>
              استكشف
            </h3>

            <ul className="space-y-5 text-neutral-500 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-sm text-neutral-500 hover:text-orange-500 transition-colors duration-300 flex items-center gap-2 group"
                >
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="text-sm text-neutral-500 hover:text-orange-500 transition-colors duration-300 flex items-center gap-2 group"
                >
                  المدونة
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-sm text-neutral-500 hover:text-orange-500 transition-colors duration-300 flex items-center gap-2 group"
                >
                  من نحن
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-linear-to-r from-orange-500 to-yellow-500 rounded-full"></span>
              التصنيفات
            </h3>

            <ul className="space-y-5 text-neutral-500 text-sm">
              <li>
                <Link
                  to="/blog" state={{ category: "إضاءة" }}
                  className="text-sm text-neutral-500 hover:text-orange-500 transition-colors duration-300 flex items-center gap-2 group"
                >
                  إضاءة
                </Link>
              </li>
              <li>
                <Link
                  to="/blog" state={{ category: "بورتريه" }}
                  className="text-sm text-neutral-500 hover:text-orange-500 transition-colors duration-300 flex items-center gap-2 group"
                >
                  بورتريه
                </Link>
              </li>
              <li>
                <Link
                  to="/blog" state={{ category: "مناظر طبيعية" }}
                  className="text-sm text-neutral-500 hover:text-orange-500 transition-colors duration-300 flex items-center gap-2 group"
                >
                  مناظر طبيعية
                </Link>
              </li>
              <li>
                <Link
                  to="/blog" state={{ category: "تقنيات" }}
                  className="text-sm text-neutral-500 hover:text-orange-500 transition-colors duration-300 flex items-center gap-2 group"
                >
                  تقنيات
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-linear-to-r from-orange-500 to-yellow-500 rounded-full"></span>
              ابقى على اطلاع
            </h3>

            <p className="text-neutral-500 text-sm mb-5">
              اشترك للحصول على أحدث المقالات والتحديثات.
            </p>

            <form onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="أدخل بريدك الإلكتروني"
                className="w-full bg-[#161616] border border-[#262626] rounded-2xl px-4 py-4 text-white text-sm outline-none focus:border-orange-500 transition-colors placeholder:text-neutral-600"
              />

              <button
                type="submit"
                className="w-full mt-4 py-4 rounded-full bg-linear-to-r from-orange-500 to-orange-600 text-white font-bold hover:brightness-110 transition-all"
              >
                اشترك
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className="relative border-t border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-neutral-600">
              © 2026 عدسة. صنع بكل
              <span className="text-orange-500 mx-1">♥</span>
              جميع الحقوق محفوظة.
            </div>

            <div className="flex items-center gap-8 text-sm text-neutral-600">
              <a
                to="/blog" state={{ category: "إضاءة" }}
                className="text-sm text-neutral-600 hover:text-orange-500 transition-colors duration-300 flex items-center gap-2 group"
              >
                سياسة الخصوصية
              </a>

              <a
                to="/blog" state={{ category: "إضاءة" }}
                className="text-sm text-neutral-600 hover:text-orange-500 transition-colors duration-300 flex items-center gap-2 group"
              >
                شروط الخدمة
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
