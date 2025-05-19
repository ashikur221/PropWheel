import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import Button from "@/components/common/Button";
import { motion } from "framer-motion";
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const NavLinks = [
    { name: "Home", link: "/" },
    { name: "Buy", link: "/buy" },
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
        className={`flex items-center justify-between  border-[#8E969C] p-4 rounded-12 ${
          scrolled ? "backdrop-blur-0 " : "backdrop-blur-md border"
        }`}
      >
        <div className={`text-2xl ${scrolled ? "text-black" : "text-white"}`}>
          Logo Here
        </div>
        <div className="flex items-center justify-center gap-8">
          {NavLinks.map((item, index) => (
            <NavLink
              key={index}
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
