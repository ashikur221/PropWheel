import React, { useEffect, useState, useRef } from "react";
import { NavLink } from "react-router-dom";
import Button from "@/components/common/Button";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [buyDropdownOpen, setBuyDropdownOpen] = useState(false);
  const timeoutRef = useRef(null);

  // Clear timeout when component unmounts
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleMouseEnter = () => {
    // Clear any pending timeout when re-entering
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setBuyDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    // Set timeout to close after delay
    timeoutRef.current = setTimeout(() => {
      setBuyDropdownOpen(false);
    }, 300); // 300ms delay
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
      ]
    },
    { name: "Sell", link: "/sell" },
    { name: "About Us", link: "/about" },
    { name: "Contact Us", link: "/contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{
        duration: 1,
        delay: 1,
        y: { type: "spring", stiffness: 60 },
        opacity: { duration: 0.2 },
        ease: "easeOut",
      }}
      animate={{ opacity: 1 }}
      className={`section-padding-x hidden md:block py-4 fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${
        scrolled ? "bg-white/80 backdrop-blur-sm shadow-md" : "bg-transparent"
      }`}
    >
      <div
        className={`flex items-center justify-between border-[#8E969C] p-4 rounded-12 ${
          scrolled ? "backdrop-blur-0 " : "backdrop-blur-md border"
        }`}
      >
        <div className={`text-2xl ${scrolled ? "text-black" : "text-white"}`}>
          Logo Here
        </div>
        <div className="flex items-center justify-center gap-8">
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
                  >
                    {item.name}
                    <ChevronDown 
                      size={16} 
                      className={`transition-transform duration-200 ${
                        buyDropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {buyDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className={`absolute left-0 mt-2 w-48 rounded-md shadow-lg py-1 z-50 ${
                        scrolled ? "bg-white" : "bg-gray-800"
                      }`}
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                    >
                      {item.subcategories.map((subItem, subIndex) => (
                        <NavLink
                          key={subIndex}
                          to={`${subItem.link}/${subItem.name}`}
                          className={`block px-4 py-2 text-sm ${
                            scrolled ? "text-gray-700 hover:bg-gray-100" : "text-white hover:bg-gray-700"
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
        <div>
          <Button className="bg-Secondary py-2.5 px-6">Sign Up / Log In</Button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;