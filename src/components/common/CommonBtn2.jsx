const CommonBtn2 = ({ title, value, className }) => {
  return (
    <button
      className={`relative overflow-hidden group border border-Primary
      ${className} w-full rounded-[10px] bg-white text-[#1A1A1A]
      flex justify-center items-center text-base font-normal p-3
      transition-all duration-300 `}
    >
      {/* Sliding background */}
      <span className="absolute inset-0 bg-Primary translate-x-full group-hover:translate-x-0   transition-transform duration-500 ease-in-out z-0"></span>

      {/* Text layers (stacked on top of each other) */}
      <span className=" flex justify-center items-center text-white group-hover:translate-x-0 translate-x-full transition-transform duration-500 ease-in-out z-10">
        {value}
      </span>

      <span className="absolute inset-0 flex justify-center items-center group-hover:-translate-x-full transition-transform duration-500 ease-in-out z-20 text-[#1A1A1A]">
        {title}
      </span>
    </button>
  );
};

export default CommonBtn2;