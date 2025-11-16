import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import "./App.css";
import Home from "./Pages/Home";
import Navbar from "./common/Navbar";
import Footer from "./common/Footer";
import Movies from "./Pages/Movies";
import WebSeries from './Pages/WebSeries';
import Categories from './Pages/Categories';
import Contact from './Pages/Contact';

const Leyout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
};
function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Leyout />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        { path: "/Movies",
          element: <Movies /> },
        {
          path: "/WebSeries",
          element: <WebSeries />,
        },
        {
          path: "/Categories",
          element: <Categories />,
        },
        {
          path: "/Contact",
          element: <Contact />,
        },
      ],
    },
  ]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
