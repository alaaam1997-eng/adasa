import { Card } from "flowbite-react";
import { Check } from "lucide-react";
import data from "../../posts.json";
import { FaTwitter, FaLinkedinIn, FaGithub } from "react-icons/fa";
export default function OurTeam() {
  const authors = [
    ...new Map(
      data.posts.map((post) => [post.author.name, post.author]),
    ).values(),
  ];
  return (
    <section className="py-20 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="before-label rounded-full py-2 px-4 text-sm font-medium bg-[#f973161a] border border-[#f973164d] inline-flex items-center gap-2 mb-6 animate-fade-in ">
            <span className="text-sm font-medium text-orange-500">فريقنا</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">تعرف على كتابنا</h2>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto">فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {authors.map((author) => (
            <Card
              key={author.name}
              className="group bg-[#161616] rounded-2xl p-6 text-center border border-[#262626] hover:border-orange-500/30 transition-all duration-300"
            >
              <div className="flex flex-col items-center">
                <div className="relative inline-block mb-4">
                  <img
                    src={author.avatar}
                    className="w-24 h-24 rounded-full object-cover ring-4 ring-[#262626] group-hover:ring-orange-500/30 transition-all"
                    alt={author.name}
                  />

                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-orange-500 rounded-full border-2 border-[#161616] flex items-center justify-center">
                    <Check />
                  </div>
                </div>

                <h5 className="font-bold text-white text-lg">{author.name}</h5>

                <p className="text-orange-500 text-sm font-medium mb-4">
                  {author.role}
                </p>

                <div className="flex justify-center gap-3">
                  <a
                    href="#"
                    className="w-9 h-9 bg-[#262626] rounded-lg flex items-center justify-center text-neutral-500 hover:bg-orange-500 hover:text-white transition-colors"
                  >
                    <FaTwitter />
                  </a>
                  <a
                    href="#"
                    className="w-9 h-9 bg-[#262626] rounded-lg flex items-center justify-center text-neutral-500 hover:bg-orange-500 hover:text-white transition-colors"
                  >
                    <FaGithub />
                  </a>
                  <a
                    href="#"
                    className="w-9 h-9 bg-[#262626] rounded-lg flex items-center justify-center text-neutral-500 hover:bg-orange-500 hover:text-white transition-colors"
                  >
                    <FaLinkedinIn />
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
