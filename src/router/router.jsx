
import Layout from "@/layout/Layout";
import AboutPage from "@/pages/about/AboutPage";
import BuyPage from "@/pages/buy/BuyPage";
import ContactPage from "@/pages/contact/ContactPage";
import CreateAddPage from "@/pages/createAd/CreateAddPage";
import Home from "@/pages/home/Home";
import SellPage from "@/pages/sell/SellPage";
import { createBrowserRouter } from "react-router-dom";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/about",
        element: <AboutPage />
      },
      {
        path: "/contact",
        element: <ContactPage />
      },
      {
        path: "/sell",
        element: <SellPage />
      },
      {
        path: "/create-ads",
        element: <CreateAddPage />
      },
      {
       path: "/buy",
       element: <BuyPage/> 
      }
    ],
  },
]);

export default router;