import ArticlesHome from '../../Component/Home/ArticlesHome';
import Discover from '../../Component/Home/Discover';
import SelectedArticle from '../../Component/Home/SelectedArticle';
import Subscribe from '../../Component/Home/Subscribe';
import Hero from './../../Component/Home/Hero';
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}, [location]);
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
