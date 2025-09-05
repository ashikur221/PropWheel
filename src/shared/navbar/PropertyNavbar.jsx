/* eslint-disable no-unused-vars */
import React, { useEffect, useState, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import Button from "@/components/common/Button";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FiMenu, FiX } from "react-icons/fi";
import ResponsiveNavbar from "./ResponsiveNavbar";
import { PopOver } from "@/pages/auth/PopOver";
import { getItem } from "@/lib/LocalStorage";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import AvatarPopover from "./AvatarPopover";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import useCategorydata from "@/hooks/useCategorydata";
import { imageProvider } from "@/imageProvider/ImageProvider";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [buyDropdownOpen, setBuyDropdownOpen] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setBuyDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setBuyDropdownOpen(false);
    }, 300);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const { data } = useCategorydata();

  const NavLinks = [
    { name: "Home", link: "/property-layout" },
    {
      name: "Buy",
      link: "/property-layout/buy-property/explore-by-category",
    },
    { name: "Rent", link: "/property-layout/rent-property/explore-by-category" },
    { name: "Sell", link: "/property-layout/property-sell" },
    { name: "List a Rental", link: "/seller-dashboard/property/create-ads" },
    { name: "About Us", link: "/property-layout/about" },
    { name: "Contact Us", link: "/property-layout/contact" },
  ];

  // Function to close mobile menu when a link is clicked
  const handleNavLinkClick = () => {
    setIsMobileMenuOpen(false);
    setBuyDropdownOpen(false);
  };

  const { token } = useAuth();

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{
          duration: 1,
          delay: 0.5,
          y: { type: "spring", stiffness: 60 },
          opacity: { duration: 0.2 },
          ease: "easeOut",
        }}
        className={`section-padding-x py-4 fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${scrolled
          ? "bg-white/80 backdrop-blur-sm shadow-md "
          : "bg-transparent"
          }`}
      >
        <div
          className={`flex items-center justify-between  rounded-12 ${scrolled
            ? "border-transparent p-2"
            : "backdrop-blur-md border border-[#8E969C] p-4"
            }`}
        >
          {/* Logo */}
          <div>
            <Link
              to="/property-layout"
              className={`text-2xl font-bold ${scrolled ? "text-black" : "text-white"
                }`}
              onClick={handleNavLinkClick}
            >
              <img src={imageProvider.Propertylogo} className="w-14" alt="" />
            </Link>
          </div>

          {/* Desktop Navigation Links (hidden on mobile) */}
          <div className="hidden lg:flex items-center justify-center gap-8">
            {NavLinks.map((item, index) => (
              <div
                key={index}
                className="relative"
                onMouseEnter={() => item.subcategories && handleMouseEnter()}
                onMouseLeave={() => item.subcategories && handleMouseLeave()}
              >
                {item.subcategories ? (
                  <>
                    <button
                      className={`relative transition duration-300 font-medium flex items-center gap-2
              ${scrolled ? "text-black" : "text-white"}
              after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px]
              after:bg-current after:w-0 after:transition-all after:duration-300
              hover:after:w-full`}
                      onClick={() => setBuyDropdownOpen(!buyDropdownOpen)}
                    >
                      {item.name}
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-200 ${buyDropdownOpen ? "rotate-180" : ""
                          }`}
                      />
                    </button>

                    {buyDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className={`absolute left-0 mt-2 w-48 rounded-md shadow-lg py-1 z-50
                ${scrolled ? "bg-white" : "bg-gray-800"}`}
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                      >
                        {item.subcategories.map((subItem, subIndex) => (
                          <NavLink
                            key={subIndex}
                            to={`/property-layout/property-category-details/${subItem._id}`}
                            className={`block px-4 py-2 text-sm ${scrolled
                              ? "text-gray-700 hover:bg-gray-100"
                              : "text-white hover:bg-gray-700"
                              }`}
                            onClick={() => setBuyDropdownOpen(false)}
                          >
                            {subItem.name}
                          </NavLink>
                        ))}
                      </motion.div>
                    )}
                  </>
                ) : (
                  <NavLink
                    to={item.link}
                    end={item.link === "/property-layout"} // 👈 this is the key fix
                    className={({ isActive }) =>
                      `relative transition duration-300 font-medium
             ${scrolled ? "text-black" : "text-white"}
             after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px]
             after:bg-current after:w-0 after:transition-all after:duration-300
             hover:after:w-full
             ${isActive ? "after:w-full font-semibold" : ""}`
                    }
                  >
                    {item.name}
                  </NavLink>
                )}
              </div>
            ))}
          </div>

          {/* Sign Up / Log In Button (hidden on mobile) */}
          <div className="hidden lg:block">
            {/* <Button className="bg-Secondary py-2.5 px-6">
                Sign Up / Log In
              </Button> */}
            {token ? <AvatarPopover /> : <PopOver />}
          </div>

          {/* Mobile Menu Button (visible on mobile, hidden on desktop) */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-md ${scrolled ? "bg-white shadow-md text-gray-800" : "text-white"
                }`}
            >
              {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>
      {/* mobile navbar */}
      <ResponsiveNavbar
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        buyDropdownOpen={buyDropdownOpen}
        setBuyDropdownOpen={setBuyDropdownOpen}
        handleNavLinkClick={handleNavLinkClick}
        NavLinks={NavLinks}
      />
    </>
  );
};

export default Navbar;
