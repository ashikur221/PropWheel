import { Zooming } from "@/animation/animate";
import { useWhyChooseUsData } from "@/hooks/useAboutUsData";
import { motion } from "framer-motion";
import SkeletonCard from "../contactComponents/SkeletonCard";
import DOMPurify from 'dompurify';
import { ImageProvider2 } from "@/imageProvider/ImageProvider2";

const data = {
    "page": "aboutPage",
    "key": "whyChoose",
    "sectionTitle": "Why choose Us",
    "backgroundContent": ImageProvider2.chooseUs,
    "keyPoints": [
        {
            "title": "Thousands of Active Listings",
            "des": `<p>
            Browse through an ever-growing list of trailers and find the one that fits your needs.
            </p>`,
            "_id": "685a8bd0adf0582504574757"
        },
        {
            "title": "Secure & Trusted Platform",
            "des": `
            <p>
           We prioritize user safety with secure payment systems and anti-fraud measures.
            </p>`,
            "_id": "685a8cd7adf05825045747de"
        },
        {
            "title": "Customer Support",
            "des": `
            <p>
            Our customer support team is available 24/7 to assist you with any questions or concerns.
            </p>`,
            "_id": "685a8cd7adf05825045747de"
        }
    ],
}

if (false) {
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SkeletonCard /> <SkeletonCard /> <SkeletonCard />
    </div>;
}


const PropertyChooseUs = () => {

    const { sectionTitle, keyPoints, backgroundContent } = data || [];


    return (
        <div className="mx-4 md:mx-8">
            <div className=" relative w-full h-[500px] md:h-[600px] rounded-2xl overflow-hidden">
                {/* Background Image */}
                <img
                    src={backgroundContent}
                    alt="Truck Banner"
                    className="w-full h-full object-cover"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40" />

                {/* Content Box */}
                <motion.div
                    variants={Zooming(0.4)}
                    initial="initial"
                    whileInView={"animate"}
                    viewport={{ once: true }}
                    className="absolute top-1/2 mx-3 md:right-12 lg:right-24 transform -translate-y-1/2 bg-white p-6 md:p-8 rounded-xl max-w-sm md:max-w-md shadow-lg"
                >
                    <h2 className="text-2xl md:text-3xl font-bold text-black mb-4">
                        {sectionTitle}
                    </h2>

                    <div className="text-left text-gray-700 text-sm md:text-base space-y-4">
                        {keyPoints?.map(({ title, des, _id }) => (
                            <div key={_id}>
                                <p className="font-semibold">{title}</p>

                                <p dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(des) }} />
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default PropertyChooseUs;