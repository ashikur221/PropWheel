import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { SlideLeft, SlideRight, Zooming } from "@/animation/animate";
import { useContactContantData } from "@/hooks/useContactData";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import { use } from "react";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import toast from "react-hot-toast";
import SkeletonCard from "@/components/contactComponents/SkeletonCard";
import Title from "@/components/common/Title";
import { ImageProvider2 } from "@/imageProvider/ImageProvider2";

const data = {
    "page": "contactPage",
    "key": "contactUsContent",
    "formTitle": "Contact Us ",
    "formSubTitle": "Lorem ipsum leo tellus quam risus eget tempus integer.",
    "helpTitle": "We’re here to help.",
    "helpSubTitle": "We’re here to help.",
    "image1Url": ImageProvider2.about1,
    "image2Url": ImageProvider2.about2,
    "image3Url": ImageProvider2.about1,
    "image4Url": ImageProvider2.about2,
}

const PropertyContactForm = () => {

    const axiosPublic = useAxiosPublic();
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm();

    const onSubmit = async (data) => {
        // console.log("Form Data: ", data);
        const toastId = toast.loading("Sending...");
        try {
            const res = await axiosPublic.post('/contact-message', data);
            if (res) {
                toast.success(res.data.message, { id: toastId });
                reset();
            }
        } catch (error) {
            // console.log(error);
            toast.error(error.response.data.message, { id: toastId });
        }

    }

    if (false) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <SkeletonCard /> <SkeletonCard /> <SkeletonCard />
            </div>
        );
    }

    const {
        formTitle,
        formSubTitle,
        helpTitle,
        image1Url,
        image2Url,
        image3Url,
        image4Url,
    } = data;

    return (
        <div className="flex flex-col gap-5 lg:gap-8 lg:flex-row items-center">
            {/* Left Section - Images & Contact Info */}
            <div className="lg:w-1/2 space-y-4 md:space-y-6">
                {/* Top Image Grid */}
                <div className="grid grid-cols-2 gap-3 md:gap-4">
                    <div className="relative h-40 sm:h-48 md:h-52 lg:h-60">
                        <motion.img
                            variants={Zooming(0.2)}
                            initial="initial"
                            whileInView={"animate"}
                            viewport={{ once: true }}
                            src={image1Url}
                            className="w-full h-full object-cover rounded-xl lg:rounded-2xl"
                            alt="Contact visual 1"
                        />
                    </div>
                    <div className="relative h-40 sm:h-48 md:h-52 lg:h-60">
                        <motion.img
                            variants={Zooming(0.2)}
                            initial="initial"
                            whileInView={"animate"}
                            viewport={{ once: true }}
                            src={image2Url}
                            className="w-full h-full object-cover rounded-xl lg:rounded-2xl"
                            alt="Contact visual 2"
                        />
                    </div>
                </div>

                {/* Contact Info Card */}
                <motion.div
                    variants={SlideRight(0.4)}
                    initial="initial"
                    animate={"animate"}
                    viewport={{ once: true }}
                    className="bg-[#015289] text-white p-4 md:p-6 rounded-xl lg:rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4"
                >
                    <div className="text-center md:text-left space-y-2">
                        <Title level="title24" className="!text-white">
                            {helpTitle}
                        </Title>
                        <p className="text-sm md:text-base">
                            Have questions? Reach out anytime
                        </p>
                    </div>
                    <div className="bg-white p-3 md:p-4 text-black rounded-xl w-full md:w-auto md:min-w-[200px]">
                        <p className="text-sm md:text-base">
                            <span className="font-semibold">Email:</span> info@gmail.com
                        </p>
                    </div>
                </motion.div>

                {/* Bottom Image Grid */}
                <div className="grid grid-cols-2 gap-3 md:gap-4">
                    <div className="relative h-40 sm:h-48 md:h-52 lg:h-60">
                        <motion.img
                            variants={Zooming(0.2)}
                            initial="initial"
                            whileInView={"animate"}
                            viewport={{ once: true }}
                            src={image3Url}
                            className="w-full h-full object-cover rounded-xl lg:rounded-2xl"
                            alt="Contact visual 3"
                        />
                    </div>
                    <div className="relative h-40 sm:h-48 md:h-52 lg:h-60">
                        <motion.img
                            variants={Zooming(0.2)}
                            initial="initial"
                            whileInView={"animate"}
                            viewport={{ once: true }}
                            src={image4Url}
                            className="w-full h-full object-cover rounded-xl lg:rounded-2xl"
                            alt="Contact visual 4"
                        />
                    </div>
                </div>
            </div>

            {/* Right Section - Contact Form */}
            <motion.div
                variants={SlideLeft(0.4)}
                initial="initial"
                whileInView={"animate"}
                viewport={{ once: true }}
                className="lg:w-1/2 border border-Primary rounded-xl lg:rounded-2xl"
            >
                <div className="p-4 md:p-6 lg:p-8">
                    <h2 className="text-xl md:text-2xl font-semibold mb-3 md:mb-4">
                        {formTitle}
                    </h2>
                    <p className="text-sm md:text-base mb-4 md:mb-6 text-gray-600">
                        {formSubTitle}
                    </p>

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-4 md:space-y-5"
                    >
                        {/* Name Field */}
                        <div>
                            <label htmlFor="" className="text-xl">
                                Name
                            </label>
                            <input
                                {...register("name", { required: "Name is required" })}
                                placeholder="Enter Name Here"
                                className="w-full p-3 md:p-3.5 border rounded-lg text-sm md:text-base focus:ring-2 focus:ring-[#015289] focus:border-transparent bg-gray-50"
                            />
                            {errors.name && (
                                <p className="text-red-500 text-xs md:text-sm mt-1">
                                    {errors.name.message}
                                </p>
                            )}
                        </div>

                        {/* Email Field */}
                        <div>
                            <label htmlFor="" className="text-xl">
                                Email
                            </label>

                            <input
                                {...register("email", {
                                    required: "Email is required",
                                    pattern: {
                                        value: /^\S+@\S+$/i,
                                        message: "Invalid email address",
                                    },
                                })}
                                placeholder="Enter Email Here"
                                className="w-full p-3 md:p-3.5 border rounded-lg text-sm md:text-base focus:ring-2 focus:ring-[#015289] focus:border-transparent bg-gray-50"
                            />
                            {errors.email && (
                                <p className="text-red-500 text-xs md:text-sm mt-1">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        {/* Subject Field */}
                        <div>
                            <label htmlFor="" className="text-xl">
                                Subject
                            </label>
                            <input
                                {...register("subject", { required: "Subject is required" })}
                                placeholder="Subject"
                                className="w-full p-3 md:p-3.5 border rounded-lg text-sm md:text-base focus:ring-2 focus:ring-[#015289] focus:border-transparent bg-gray-50"
                            />
                            {errors.subject && (
                                <p className="text-red-500 text-xs md:text-sm mt-1">
                                    {errors.subject.message}
                                </p>
                            )}
                        </div>

                        {/* Message Field */}
                        <div className="">
                            <label htmlFor="" className="text-xl">
                                Message
                            </label>

                            <textarea
                                rows="4"
                                {...register("message", { required: "Message is required" })}
                                placeholder="Write your message here"
                                className=" w-full p-3 md:p-3.5 border rounded-lg text-sm md:text-base focus:ring-2 focus:ring-[#015289] focus:border-transparent bg-gray-50"
                            />
                            {errors.message && (
                                <p className="text-red-500 text-xs md:text-sm mt-1">
                                    {errors.message.message}
                                </p>
                            )}
                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-end">
                            <button
                                type="submit"
                                className=" bg-[#015289] text-white px-6 py-2.5 md:px-8 md:py-3 rounded-lg hover:bg-[#013d64] transition-colors text-sm md:text-base font-medium w-full md:w-auto"
                            >
                                Send Message
                            </button>
                        </div>
                    </form>
                </div>
            </motion.div>
        </div>
    );
};

export default PropertyContactForm;