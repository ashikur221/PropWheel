
import Layout from "@/layout/Layout";
import AboutPage from "@/pages/about/AboutPage";
import BuyPage from "@/pages/buy/BuyPage";
import ContactPage from "@/pages/contact/ContactPage";
import CreateAddPage from "@/pages/createAd/CreateAddPage";
import Home from "@/pages/home/Home";
import SellPage from "@/pages/sell/SellPage";
import { createBrowserRouter } from "react-router-dom";
import ProtectedRoutes from "./ProtectedRoutes";
import BuyerLayout from "@/layout/BuyerLayout";
import BuyerDashboard from "@/pages/dashboardSide/buyerDashboard/BuyerDashboard";
import SellerDashboard from "@/pages/dashboardSide/sellerDashboard/SellerDashboard";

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
        element: <BuyPage />
      }
    ],
  },


  {
    path: "/buyer-dashboard",
    element: (
      <ProtectedRoutes allowedRoles={["buyer"]}>
        <BuyerLayout />
      </ProtectedRoutes>
    ),
    children:[
      {
        path: '/buyer-dashboard',
        element: <BuyerDashboard/>
      }
    ]
  },

  {
    path: "/seller-dashboard",
    element: (
      <ProtectedRoutes allowedRoles={["seller"]}>
        <BuyerLayout />
      </ProtectedRoutes>
    ),
    children:[
      {
        path: '/seller-dashboard',
        element: <SellerDashboard/>
      }
    ]
  },

]);

export default router;