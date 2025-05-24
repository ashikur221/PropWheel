import React, { useEffect, useState, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import Button from "@/components/common/Button";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FiMenu, FiX } from "react-icons/fi";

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

  const NavLinks = [
    { name: "Home", link: "/" },
    {
      name: "Buy",
      link: "/buy",
      subcategories: [
        { name: "Cars", link: "/buy-details" },
        { name: "Trucks", link: "/buy-details" },
        { name: "Bikes", link: "/buy-details" },
        { name: "SUVs", link: "/buy-details" },
        { name: "Vans", link: "/buy-details" },
      ],
    },
    { name: "Sell", link: "/sell" },
    { name: "About Us", link: "/about" },
    { name: "Contact Us", link: "/contact" },
  ];

  // Function to close mobile menu when a link is clicked
  const handleNavLinkClick = () => {
    setIsMobileMenuOpen(false);
    setBuyDropdownOpen(false);
  };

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
        className={`section-padding-x py-4 fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${
          scrolled ? "bg-white/80 backdrop-blur-sm shadow-md" : "bg-transparent"
        }`}
      >
        <div
          className={`flex items-center justify-between p-4 rounded-12 ${
            scrolled
              ? "border-transparent"
              : "backdrop-blur-md border border-[#8E969C]"
          }`}
        >
          {/* Logo */}
          <div>
            <Link
              to="/"
              className={`text-2xl font-bold ${
                scrolled ? "text-black" : "text-white"
              }`}
              onClick={handleNavLinkClick}
            >
              Logo Here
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
                        className={`transition-transform duration-200 ${
                          buyDropdownOpen ? "rotate-180" : ""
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
                            to={`${subItem.link}/${subItem.name}`}
                            className={`block px-4 py-2 text-sm ${
                              scrolled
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
            <Link to={"/signin"}>
              <Button className="bg-Secondary py-2.5 px-6">
                Sign Up / Log In
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button (visible on mobile, hidden on desktop) */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-md ${
                scrolled ? "bg-white shadow-md text-gray-800" : "text-white"
              }`}
            >
              {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>
      {/* mobile navbar */}
      <div
        className={`fixed top-[90px] left-0 h-auto w-2/3 md:w-2/4 ml-5 bg-white text-Primary shadow-lg z-50 p-6 rounded-lg  lg:hidden overflow-y-auto transform transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen
            ? "translate-x-0"
            : "-translate-x-[calc(100%+1.5rem)]"
        }`}
      >
        <div className="flex flex-col gap-4">
          {NavLinks.map((item, index) => (
            <div key={index}>
              {item.subcategories ? (
                <div className="relative">
                  <button
                    onClick={() => setBuyDropdownOpen(!buyDropdownOpen)}
                    className="flex items-center justify-between w-full py-2 text-lg text-gray-800"
                  >
                    {item.name}
                    <ChevronDown
                      size={20}
                      className={`transition-transform duration-200 ${
                        buyDropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {buyDropdownOpen && (
                    <div className="ml-4 border-l border-gray-300 pl-4">
                      {item.subcategories.map((subItem, subIndex) => (
                        <NavLink
                          key={subIndex}
                         to={`${subItem.link}/${subItem.name}`}
                          className="block py-2 text-base text-gray-600 hover:text-gray-900"
                          onClick={handleNavLinkClick}
                        >
                          {subItem.name}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  to={item.link}
                  className="block py-2 text-lg text-gray-800 hover:text-Primary"
                  onClick={handleNavLinkClick}
                >
                  {item.name}
                </NavLink>
              )}
            </div>
          ))}
          <div className="mt-4">
            <Link to={"/signin"} onClick={handleNavLinkClick}>
              <Button className="w-full bg-Secondary py-2.5 px-6">
                Sign Up / Log In
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
