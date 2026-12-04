import ArticlesHome from '../../Component/Home/ArticlesHome';
import Discover from '../../Component/Home/Discover';
import SelectedArticle from '../../Component/Home/SelectedArticle';
import Subscribe from '../../Component/Home/Subscribe';
import Hero from './../../Component/Home/Hero';
export default function Home() {
  return (
    <>
    <Hero/>
    <ArticlesHome/>
    <Discover/>
    <SelectedArticle/>
    <Subscribe/>
    </>
  )
}
