import { createBrowserRouter } from "react-router-dom";
import Home from './Home/Home';
import MainLayout from './MainLayout';


const routs = createBrowserRouter([
    {path:'/',element:<MainLayout/>,children:[
        {index:true,element:<Home/>},
        // {path:'/about',element:<About/>},
    ]}
])
export default routs