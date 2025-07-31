import Title from "@/components/common/Title";
import SkeletonBanner from "@/components/contactComponents/SkeletonBanner";
import useFooterData, { useContactInfoData } from "@/hooks/useFooterData";
import { Mail, MapPinCheckInside, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const PropertyFooter = () => {
    const { data: footerData, isLoading, isError, error } = useFooterData();
    const { data: contactData } = useContactInfoData();

    const QuickLinks = [
        {
            name: "Home",
            link: "/property-layout"
        },
        {
            name: "About Us",
            link: "/property-layout/about"
        },
        {
            name: "Contact",
            link: "/property-layout/contact"
        }
    ]

    if (isLoading) {
        return (
            <div>
                <SkeletonBanner />
            </div>
        );
    }

    if (isError) {
        return <div>Error: {error.message}</div>;
    }

    const { socialLinks } = footerData || {};
    const { email, phone, address } = contactData || {};
    return (
        <footer className="section-padding-x py-8">
            <div className="flex flex-col md:flex-row justify-between w-full gap-8 md:gap-0">
                {/* Logo and Description */}
                <div className="md:max-w-[50%] lg:max-w-[40%]">
                    <p>Logo Here</p>
                    <Title className="mt-4 font-normal" level={"title16"}>
                        Lorem ipsum dolor sit amet consectetur. Et fermentum sagittis
                        viverra mi egestas at feugiat. Elementum turpis proin magna eu
                        ullamcorper sem.
                    </Title>
                    <div className="flex space-x-4 mt-6 md:mt-10">
                        {socialLinks?.map((Icon, index) => (
                            <a
                                key={index}
                                href="#"
                                className="p-1 bg-Primary text-white rounded-[6px] cursor-pointer border hover:bg-black transition-colors duration-300"
                                aria-label={`${Icon?.name} social media link`}
                            >
                                <img className="w-8 h-8" src={Icon?.iconUrl} alt="icon" />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Links Grid */}
                <div className="grid grid-cols-1 xs:grid-cols-2 gap-6 md:gap-8 lg:gap-12 mt-6 md:mt-0">
                    {/* Quick Links */}
                    <div>
                        <h2 className="text-base md:text-lg font-semibold border-b pb-2">
                            Quick Links
                        </h2>
                        <ul className="mt-3 md:mt-4 space-y-3 md:space-y-4 text-sm md:text-base text-Dark">
                            {QuickLinks.map(
                                (item, index) => (
                                    <Link to={item?.link}>
                                        <li
                                            key={index}
                                            className="cursor-pointer transition hover:text-Grey my-3 "
                                        >
                                            {item?.name}
                                        </li>
                                    </Link>

                                )
                            )}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h2 className="text-base md:text-lg font-semibold border-b pb-2">
                            Contact
                        </h2>
                        <ul className="mt-3 md:mt-4 space-y-3 md:space-y-4 text-sm md:text-base text-Grey">
                            <li className="flex items-center gap-2 cursor-pointer">
                                <Mail className="text-Primary size-4 md:size-5" />
                                <span>{email}</span>
                            </li>
                            {/* <li className="flex items-center gap-2 cursor-pointer ">
                <Phone className="text-Primary size-4 md:size-5" />
                <span>{phone}</span>
              </li>
              <li className="flex items-center gap-2 cursor-pointer ">
                <MapPinCheckInside className="text-Primary size-4 md:size-5" />
                <span>{address}</span>
              </li> */}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <Title className="mt-8 text-center" level="title16">
                ©{new Date().getFullYear()} Fully Decked Up. All rights reserved
            </Title>
        </footer>
    );
};

export default PropertyFooter;