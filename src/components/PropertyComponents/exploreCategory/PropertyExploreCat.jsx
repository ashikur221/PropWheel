import React from "react";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { imageProvider } from "@/imageProvider/ImageProvider";
import Title from "@/components/common/Title";
import { ImageProvider2 } from "@/imageProvider/ImageProvider2";
import { usePropertyCategory } from "@/hooks/propertyHooks/PropertyHooks";


const PropertyExploreCat = () => {
    const { data } = usePropertyCategory();
    console.log(data);

    const words = "Explore by categories"?.split(" ");
    const lastWord = words?.pop();
    const rest = words?.join(" ");
    const MotionTitle = motion(Title);
    const { pathname } = useLocation();
    console.log(pathname);

    return (
        <div className="">
            <MotionTitle
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{
                    delay: 0.4,
                    y: { type: "spring", stiffness: 60 },
                    opacity: { duration: 0.2, ease: "easeOut" },
                }}
                viewport={{ once: true }}
                className="text-center mb-12"
                level="title48"
            >
                {rest} <span className="text-Primary">{lastWord}</span>
            </MotionTitle>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {data?.map((item, index) => (
                    <Link
                        to={
                            item._id === "default-property-card"
                                ? "/property-layout"
                                : `/property-layout/${pathname.includes("buy") ? "buy" : "rent"}-category-listing/${item._id}`
                        }
                        state={item._id === "default-property-card" ? null : { data: item }}
                        key={index}
                    >
                        <motion.div
                            initial={{ y: 100, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{
                                delay: 0.3,
                                y: { type: "spring", stiffness: 60 },
                                opacity: { duration: 0.3, ease: "easeOut" },
                            }}
                            viewport={{ once: true }}
                            className="relative max-w-[365px] overflow-hidden hover:border-Secondary duration-300 border-6 rounded-12"
                        >
                            <img
                                src={item?.imageUrl}
                                alt={item?.name}
                                className="w-full h-[250px] 
                                 hover:scale-[1.01] cursor-pointer duration-300"
                            />
                            <div className="absolute left-0 rounded-b-12 bottom-0 w-full h-[76px] bg-custom2">
                                <h3

                                    viewport={{ once: true }}
                                    className="absolute flex items-center justify-center w-full h-full text-white"
                                >
                                    {item?.name}
                                </h3>

                            </div>
                        </motion.div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default PropertyExploreCat;