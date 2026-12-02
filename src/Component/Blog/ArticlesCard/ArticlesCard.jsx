import { Card, Button } from "flowbite-react";
import { ArrowRight } from "lucide-react";
export default function ArticleCard({ post }) {
  return (<>
  
    <Card className="[&>div]:p-0! [&>div]max-w-sm mx-6 mt-6 overflow-hidden bg-[#161616] border border-[#262626] rounded-xl shadow-none">

      <img
        src={post.image}
        alt={post.title}
        className="block w-full h-48 object-cover"
      />

      <div className=" text-center">

        <h5 className="mt-3 mb-6 text-2xl font-semibold text-white">
          {post.title}
        </h5>

        <p className="text-gray-400 mb-5">
          {post.excerpt}
        </p>

        <Button color="dark">
          Read more
          <ArrowRight size={16} className="ml-2" />
        </Button>

      </div>
    </Card>
  </>
  );
}