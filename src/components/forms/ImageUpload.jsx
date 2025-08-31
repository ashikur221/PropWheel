import PropTypes from 'prop-types';

const ImageUpload = ({
    existingImages = [],
    previewImages = [],
    handleFileChange,
    handleRemoveExistingImage,
    handleRemoveNewImage,
    handleImageClick,
    fileInputRef,
}) => (
    <div className="w-full mt-3">
        <label className="block font-medium mb-3">Photos</label>

        {/* Existing Images */}
        {existingImages.length > 0 && (
            <>
                <p className="text-sm text-gray-600 mb-2">Current Photos</p>
                <div className="flex flex-wrap gap-3 mb-4">
                    {existingImages.map((img, index) => (
                        <div className="relative group" key={img.public_id || img.url}>
                            <img
                                src={img.url}
                                alt=""
                                className="w-24 h-24 object-cover rounded"
                            />
                            <button
                                type="button"
                                onClick={() => handleRemoveExistingImage(index)}
                                className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                title="Remove image"
                            >
                                ×
                            </button>
                        </div>
                    ))}
                </div>
            </>
        )}

        {/* New Images */}
        {previewImages.length > 0 && (
            <>
                <p className="text-sm text-gray-600 mb-2">New Photos to Upload</p>
                <div className="flex flex-wrap gap-3 mb-4">
                    {previewImages.map((img, index) => (
                        <div className="relative group" key={index}>
                            <img src={img} alt="" className="w-24 h-24 object-cover rounded" />
                            <button
                                type="button"
                                onClick={() => handleRemoveNewImage(index)}
                                className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                title="Remove image"
                            >
                                ×
                            </button>
                        </div>
                    ))}
                </div>
            </>
        )}

        {/* Upload Area */}
        <div
            onClick={handleImageClick}
            className="flex flex-col justify-center items-center border-2 border-dashed border-gray-300 hover:border-Primary w-full min-h-[200px] bg-white px-4 py-6 rounded-lg cursor-pointer transition-colors"
        >
            <svg
                className="w-12 h-12 text-gray-400 mb-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
            </svg>
            <p className="text-gray-600 text-center">
                Click to {existingImages.length > 0 || previewImages.length > 0 ? 'add more' : 'upload'} photos<br />
                <span className="text-sm text-gray-400">(JPEG, PNG, WEBP. Max 10MB each)</span>
            </p>
            <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                style={{ display: "none" }}
                ref={fileInputRef}
                onChange={handleFileChange}
                multiple
                key={`file-input-${existingImages.length}-${previewImages.length}`}
            />
        </div>
    </div>
);

ImageUpload.propTypes = {
    existingImages: PropTypes.arrayOf(
        PropTypes.shape({
            url: PropTypes.string.isRequired,
            public_id: PropTypes.string,
        })
    ),
    previewImages: PropTypes.arrayOf(PropTypes.string),
    handleFileChange: PropTypes.func.isRequired,
    handleRemoveExistingImage: PropTypes.func.isRequired,
    handleRemoveNewImage: PropTypes.func.isRequired,
    handleImageClick: PropTypes.func.isRequired,
    fileInputRef: PropTypes.object.isRequired,
};

export default ImageUpload;