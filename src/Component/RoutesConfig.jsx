import { createBrowserRouter } from "react-router-dom";
import MainLayout from './MainLayout';
import Home from './../page/Home/Home';
import About from "../page/About/About";
import Blog from "../page/Blog/Blog";


const routs = createBrowserRouter([
    {path:'/',element:<MainLayout/>,children:[
        {index:true,element:<Home/>},
        {path:'/about',element:<About/>},
        {path:'/blog',element:<Blog/>},
    ]}
])
export default routs