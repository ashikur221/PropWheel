import React from "react";
import clsx from "clsx";

// const variants = {
//   solid: {
//     primary: "bg-blue-600 text-white hover:bg-blue-700",
//     secondary: "bg-gray-600 text-white hover:bg-gray-700",
//     danger: "bg-red-600 text-white hover:bg-red-700",
//   },
//   outline: {
//     primary: "border border-blue-600 text-blue-600 hover:bg-blue-50",
//     secondary: "border border-gray-600 text-gray-600 hover:bg-gray-50",
//     danger: "border border-red-600 text-red-600 hover:bg-red-50",
//   },
// };

const sizes = {
  sm: "px-3 py-1 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-5 py-3 text-lg",
};

const Button = ({
  children,
//   variant = "solid",
//   color = "primary",
  size = "md",
  className = "",
  disabled = false,
  onClick,
  type = "button",
  ...props
}) => {
  const baseStyles =
    "rounded-lg font-semibold cursor-pointer transition duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        baseStyles,
        // variants[variant][color],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
