import { SlideLeft } from '@/animation/animate';
import { imageProvider } from '@/imageProvider/ImageProvider';
import { motion } from "framer-motion";


const messages = [
    {
        name: "Jhon",
        message:
            "Lorem ipsum dolor sit amet consectetur. Lorem ipsum dolor sit amet consectetur.",
        time: "03 Min Ago",
        image: imageProvider.man,
    },
    {
        name: "Jhon",
        message:
            "Lorem ipsum dolor sit amet consectetur. Lorem ipsum dolor sit amet consectetur.",
        time: "10 Min Ago",
        image: imageProvider.man,
    },
    {
        name: "Jhon",
        message:
            "Lorem ipsum dolor sit amet consectetur. Lorem ipsum dolor sit amet consectetur.",
        time: "15 Min Ago",
        image: imageProvider.man,
    },
];

const RecentMessage = () => {
    return (
        <motion.div
            variants={SlideLeft(0.2)}
            initial="initial"
            whileInView="animate"
            className="w-full flex-1   bg-[#FFFFFF] p-8 rounded-lg"
        >
            <h3 className="text-[20px] font-medium text-Dark">
                Recent Buyer Messages
            </h3>

            {messages.map((msg, index) => (
                <div
                    key={index}
                    className="flex justify-between gap-3 mt-4 mb-2 border border-[#F0F0F0] p-5 rounded-lg"
                >
                    <img className="w-[54px] h-[54px]" src={msg.image} alt={msg.name} />
                    <div>
                        <h4 className="text-[16px] font-medium text-Dark mb-2">
                            {msg.name}
                        </h4>
                        <p className="my-2 text-[#5A5C5F] text-[15px] font-light">
                            {msg.message}
                        </p>
                        <p className="text-sm font-extralight text-[#5A5C5F]">
                            {msg.time}
                        </p>
                    </div>
                </div>
            ))}
        </motion.div>
    );
};

export default RecentMessage;