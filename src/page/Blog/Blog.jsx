import Articles from "../../Component/Blog/Articles";
import HeroBlog from "../../Component/Blog/HeroBlog";
import { useEffect } from "react";

export default function Blog() {
  useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}, [location]);
  return (
    <>
    <section className="min-h-screen bg-[#0a0a0a]">

      <HeroBlog />
      <Articles />
    </section>
    </>
  );
}
