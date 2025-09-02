import { ArrowLeft, ArrowRight } from 'lucide-react';

const Pagination = ({ pagination={}, onPageChange }) => {
    const { currentPage, totalPages, hasNextPage, hasPrevPage } = pagination;
    // console.log(pagination)

    const handlePrevPage = () => {
        if (hasPrevPage) {
            onPageChange(parseInt(currentPage) - 1);
        }
    };

    const handleNextPage = () => {
        console.log(currentPage);
        if (hasNextPage) {
            onPageChange(parseInt(currentPage) + 1);
        }
    };

    return (
        <div className="flex justify-center items-center gap-5 my-6">
            <button
                onClick={handlePrevPage}
                disabled={!hasPrevPage}
                className={`p-3.5 rounded-xl ${hasPrevPage ? 'bg-Primary cursor-pointer' : 'bg-gray-300 cursor-not-allowed'}`}
            >
                <ArrowLeft className={`${hasPrevPage ? 'text-[#FFF]' : 'text-gray-500'}`} />
            </button>

            <span className="text-Primary">
                Page {currentPage} of {totalPages}
            </span>

            <button
                onClick={handleNextPage}
                disabled={!hasNextPage}
                className={`p-3.5 rounded-xl ${hasNextPage ? 'bg-Primary cursor-pointer' : 'bg-gray-300 cursor-not-allowed'}`}

            >
                <ArrowRight className={`${hasNextPage ? 'text-[#FFF]' : 'text-gray-500'}`} />
            </button>
        </div>
    );
};

export default Pagination;