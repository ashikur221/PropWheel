import React, { useState } from "react";

// react icons
import { RxCross1 } from "react-icons/rx";
import { FaUser } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";
import { useForm } from "react-hook-form";

const SellerContactPopup = () => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const { register, handleSubmit } = useForm();
    return (
        <>
            <button
                onClick={() => setIsDialogOpen(true)}
                className="py-[5px] px-3 rounded-lg border whitespace-nowrap border-Primary text-Primary font-medium cursor-pointer inline-block text-center">
                Contact Seller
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

                        <form className="flex flex-col gap-4" action="" onSubmit={handleSubmit((e) => console.log(e))}>
                            <div className="">
                                <input type="text" placeholder="Your Name" className="w-full p-3 border border-[#F0F0F0] bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
                            </div>
                            <div className="">
                                <input type="email" placeholder="Your email" className="w-full p-3 border border-[#F0F0F0] bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
                            </div>
                            <div className="flex gap-5">
                                <div className="w-full">
                                    <input type="text" placeholder="Your Name" className="w-full p-3 border border-[#F0F0F0] bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
                                </div>
                                <div className="w-full">
                                    <input type="text" placeholder="Your Name" className="w-full p-3 border border-[#F0F0F0] bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
                                </div>
                            </div>
                            <textarea name="" id="" className="w-full p-3 border border-[#F0F0F0] bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary h-32" ></textarea>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default SellerContactPopup;