// import Navbar from "./Component/Navbar/Navbar";
import { RouterProvider } from "react-router-dom";
import routs from './Component/RoutesConfig';
export default function App() {
  return (
    <>
      <RouterProvider router={routs} />
    </>
  );
}
