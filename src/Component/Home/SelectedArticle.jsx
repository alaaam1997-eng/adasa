import data from "../../posts.json";
import ArticleCard from "../Blog/ArticlesCard/ArticlesCard";

export default function SelectedArticle() {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.posts.slice(3, 6).map((post) => (
          <ArticleCard key={post.id} post={post} />
        ))}
      </div>
    </>
  );
}
