import React, { useState } from "react";
import image from "@/assets/images/sellerimage.png";
import { Link, ScrollRestoration, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { SlideLeft, SlideRight } from "@/animation/animate";
import { Helmet } from "react-helmet-async";
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSeparator,
    InputOTPSlot,
} from "@/components/ui/input-otp";
import { getItem, setItem } from "@/lib/LocalStorage";
import toast from "react-hot-toast";
import useAxiosPublic from "@/hooks/useAxiosPublic";

const ForgetOTPpage = () => {
    const location = useLocation();
    const { register, handleSubmit, setValue, watch } = useForm();
    const otpValue = watch("otp");
    const email = getItem("email");
    const axiosPublic = useAxiosPublic();
    const navigate = useNavigate();

    const onSubmit = async (data) => {
        const payload = { ...data, email };
        // console.log("Submitted OTP:", payload);
        const toastId = toast.loading("Verifying...");
        try {
            const res = await axiosPublic.post('/auth/verify-otp', payload);
            // console.log(res);
            setItem('resetToken', res?.data?.data?.resetToken);
            toast.success(res.data.message, { id: toastId });
            navigate('/reset-password');
        } catch (error) {
            toast.error(error.response.data.message, { id: toastId });
        }
        // You can send this OTP to your server here
    };

    const handleResendOTP = async () => {
        const toastId = toast.loading("Sending OTP...");
        try {
            const res = await axiosPublic.post('/auth/resend-otp', { email });
            toast.success(res.data.message, { id: toastId });
        } catch (error) {
            toast.error(error.response.data.message, { id: toastId });
        }
    };

    const handleOTPChange = (otp) => {
        setValue("otp", otp);
    };

    return (
        <div
            className="min-h-screen flex justify-center items-center px-4 py-8"
            style={{
                backgroundImage: `linear-gradient(0deg, #00000066, #00000066), url(${image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
            }}
        >
            <ScrollRestoration />
            <Helmet>
                <title>Fusion Tech || OTP verification</title>
            </Helmet>

            <div className="text-center text-white">
                <Link to={"/"}>
                    <motion.h2
                        variants={SlideLeft(0.2)}
                        initial="initial"
                        animate="animate"
                        className="text-[32px] lg:text-[48px] mb-7 font-semibold"
                    >
                        Logo Here
                    </motion.h2>
                </Link>
                <motion.p
                    variants={SlideRight(0.2)}
                    initial="initial"
                    animate="animate"
                    className="font-bold text-[20px] md:text-[32px] mb-6 w-full md:w-[70%] mx-auto"
                >
                    OTP Verification
                </motion.p>
                <p className="text-[18px] font-extralight my-4">
                    Neatly Organised Made To Move. Browse by category, discover featured
                    deals, or promote your listings today.
                </p>

                <form onSubmit={handleSubmit(onSubmit)} className="w-fit mx-auto mt-6">
                    {/* Hidden input to store OTP in form */}
                    <input type="hidden" {...register("otp")} value={otpValue || ""} />

                    {/* OTP Input */}
                    <InputOTP maxLength={6} onChange={handleOTPChange} className="scale-125">
                        <InputOTPGroup>
                            <InputOTPSlot index={0} className="w-14 h-14 text-xl" />
                            <InputOTPSlot index={1} className="w-14 h-14 text-xl" />
                            <InputOTPSlot index={2} className="w-14 h-14 text-xl" />
                        </InputOTPGroup>
                        <InputOTPSeparator />
                        <InputOTPGroup>
                            <InputOTPSlot index={3} className="w-14 h-14 text-xl" />
                            <InputOTPSlot index={4} className="w-14 h-14 text-xl" />
                            <InputOTPSlot index={5} className="w-14 h-14 text-xl" />
                        </InputOTPGroup>
                    </InputOTP>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="mt-6 bg-white text-black px-6 py-3 text-lg font-semibold rounded-xl hover:bg-gray-200 transition"
                    >
                        Submit OTP
                    </button>
                </form>
                <p onClick={handleResendOTP} className="font-semibold cursor-pointer lg:text-sm underline my-4 text-center">Resend OTP</p>
            </div>
        </div>
    );
};

export default ForgetOTPpage;
