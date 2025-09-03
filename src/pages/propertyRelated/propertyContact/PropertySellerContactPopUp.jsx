import React, { useState } from "react";

// react icons
import { RxCross1 } from "react-icons/rx";
import { FaUser } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import useAxiosSecure from "@/hooks/useAxiosSecure";

const PropertySellerContactPopUp = ({ propertyData }) => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const { register, handleSubmit, reset } = useForm();
    const axiosPublic = useAxiosPublic();
    const axiosSecure = useAxiosSecure();

    console.log(propertyData)
    

    const onSubmit = async (data) => {
        const payload = { ...data, emailTo: propertyData?.agent_email, propertyId: propertyData?._id };
        console.log(payload);
        const toastId = toast.loading("Sending...");
        try {
            const res = await axiosSecure.post('/buyer-email', payload);
            if (res) {
                toast.success(res.data.message, { id: toastId });
                reset();
                setIsDialogOpen(false)
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message, { id: toastId });
        }

    };
    return (
        <>
            <button
                onClick={() => setIsDialogOpen(true)}
                className="py-[5px] px-3 rounded-lg border whitespace-nowrap border-Primary text-Primary font-medium cursor-pointer inline-block text-center">
                Contact Property Seller
            </button>

            {isDialogOpen && (
                <div className="bg-[#00000027] z-[100] fixed flex items-center justify-center top-0 left-0 w-full h-screen">
                    <div
                        className="absolute top-0 left-0 h-full w-full cursor-pointer backdrop-blur-[2px]"
                        onClick={() => setIsDialogOpen(false)}
                    ></div>
                    <div
                        className="w-[600px] h-auto p-6 dark:bg-slate-800 bg-white rounded relative z-10"
                    >
                        <div className="w-full flex items-end justify-end px-3">
                            <RxCross1
                                className="text-[2rem] dark:text-slate-200 dark:bg-slate-900/40 p-2 bg-[#3d3d3d18] text-[#222222] rounded-full cursor-pointer"
                                onClick={() => setIsDialogOpen(false)}
                            />
                        </div>

                        <form className="flex flex-col gap-4 p-4" action="" onSubmit={handleSubmit(onSubmit)}>
                            <div className="">
                                <input type="text" {...register("fullName")} placeholder="Your Full Name" className="w-full p-3 border border-[#F0F0F0] bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
                            </div>
                            <div className="">
                                <input type="email" {...register("emailFrom", { required: true })} placeholder="Your email" className="w-full p-3 border border-[#F0F0F0] bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
                            </div>
                            <div className="w-full">
                                <input type="text" {...register("subject", { required: true })} placeholder="Subject" className="w-full p-3 border border-[#F0F0F0] bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
                            </div>
                            <div className="flex gap-5">

                                <div className="w-full">
                                    <input type="text" {...register("phone")} placeholder="Phone" className="w-full p-3 border border-[#F0F0F0] bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
                                </div>

                                <div className="w-full">
                                    <input type="text" {...register("postCode")} placeholder="Post Code" className="w-full p-3 border border-[#F0F0F0] bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
                                </div>
                            </div>
                            <textarea placeholder="Message" {...register("message", { required: true })} className="w-full p-3 border border-[#F0F0F0] bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary h-32" ></textarea>

                            <button className="bg-Primary text-white py-3 rounded-lg">Submit</button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default PropertySellerContactPopUp;