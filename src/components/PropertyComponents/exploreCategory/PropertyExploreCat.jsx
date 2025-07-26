import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { imageProvider } from "@/imageProvider/ImageProvider";
import Title from "@/components/common/Title";
import { ImageProvider2 } from "@/imageProvider/ImageProvider2";

const data = {
    "title": "Explore by categories",
    "categories": [
        {
            "_id": "685104ea34b1a113918e73cf",
            "name": "Villa",
            "image": ImageProvider2.category1,
            "title": "Browse the Best Trailers on the Market",
            "subTitle": "From heavy-duty haulers to light utility trailers — find it all here.",
            "createdAt": "2025-06-17T06:02:18.210Z",
            "updatedAt": "2025-06-22T05:15:18.472Z"
        },
        {
            "_id": "685104b534b1a113918e73cc",
            "name": "Hotel",
            "image": ImageProvider2.category2,
            "title": "Discover Your Perfect Car",
            "subTitle": "Sedans, hatchbacks, coupes and more for every lifestyle.",
            "createdAt": "2025-06-17T06:01:25.696Z",
            "updatedAt": "2025-06-17T06:01:25.696Z"
        },

        {
            "_id": "685104ea34b1a113918e73cf",
            "name": "Villa",
            "image": ImageProvider2.category1,
            "title": "Browse the Best Trailers on the Market",
            "subTitle": "From heavy-duty haulers to light utility trailers — find it all here.",
            "createdAt": "2025-06-17T06:02:18.210Z",
            "updatedAt": "2025-06-22T05:15:18.472Z"
        },
        {
            "_id": "685104b534b1a113918e73cc",
            "name": "Hotel",
            "image": ImageProvider2.category2,
            "title": "Discover Your Perfect Car",
            "subTitle": "Sedans, hatchbacks, coupes and more for every lifestyle.",
            "createdAt": "2025-06-17T06:01:25.696Z",
            "updatedAt": "2025-06-17T06:01:25.696Z"
        },

        {
            "_id": "685104ea34b1a113918e73cf",
            "name": "Villa",
            "image": ImageProvider2.category1,
            "title": "Browse the Best Trailers on the Market",
            "subTitle": "From heavy-duty haulers to light utility trailers — find it all here.",
            "createdAt": "2025-06-17T06:02:18.210Z",
            "updatedAt": "2025-06-22T05:15:18.472Z"
        },
        {
            "_id": "685104b534b1a113918e73cc",
            "name": "Hotel",
            "image": ImageProvider2.category2,
            "title": "Discover Your Perfect Car",
            "subTitle": "Sedans, hatchbacks, coupes and more for every lifestyle.",
            "createdAt": "2025-06-17T06:01:25.696Z",
            "updatedAt": "2025-06-17T06:01:25.696Z"
        },
        {
            "_id": "685104ea34b1a113918e73cf",
            "name": "Villa",
            "image": ImageProvider2.category1,
            "title": "Browse the Best Trailers on the Market",
            "subTitle": "From heavy-duty haulers to light utility trailers — find it all here.",
            "createdAt": "2025-06-17T06:02:18.210Z",
            "updatedAt": "2025-06-22T05:15:18.472Z"
        },
        {
            "_id": "685104b534b1a113918e73cc",
            "name": "Hotel",
            "image": ImageProvider2.category2,
            "title": "Discover Your Perfect Car",
            "subTitle": "Sedans, hatchbacks, coupes and more for every lifestyle.",
            "createdAt": "2025-06-17T06:01:25.696Z",
            "updatedAt": "2025-06-17T06:01:25.696Z"
        }
    ]
}

const PropertyExploreCat = () => {

    const { title, categories } = data;
    const words = title?.split(" ");
    const lastWord = words?.pop();
    const rest = words?.join(" ");
    const MotionTitle = motion(Title);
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
                {[
                    ...(categories || []),
                   
                ]?.map((item, index) => (
                    <Link
                        to={
                            item._id === "default-property-card"
                                ? "/property-layout"
                                : `/property-layout/property-category-details/${item._id}`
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
                                src={item.image}
                                alt={item.name}
                                className="w-full h-[250px] 
                                 hover:scale-[1.01] cursor-pointer duration-300"
                            />
                            <div className="absolute left-0 rounded-b-12 bottom-0 w-full h-[76px] bg-custom2">
                                <motion.h3
                                    initial={{ y: 80, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    transition={{
                                        delay: 0.3,
                                        y: { type: "tween", stiffness: 60 },
                                        opacity: { duration: 0.3, ease: "easeOut" },
                                    }}
                                    viewport={{ once: true }}
                                    className="absolute flex items-center justify-center w-full h-full text-white"
                                >
                                    {item.name}
                                </motion.h3>
                            </div>
                        </motion.div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default PropertyExploreCat;