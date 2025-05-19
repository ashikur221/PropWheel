import { Zooming } from '@/animation/animate';
import truck from '@/assets/images/chooseSection.png';
import { motion } from 'framer-motion'

const ChooseSection = () => {
    return (
        <div className="section-padding-y mx-8">
            <div className=" relative w-full h-[600px] rounded-2xl overflow-hidden">
                {/* Background Image */}
                <img
                    src={truck}
                    alt="Truck Banner"
                    className="w-full h-full object-cover"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40" />

                {/* Content Box */}
                <motion.div
                    variants={Zooming(0.4)}
                    initial="initial"
                    whileInView={"animate"}
                    viewport={{ once: true }}
                    className="absolute top-1/2 mx-3 md:right-12 lg:right-24 transform -translate-y-1/2 bg-white p-6 md:p-8 rounded-xl max-w-sm md:max-w-md shadow-lg">
                    <h2 className="text-2xl md:text-3xl font-bold text-black mb-4">Why Choose Us</h2>

                    <div className="text-left text-gray-700 text-sm md:text-base space-y-4">
                        <div>
                            <p className="font-semibold">Thousands Of Active Listings</p>
                            <p>Browse through an ever-growing list of trailers and find the one that fits your needs.</p>
                        </div>
                        <div>
                            <p className="font-semibold">Secure & Trusted Platform</p>
                            <p>We prioritize user safety with secure payment systems and anti-fraud measures.</p>
                        </div>
                        <div>
                            <p className="font-semibold">24/7 Support</p>
                            <p>Our support team is always available to assist you with any issues.</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ChooseSection;
