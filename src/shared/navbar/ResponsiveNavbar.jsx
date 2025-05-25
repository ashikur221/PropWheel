import React, { useEffect, useRef } from "react";
import { NavLink, Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import Button from "@/components/common/Button";

const ResponsiveNavbar = ({
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  buyDropdownOpen,
  setBuyDropdownOpen,
  handleNavLinkClick,
  NavLinks,
}) => {
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMobileMenuOpen(false);
        setBuyDropdownOpen(false);
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMobileMenuOpen, setIsMobileMenuOpen, setBuyDropdownOpen]);
  
  return (
    <div
      ref={menuRef}
      className={`fixed top-[90px] left-0 h-auto w-2/3 md:w-2/4 ml-5 bg-white text-Primary shadow-lg z-50 p-6 rounded-lg lg:hidden overflow-y-auto transform transition-transform duration-300 ease-in-out ${
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-[calc(100%+1.5rem)]"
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
  );
};

export default ResponsiveNavbar;
