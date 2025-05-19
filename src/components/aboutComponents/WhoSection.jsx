import who from '@/assets/images/who.png';
import Button from '../common/Button';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SlideUp, Zooming } from '@/animation/animate';

const WhoSection = () => {
    const { ref, inView } = useInView({ triggerOnce: true });
    const [startCount, setStartCount] = useState(false);

    useEffect(() => {
        if (inView) setStartCount(true);
    }, [inView]);

    return (
        <div className='section-padding-x py-16'>
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">

                {/* Left Image */}
                <div className="w-full lg:w-[40%]">
                    <motion.img
                        variants={Zooming(0.4)}
                        initial="initial"
                        whileInView={"animate"}
                        viewport={{ once: true }}
                        src={who} alt="Who Section" className='w-full h-full object-cover rounded-2xl' />
                </div>

                {/* Right Content */}
                <div className="w-full lg:w-[40%] space-y-6 ">
                    <motion.div
                        variants={SlideUp(0.4)}
                        initial="initial"
                        whileInView={"animate"}
                        viewport={{ once: true }}
                        className="text-right space-y-6">
                        <h2 className="text-2xl md:text-3xl font-bold text-black">Who we are</h2>
                        <p className="text-grayText font-opensans text-sm md:text-base">
                            Buying or selling a trailer has never been easier. Our platform is built to make the process simple, fast, and hassle-free. Just follow a few easy steps to get started and you're on your way.
                        </p>
                        <Button className='bg-orange-400 text-white rounded !py-4'>Know More About Us</Button>
                    </motion.div>


                    {/* Counters */}
                    <div ref={ref} className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
                        {[
                            { end: 120, label: 'Buyer' },
                            { end: 120, label: 'Seller' },
                            { end: 5, label: 'Years of experience' },
                        ].map(({ end, label }, idx) => (
                            <motion.div
                                variants={Zooming(0.4)}
                                initial="initial"
                                whileInView={"animate"}
                                viewport={{ once: true }}
                                key={idx}
                                className="bg-[#f4f2f2] flex flex-col justify-center items-center py-8 rounded"
                            >
                                {startCount && (
                                    <CountUp
                                        className="text-2xl md:text-3xl font-bold text-black"
                                        start={0}
                                        end={end}
                                        duration={2}
                                        suffix={label === 'Years of experience' ? '+' : '+'}
                                    />
                                )}
                                <p className="text-sm md:text-base font-opensans">{label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WhoSection;
