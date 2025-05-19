import React from 'react';
import Title from '../common/Title';
import about1 from '@/assets/images/about1.png';
import about2 from '@/assets/images/about2.png';
import about3 from '@/assets/images/about3.png';
import { motion } from 'framer-motion'
import { SlideLeft, SpringFromLeft, Zooming } from '@/animation/animate';

const AboutSection = () => {
    return (
        <div className='flex flex-col md:flex-row justify-between gap-10 md:gap-16 items-center section-padding-x section-padding-y'>
            {/* Image Grid Section */}
            <div className="w-full md:w-1/2 space-y-4 md:space-y-6">
                <div className="flex flex-row gap-4 md:gap-6 justify-between">
                    <div className="flex-1">
                        <motion.img
                            variants={Zooming(0.4)}
                            initial="initial"
                            whileInView={"animate"}
                            viewport={{ once: true }}
                            src={about1} className='rounded w-full h-full object-cover' alt="About illustration 1" />
                    </div>
                    <div className="flex-1">
                        <motion.img
                            variants={Zooming(0.4)}
                            initial="initial"
                            whileInView={"animate"}
                            viewport={{ once: true }}
                            src={about2} className='rounded w-full h-full object-cover' alt="About illustration 2" />
                    </div>
                </div>
                <div className="w-full">
                    <motion.img
                        variants={Zooming(0.4)}
                        initial="initial"
                        whileInView={"animate"}
                        viewport={{ once: true }}
                        src={about3} className='rounded w-full h-full object-cover' alt="About illustration 3" />
                </div>
            </div>

            {/* Text Content Section */}
            <div className="w-full md:w-1/2">
                <Title level={'title48'} className="mb-3 lg:mb-7 text-center md:text-left">
                    About Us
                </Title>
                <motion.div
                    variants={SlideLeft(0.4)}
                    initial="initial"
                    whileInView={"animate"}
                    viewport={{ once: true }}
                    className="text-grayText font-opensans space-y-5 md:space-y-6 text-justify md:text-left">
                    <p className="">
                        Lorem ipsum dolor sit amet consectetur. Leo ipsum ipsum euismod non mattis commodo. Lectus donec vulputate vulputate ut adipiscing in. Ac et nec imperdiet diam. Tortor blandit faucibus magna mi suspendisse potenti amet aliquam euismod. Varius magnis scelerisque habitant facilisi risus. Quis phasellus commodo varius egestas. Dui aliquet interdum mi molestie non ultricies fringilla habitasse gravida. Maecenas volutpat erat congue turpis malesuada ac malesuada. Vitae sit quam nunc nulla sem mattis adipiscing mi. Fringilla faucibus praesent at scelerisque.
                    </p>
                    <p className="">
                        Cras vulputate odio accumsan sit. Lorem ipsum dolor sit amet consectetur. Leo ipsum ipsum euismod non mattis commodo. Lectus donec vulputate vulputate ut adipiscing in. Ac et nec imperdiet diam. Tortor blandit faucibus magna mi suspendisse potenti amet aliquam euismod. Varius magnis scelerisque habitant facilisi risus.
                    </p>
                    <p className="">
                        Quis phasellus commodo varius egestas. Dui aliquet interdum mi molestie non ultricies fringilla habitasse gravida. Maecenas volutpat erat congue turpis malesuada ac malesuada. Vitae sit quam nunc nulla sem mattis adipiscing mi. Fringilla faucibus praesent at scelerisque. Cras vulputate odio accumsan sit.
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default AboutSection;