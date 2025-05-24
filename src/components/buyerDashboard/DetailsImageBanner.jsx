import details1 from '@/assets/images/details1.png';
import details2 from '@/assets/images/details2.png';

const DetailsImageBanner = () => {
    const mainImage = details1;

    const subImages = [
        { src: details2, alt: "Semi-truck side view" },
        { src: details2, alt: "Semi-truck rear view" },
        { src: details2, alt: "Semi-truck dark view" },
    ];
    return (
        <div className="flex flex-col md:flex-row gap-4">
            {/* Main Image Section */}
            <div className="w-full md:w-3/4 p-2">
                <img
                    src={mainImage}
                    alt="Semi-truck"
                    className="w-full h-full object-cover rounded-lg shadow-lg"
                />
            </div>

            {/* Sub Images Section */}
            <div className="w-full md:w-1/4 p-2 flex flex-col gap-4">
                {subImages.map((image, index) => (
                    <div key={index} className="flex-1">
                        <img
                            src={image.src}
                            alt={image.alt}
                            className="w-full h-full object-cover rounded-lg shadow-lg"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DetailsImageBanner;