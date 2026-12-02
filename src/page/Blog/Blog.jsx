import Articles from "../../Component/Blog/Articles";
import HeroBlog from "../../Component/Blog/HeroBlog";

export default function Blog() {
  return (
    <>
    <section className="min-h-screen bg-[#0a0a0a]">

      <HeroBlog />
      <Articles />
    </section>
    </>
  );
}
