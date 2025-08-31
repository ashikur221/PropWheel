
import { useEffect, useState } from 'react';
import { FaArrowCircleLeft, FaArrowCircleRight } from 'react-icons/fa';
import { IoCloseCircleOutline } from "react-icons/io5";
import { Skeleton } from '../ui/skeleton';

const DetailsImageBanner = ({ data, isLoading }) => {

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState('');


    const [selectedImageIndex, setSelectedImageIndex] = useState(0);

    // Placeholder image URL - you can replace this with your preferred placeholder
    const placeholderImage = "https://placehold.co/600x400";

    useEffect(() => {
        if (data?.imageUrls?.length) {
            setSelectedImage(data?.imageUrls[selectedImageIndex]);
        }
    }, [selectedImageIndex, data?.imageUrls]);


    const showNextImage = () => {
        setSelectedImageIndex((prevIndex) =>
            prevIndex + 1 < data?.imageUrls?.length ? prevIndex + 1 : 0
        );
    };

    const showPrevImage = () => {
        setSelectedImageIndex((prevIndex) =>
            prevIndex - 1 >= 0 ? prevIndex - 1 : data?.imageUrls?.length - 1
        );
    };



    // Open modal with selected image
    const openModal = (image) => {
        setSelectedImage(image);
        setIsModalOpen(true);
    };

    // Close modal
    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedImage('');
    };

    return (
        <div className="flex flex-col md:flex-row gap-4 ">
            {/* Main Image Section */}

            <div className="w-full md:w-3/4 p-2">
                {
                    isLoading ?
                        <Skeleton className="w-full h-full rounded-xl" />
                        :
                        <img
                            src={data?.imageUrls?.[0] || placeholderImage}
                            alt="Semi-truck"
                            className="w-full h-full object-cover rounded-lg shadow-lg"
                        />
                }

            </div>



            {/* Sub Images Section */}
            <div className="relative w-full md:w-1/4 p-2 flex flex-col gap-4">
                {data?.imageUrls?.length > 0 ? (
                    data?.imageUrls?.slice(0, 3)?.map((image, index) => (
                        <div key={index} className="flex-1">
                            {
                                isLoading ?
                                    <Skeleton className="w-full h-[30vh] rounded-lg" />
                                    :
                                    <img
                                        src={image}
                                        alt={image.alt}
                                        className="w-full h-full object-cover rounded-lg shadow-lg"
                                    />
                            }

                        </div>
                    ))
                ) : (
                    // Show placeholder images when no images are available
                    Array.from({ length: 3 }).map((_, index) => (
                        <div key={index} className="flex-1">
                            <img
                                src={placeholderImage}
                                alt={`Placeholder ${index + 1}`}
                                className="w-full h-full object-cover rounded-lg shadow-lg opacity-50"
                            />
                        </div>
                    ))
                )}

                {
                    data?.imageUrls?.length > 0 &&
                    <button
                        onClick={() => openModal(data?.imageUrls[0])}
                        className="absolute bottom-6 right-6 bg-white text-black px-4 py-2 rounded-full text-sm shadow"
                    >
                        View all photos
                    </button>
                }
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center p-4">
                    <button
                        onClick={closeModal}
                        className="absolute top-4 right-4 text-white text-2xl z-50"
                    >
                        <IoCloseCircleOutline />
                    </button>
                    {/* Overlay for selected image with navigation */}
                    <div className="relative w-full max-w-5xl h-[80vh] flex items-center justify-center">
                        {/* Close Button */}


                        {/* Left Navigation */}
                        <button
                            onClick={showPrevImage}
                            className="absolute left-4 text-white bg-black bg-opacity-50 hover:bg-opacity-80 p-3 rounded-full z-40"
                        >
                            <FaArrowCircleLeft className='text-white text-2xl' />
                        </button>

                        {/* Selected Image */}
                        <img
                            src={selectedImage}
                            alt="Selected"
                            className="max-h-full max-w-full object-contain rounded-lg shadow-lg"
                        />

                        {/* Right Navigation */}
                        <button
                            onClick={showNextImage}
                            className="absolute right-4  bg-opacity-50 hover:bg-opacity-80 p-3 rounded-full z-40"
                        >
                            <FaArrowCircleRight className='text-white text-2xl' />
                        </button>
                    </div>

                    {/* Thumbnails Grid Below */}
                    <div className="absolute bottom-4 w-full max-w-6xl mx-auto px-4">
                        <div className="bg-white p-2 rounded-lg shadow max-h-[20vh] overflow-y-auto grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2">
                            {data?.imageUrls?.map((image, index) => (
                                <div
                                    key={index}
                                    className={`cursor-pointer border-4 ${selectedImage === image ? 'border-primary rounded-lg' : 'border-transparent'}`}
                                    onClick={() => setSelectedImage(image)}
                                >
                                    <img
                                        src={image}
                                        alt={`Thumb ${index + 1}`}
                                        className="w-full h-full object-cover rounded-md"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default DetailsImageBanner;