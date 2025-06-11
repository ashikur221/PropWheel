import React, { useState } from "react";
import image from "../../../assets/images/sellerimage.png";
import { Link, ScrollRestoration, useLocation, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import google from "../../../assets/logo/google.png";
import facebook from "../../../assets/logo/facebook.png";
import gmail from "../../../assets/logo/gmail.png";
import { Eye, EyeOff } from "lucide-react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { SlideLeft, SlideRight } from "@/animation/animate";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import toast from "react-hot-toast";
import { setItem } from "@/lib/LocalStorage";

const SignupSeller = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const location = useLocation();
    const currentPath = location.pathname;
    const { register, handleSubmit } = useForm();
    const navigate = useNavigate();
    const axiosPublic = useAxiosPublic();

    const onSubmit = async (data) => {

        const payload = { ...data, isSeller: true, phone: '242323423423' }
        console.log("Form Data:", payload);
        const toastId = toast.loading("Registering...");

        try {
            const res = await axiosPublic.post('/auth/registration', payload);
            toast.success(res.data.message, { id: toastId });
            setItem('email', payload.email);
            navigate('/otp-verification');
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message, { id: toastId });
        }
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
                <title>Fusion Tech || Sign Up</title>
            </Helmet>

            <div className="text-center text-[#FFF]">
                <Link to={"/"}>

                    <motion.h2
                        variants={SlideRight(0.2)}
                        initial="initial"
                        animate="animate"
                        className="text-[32px] lg:text-[48px] mb-7 font-semibold"
                    >
                        Logo Here
                    </motion.h2>
                </Link>
                <motion.p
                    variants={SlideLeft(0.2)}
                    initial="initial"
                    animate="animate"
                    className="font-bold text-[20px] md:text-[32px] mb-6 w-full md:w-[70%] mx-auto"
                >
                    A smarter way to buy and sell - Cars, Boats, Bikes, Trailers, Trucks,
                    Machinery, Property and more.
                </motion.p>
                <p className="text-[18px] font-extralight my-4">
                    Neatly Organised Made To Move. Bro wse by category, discover featured
                    deals, or promote your listings today.
                </p>

                <div className="flex justify-center items-center my-4 gap-4">
                    <Link to="/signin">
                        <p
                            className={`cursor-pointer transition-all text-lg ${currentPath === "/signin"
                                ? " font-semibold  text-white"
                                : "text-[#FFF] font-extralight"
                                }`}
                        >
                            SignIn
                        </p>
                    </Link>

                    <Link to="/signup">
                        <p
                            className={`cursor-pointer transition-all text-lg ${currentPath === "/signup"
                                ? " font-semibold  text-white"
                                : "text-[#FFF] font-extralight"
                                }`}
                        >
                            SignUp
                        </p>
                    </Link>
                </div>

                <p className="text-[24px] font-medium my-4">Create an Account as Seller</p>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="w-full max-w-lg mx-auto text-left space-y-5 mt-6"
                >
                    <div>
                        <label htmlFor="name" className="block mb-1 font-light">
                            Name
                        </label>
                        <input
                            type="text"
                            {...register("fullName", { required: "Name is required" })}
                            className="w-full py-3 px-4 bg-white text-black rounded-lg outline-none placeholder:text-[#5A5C5F]"
                            placeholder="Jane Smith"
                        />
                    </div>

                    <div>
                        <label htmlFor="email" className="block mb-1 font-light">
                            Email
                        </label>
                        <input
                            type="email"
                            {...register("email", { required: "Email is required" })}
                            className="w-full py-3 px-4 bg-white text-black rounded-lg outline-none placeholder:text-[#5A5C5F]"
                            placeholder="janesmith@gmail.com"
                        />
                    </div>

                    <div className="relative">
                        <label htmlFor="password" className="block mb-1 font-light">
                            Password
                        </label>
                        <input
                            type={showPassword ? "text" : "password"}
                            {...register("password", { required: "Password is required" })}
                            className="w-full py-3 px-4 bg-white  rounded-lg outline-none text-[#5A5C5F]"
                            placeholder="Password"
                        />
                        <div
                            onClick={() => setShowPassword((prev) => !prev)}
                            className="absolute top-10 right-4 text-[#5A5C5F] cursor-pointer"
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </div>
                    </div>

                    <div className="relative">
                        <label htmlFor="confirmPassword" className="block mb-1 font-light">
                            Confirm Password
                        </label>
                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            {...register("confirmPassowrd", {
                                required: "Confirm Password is required",
                            })}
                            className="w-full py-3 px-4 bg-white  rounded-lg outline-none text-[#5A5C5F]"
                            placeholder="Confirm Passowrd"
                        />
                        <div
                            className="absolute top-10 right-4 text-[#5A5C5F] cursor-pointer"
                            onClick={() => setShowConfirmPassword((prev) => !prev)}
                        >
                            {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-Primary text-[#FFF] font-medium py-3 rounded-lg hover:bg-opacity-90  my-2 hover:scale-95 transform transition-all duration-300 ease-in-out"
                    >
                        Sign Up
                    </button>

                    <div className="text-center mt-2">
                        <p className="text-sm font-light">
                            Already have an account?{" "}
                            <Link to={"/signin"}>
                                <span className="underline font-medium cursor-pointer">
                                    Sign in here
                                </span>
                            </Link>


                        </p>
                        <p>
                            <Link to={"/signup-buyer"}>
                                <span className="underline font-medium cursor-pointer">
                                    Sign up as Buyer
                                </span>
                            </Link>
                        </p>
                    </div>

                    {/* <div className="w-full max-w-lg mx-auto flex items-center gap-4 mt-4">
                        <hr className="flex-grow border-t border-[#C1C1C1]" />
                        <p className="text-center font-light text-[#FFF] whitespace-nowrap">
                            Or continue with
                        </p>
                        <hr className="flex-grow border-t border-[#C1C1C1]" />
                    </div>

                    <div className="flex justify-center items-center gap-6 my-4">
                        <img src={google} alt="google icon" className="w-8 h-8" />
                        <img src={facebook} alt="facebook icon" className="w-8 h-8" />
                        <img src={gmail} alt="gmail icon" className="w-8 h-8" />
                    </div> */}
                </form>
            </div>
        </div>
    );
};

export default SignupSeller;
