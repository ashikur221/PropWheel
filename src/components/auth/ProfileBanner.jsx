import banner from "@/assets/images/contactBanner.png";
import { motion } from "framer-motion";
import Title from "../common/Title";


const ProfileBanner = () => {
    const MotionTitle = motion(Title);
    return (
        <section className="relative w-full section-padding-x h-[350px] md:h-[500px] overflow-hidden">
            {/* Video Background */}

            <img
                src={banner}
                alt="Banner"
                className="absolute top-0 left-0 w-full h-full object-cover"
            />

            {/* Optional Dark Overlay */}
            <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-10" />

            {/* Overlay Content */}
            <div className="relative z-20 flex flex-col justify-center h-full  text-white px-4">
                <div className="max-w-[1315px]  mx-auto text-center w-full">
                    <p className="leading-custom md:mt-6 max-w-[970px] w-full  text-center mx-auto md:text-7xl font-opensans text-white font-semibold "
                    >
                        Welcome to Your Profile
                    </p>

                    <MotionTitle
                        initial={{ x: 100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        // viewport={{ once: true }}
                        transition={{
                            delay: 0.3,
                            x: { type: "spring", stiffness: 60 },
                            opacity: { duration: 0.6 },
                            ease: "easeOut",
                        }}
                        viewport={{ once: true }}
                        className="leading-custom md:mt-6 max-w-[970px] w-full  text-center mx-auto md:text-2xl font-opensans"
                    ></MotionTitle>
                </div>
            </div>
        </section>
    );
};

export default ProfileBanner;
