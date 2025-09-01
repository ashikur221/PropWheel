import Layout from "@/layout/Layout";
import AboutPage from "@/pages/about/AboutPage";
import BuyPage from "@/pages/buy/BuyPage";
import ContactPage from "@/pages/contact/ContactPage";
import CreateAddPage from "@/pages/createAd/CreateAddPage";
import Home from "@/pages/home/Home";
import SellPage from "@/pages/sell/SellPage";
import { createBrowserRouter, Navigate } from "react-router-dom";
import ProtectedRoutes from "./ProtectedRoutes";
import BuyerLayout from "@/layout/BuyerLayout";
import BuyerDashboard from "@/pages/dashboardSide/buyerDashboard/BuyerDashboard";
import SellerDashboard from "@/pages/dashboardSide/sellerDashboard/SellerDashboard";
import BrowseListing from "@/pages/dashboardSide/buyerDashboard/BrowseListing";
import SavedAds from "@/pages/dashboardSide/buyerDashboard/SavedAds";
import BuyerMessages from "@/pages/dashboardSide/buyerDashboard/BuyerMessages";
import BuyerSettings from "@/pages/dashboardSide/buyerDashboard/BuyerSettings";
import SellerLayout from "@/layout/SellerLayout";
import SellerMyAds from "@/pages/dashboardSide/sellerDashboard/SellerMyAds";
import SellerMessages from "@/pages/dashboardSide/sellerDashboard/SellerMessages";
import ManageAds from "@/pages/manageAds/ManageAds";
import Signup from "@/pages/auth/signup/Signup";
import SignIn from "@/pages/auth/signin/SignIn";
import Price from "@/pages/price/Price";
import BuyDetailsPage from "@/pages/buy/BuyDetailsPage";
import CategoryDetails from "@/pages/categoryDetails/CategoryDetails";
import AdsViewDetails from "@/pages/dashboardSide/buyerDashboard/AdsViewDetails";
import ContactSeller from "@/pages/dashboardSide/buyerDashboard/ContactSeller";
import AddCardDetails from "@/components/sellerDashboard/AddCardDetails";
import EditCardDetails from "@/components/sellerDashboard/EditCardDetails";
import SignupSeller from "@/pages/auth/signup/SignUpSeller";
import OTPpage from "@/pages/auth/OTPpage";
import ForgetPassword from "@/pages/auth/ForgetPassword";
import ForgetOTPpage from "@/pages/auth/ForgetOTPpage";
import ResetPassword from "@/pages/auth/ResetPassword";
import Profile from "@/pages/Profile";
import ChangePassword from "@/pages/auth/ChangePassword";
import PageNotFound from "@/pages/PageNotFound";
import SearchResultPage from "@/pages/searchResultPage/SearchResultPage";
import CreateAds from "@/components/sellerDashboard/CreateAds";
import UpdateAds from "@/components/sellerDashboard/UpdateAds";
import ChatLayout from "@/pages/dashboardSide/chatPages/ChatLayout";
import ChatList from "@/pages/dashboardSide/chatPages/ChatList";
import ChatRoom from "@/pages/dashboardSide/chatPages/ChatRoom";
import PropertyLayout from "@/layout/PropertyLayout";
import PropertyHome from "@/pages/propertyhome/PropertyHome";
import PropertyAbout from "@/pages/propertyabout/PropertyAbout";
import PropertyContact from "@/pages/propertyRelated/propertyContact/PropertyContact";
import PropertySell from "@/pages/propertyRelated/propertySell/PropertySell";
import PropertyExploreCategory from "@/pages/propertyRelated/propertyExploreCategory/PropertyExploreCategory";
import PropertyCategoryDetails from "@/pages/propertyRelated/propertyExploreCategory/PropertyCategoryDetails";
import SellerPropertyAds from "@/pages/dashboardSide/sellerDashboard/SellerPropertyAds";
import PropertyAddDetails from "@/pages/dashboardSide/buyerDashboard/PropertyAddDetails";
import PropertyCreateAds from "@/components/sellerDashboard/PropertyCreateAds";
import PropertyEditAds from "@/components/sellerDashboard/PropertyEditAds";
import PropertyBrowseListing from "@/pages/dashboardSide/buyerDashboard/PropertyBrowseListing";
import BuyerSavedProperty from "@/components/buyerDashboard/BuyerSavedProperty ";
import PropertyExploreCategoryRent from "@/pages/propertyRelated/propertyExploreCategory/PropertyExploreCategoryRent";
import AllPropertyPage from "@/pages/allPropertiesPage/AllPropertyPage";
import BuyPropertiesListingByCategory from "@/pages/propertyRelated/propertyExploreCategory/buyProperties/BuyPropertiesListingByCategory";
import RentPropertiesListingByCategory from "@/pages/propertyRelated/propertyExploreCategory/rentllProperties/RentPropertiesListingByCategory";
import PropertySearchResult from "@/pages/searchResultPage/PropertySearchResult";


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
        element: <AboutPage />,
      },
      {
        path: "/contact",
        element: <ContactPage />,
      },
      {
        path: "/sell",
        element: <SellPage />,
      },
      {
        path: "/create-ads",
        element: <CreateAddPage />,
      },
      // {
      //   path: "/buy",
      //   element: <BuyPage />,
      // },
      {
        path: "/buy-details/:id",
        element: <BuyDetailsPage />,
      },
      {
        path: "/catgory-details/:_id",
        element: <CategoryDetails />,
      },
      {
        path: "/manage-ads",
        element: <ManageAds />,
      },
      {
        path: "/manage-profile",
        element: <Profile />,
      },
      {
        path: "/search-result",
        element: <SearchResultPage />,
      },
    ],
  },

  // Shared Chat Route (accessible to both buyers and sellers)
  {
    path: "/messages",
    element: (
      <ProtectedRoutes allowedRoles={["buyer", "seller", "admin"]}>
        <ChatLayout />
      </ProtectedRoutes>
    ),
    children: [
      {
        path: "/messages", // List of all chats
        element: <ChatList />, // Component showing all conversations
      },
      {
        path: "/messages/:chatId", // Individual chat room
        element: <ChatRoom />,
      },
    ],
  },

  // buyer Dashboard
  {
    path: "/buyer-dashboard",
    element: (
      <ProtectedRoutes allowedRoles={["buyer", "admin"]}>
        <BuyerLayout />
      </ProtectedRoutes>
    ),
    children: [
      {
        path: "/buyer-dashboard",
        element: <BuyerDashboard />,
      },
      {
        path: "browse-listing",
        children: [
          {
            path: "my-vehicle",
            element: <BrowseListing />,
          },
          {
            path: "my-property",
            element: <PropertyBrowseListing />,
          },
        ],
      },
      {
        path: "save-ads",
        children: [
          {
            path: "my-vehicle",
            element: <SavedAds />,
          },
          {
            path: "my-property",
            element: <BuyerSavedProperty />,
          },
        ],
      },
      {
        path: "buyer-messages",
        element: <ChatLayout />,
      },

      {
        path: "contact-seller",
        element: <ContactSeller />,
      },
      {
        path: "buyer-settings",
        element: <BuyerSettings />,
      },
    ],
  },

  // seller Dashboard
  {
    path: "/seller-dashboard",
    element: (
      <ProtectedRoutes allowedRoles={["seller", "admin"]}>
        <SellerLayout />
      </ProtectedRoutes>
    ),
    children: [
      {
        path: "/seller-dashboard",
        element: <SellerDashboard />,
      },
      {
        path: "my-ads/my-vehicle",
        element: <SellerMyAds />,
      },
      {
        path: "my-ads/my-property",
        element: <SellerPropertyAds />,
      },
      {
        path: "card-details",
        element: <AddCardDetails />,
      },
      {
        path: "create-ads",
        element: <CreateAds />,
      },
      {
        path: "property/create-ads",
        element: <PropertyCreateAds />,
      },
      {
        path: "property/edit-ads/:id",
        element: <PropertyEditAds />,
      },
      {
        path: "edit-card-details/:id",
        element: <UpdateAds />, // <EditCardDetails />
      },
      {
        path: "seller-messages",
        element: <ChatLayout />,
      },
      {
        path: "seller-settings",
        element: <BuyerSettings />,
      },
    ],
  },

  // individual pages

  // Details page of property and vehicle ads
  {
    path: "/ads-view-details/:id",
    element: <AdsViewDetails />,
  },
  {
    path: "/ads-property-details/:id",
    element: <PropertyAddDetails />,
  },

  {
    path: "/signup-buyer",
    element: <Signup />,
  },
  {
    path: "/signin",
    element: <SignIn />,
  },
  {
    path: "/signup-seller",
    element: <SignupSeller />,
  },
  {
    path: "/otp-verification",
    element: <OTPpage />,
  },
  {
    path: "/price",
    element: <Price />,
  },
  {
    path: "/forget-password",
    element: <ForgetPassword />,
  },
  {
    path: "/verify-otp",
    element: <ForgetOTPpage />,
  },
  {
    path: "/reset-password",
    element: <ResetPassword />,
  },
  {
    path: "/change-password",
    element: <ChangePassword />,
  },
  {
    path: "*",
    element: <PageNotFound />,
  },


  // property layout
  {
    path: "/property-layout",
    element: <PropertyLayout />,
    children: [
      {
        index: true,
        element: <PropertyHome />,
      },
      {
        path: "all-properties",
        element: <AllPropertyPage />
      },
      {
        path: "buy-property/explore-by-category",
        element: <PropertyExploreCategory />,
      },
      {
        path: "rent-property/explore-by-category",
        element: <PropertyExploreCategoryRent />,
      },
      {
        path: "buy-category-listing/:id",
        element: <BuyPropertiesListingByCategory />
      },
      {
        path: "rent-category-listing/:id",
        element: <RentPropertiesListingByCategory />
      },
      {
        path: "property-sell",
        element: <PropertySell />,
      },
      {
        path: "about",
        element: <PropertyAbout />,
      },
      {
        path: "contact",
        element: <PropertyContact />,
      },
      {
        path: "property-search-result",
        element: <PropertySearchResult />,
      }

    ],
  },
]);

export default router;
