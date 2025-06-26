import React, { useState } from "react";
import image from "@/assets/images/sellerimage.png";
import {
  Link,
  ScrollRestoration,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { Helmet } from "react-helmet-async";
import google from "@/assets/logo/google.png";
import facebook from "@/assets/logo/facebook.png";
import gmail from "@/assets/logo/gmail.png";
import { Eye, EyeOff } from "lucide-react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { SlideLeft, SlideRight } from "@/animation/animate";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import toast from "react-hot-toast";
import { setItem } from "@/lib/LocalStorage";
import { useAuth } from "@/hooks/useAuth";
import useSignInSignUpData from "@/hooks/useSignInSignUpData";

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);
  const location = useLocation();
  const currentPath = location.pathname;
  const axiosPublic = useAxiosPublic();
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const { login, setUser, userId, setUserId } = useAuth();

  const onSubmit = async (data) => {
    const toastId = toast.loading("Signing in...");

    try {
      const res = await axiosPublic.post("/auth/login", data);
      // setItem('token', res.data.token);
      setUserId(res?.data?.data?._id);
      login(res?.data);
      console.log(res?.data);
      setUser(res?.data);

      toast.success(res.data.message, { id: toastId });
      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message, { id: toastId });
    }
  };
  // signin data
  const {
    data: signinSignupData,
    isLoading,
    isError,
    error,
  } = useSignInSignUpData();

  if (isLoading) {
    return <div>Loading data...</div>;
  }

  if (isError) {
    return <div>Error: {error.message}</div>;
  }
  const { title, des, signInText, signUpText } = signinSignupData;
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
        <title>Fusion Tech || Sign In</title>
      </Helmet>

      <div className="text-center text-[#FFF]">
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
          {title}
        </motion.p>
        <p className="text-[18px] font-extralight my-4">{des}</p>

        <div className="flex justify-center items-center my-4 gap-4">
          <Link to="/signin">
            <p
              className={`cursor-pointer transition-all text-lg ${
                currentPath === "/signin"
                  ? " font-semibold  text-white"
                  : "text-[#FFF] font-extralight"
              }`}
            >
              SignIn
            </p>
          </Link>

          <Link to="/signup-buyer">
            <p
              className={`cursor-pointer transition-all text-lg ${
                currentPath === "/signup-buyer"
                  ? " font-semibold  text-white"
                  : "text-[#FFF] font-extralight"
              }`}
            >
              SignUp
            </p>
          </Link>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full max-w-lg mx-auto text-left space-y-5 mt-6"
        >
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

          <button
            type="submit"
            className="w-full bg-Primary text-[#FFF] font-medium py-3 rounded-lg hover:bg-opacity-90 my-2 hover:scale-95 transform transition-all duration-300 ease-in-out"
          >
            {signInText}
          </button>

          <div className="text-center mt-2">
            <p className="text-sm font-light">
              Already have an account?{" "}
              <Link to={"/signup-buyer"}>
                <span className="underline font-medium cursor-pointer">
                  Sign up here
                </span>
              </Link>
            </p>

            <p className="text-sm font-light">
              <Link to={"/forget-password"}>
                <span className="underline font-medium cursor-pointer">
                  Forget Password? Click Here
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

export default SignIn;
