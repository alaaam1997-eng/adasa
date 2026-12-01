import { Handshake, RefreshCcw, Target, Zap } from "lucide-react";

export default function OurValues() {
  return (
    <section className="py-20 bg-[#111111] border-y border-[#262626]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3">
            <span className="w-1.5 h-8 bg-linear-to-b from-orange-500 to-yellow-500 rounded-full"></span>
            قيمنا
            <span className="w-1.5 h-8 bg-linear-to-b from-yellow-500 to-orange-500 rounded-full"></span>
          </h1>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
            المبادئ التي توجه كل ما نقوم بإنشائه
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="group p-6 bg-[#161616] rounded-2xl border border-[#262626] hover:border-orange-500/30 transition-all duration-300 text-center relative overflow-hidden">
            <div className="flex justify-center items-center">
              <Target className="w-10 h-10 text-orange-500 mb-4" />
            </div>
            <h2 className="text-lg font-bold text-white mb-2 group-hover:text-orange-500 transition-colors">الجودة أولاً</h2>
            <p className="text-neutral-400 text-sm">محتوى مدروس ومكتوب بخبرة</p>
          </div>
          <div className="group p-6 bg-[#161616] rounded-2xl border border-[#262626] hover:border-orange-500/30 transition-all duration-300 text-center relative overflow-hidden">
            <div className="flex justify-center items-center">
              <Zap className="w-10 h-10 text-orange-500 mb-4" />
            </div>
            <h2 className="text-lg font-bold text-white mb-2 group-hover:text-orange-500 transition-colors">تركيز عملي</h2>
            <p className="text-neutral-400 text-sm">أمثلة واقعية يمكنك تطبيقها اليوم</p>
          </div>
          <div className="group p-6 bg-[#161616] rounded-2xl border border-[#262626] hover:border-orange-500/30 transition-all duration-300 text-center relative overflow-hidden">
            <div className="flex justify-center items-center">
              <Handshake className="w-10 h-10 text-orange-500 mb-4" />
            </div>
            <h2 className="text-lg font-bold text-white mb-2 group-hover:text-orange-500 transition-colors">المجتمع</h2>
            <p className="text-neutral-400 text-sm">تعلم مع آلاف المصورين</p>
          </div>
          <div className="group p-6 bg-[#161616] rounded-2xl border border-[#262626] hover:border-orange-500/30 transition-all duration-300 text-center relative overflow-hidden">
            <div className="flex justify-center items-center">
              <RefreshCcw className="w-10 h-10 text-orange-500 mb-4" />
            </div>
            <h2 className="text-lg font-bold text-white mb-2 group-hover:text-orange-500 transition-colors">دائماً محدث</h2>
            <p className="text-neutral-400 text-sm">أحدث الاتجاهات وأفضل الممارسات</p>
          </div>
        </div>
      </div>
    </section>
  );
}
