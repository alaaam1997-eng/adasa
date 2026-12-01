import { BookOpen, Newspaper, PenTool, UserGroup } from "lucide-react";

export default function HeroAbout() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a0a]"></div>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-size-[60px_60px]"></div>
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-20 w-72 h-72 bg-orange-500/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-500/10 rounded-full blur-[120px]"></div>
      </div>
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="text-center max-w-4xl mx-auto py-18">
          <div className="before-label rounded-full py-2 px-4 text-sm font-medium bg-[#f973161a] border border-[#f973164d] inline-flex items-center gap-2 mb-6 animate-fade-in ">
            <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
            <span className="text-sm font-medium text-orange-500">من نحن</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            مهمتنا هي<span className="gradient-text"> الإعلام والإلهام</span>
          </h1>
          <p className="text-xl text-neutral-400 max-w-3xl mx-auto leading-relaxed mb-12">
            مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين
            ونصائح عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة
            المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="bg-[#161616cc] rounded-3xl border border-[#262626] p-6">
              <div className="flex justify-center items-center">
                <UserGroup
                  size={40}
                  className="w-10 h-10 text-orange-500 mb-4"
                />
              </div>
              <p className="text-3xl font-bold gradient-text mb-1">+2 مليون</p>
              <p className="text-neutral-500 text-sm">قارئ شهريًا</p>
            </div>
            <div className="bg-[#161616cc] rounded-3xl border border-[#262626] p-6">
              <div className="flex justify-center items-center">
                <Newspaper
                  size={40}
                  className="w-10 h-10 text-orange-500 mb-4"
                />
              </div>
              <p className="text-3xl font-bold gradient-text mb-1">+500</p>
              <p className="text-neutral-500 text-sm">مقالة منشورة</p>
            </div>

            <div className="bg-[#161616cc] rounded-3xl border border-[#262626] p-6">
              <div className="flex justify-center items-center">
                <PenTool
                  size={40}
                  className="w-10 h-10 text-orange-500 mb-2 rotate-x-900"
                />
              </div>
              <p className="text-3xl font-bold gradient-text mb-1">+50</p>
              <p className="text-neutral-500 text-sm">كاتب خبير</p>
            </div>
            <div className="bg-[#161616cc] rounded-3xl border border-[#262626] p-6">
              <div className="flex justify-center items-center">
                <BookOpen
                  size={40}
                  className="w-10 h-10 text-orange-500 mb-4"
                />
              </div>
              <p className="text-3xl font-bold gradient-text mb-1">+15</p>
              <p className="text-neutral-500 text-sm">تصنيف</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
