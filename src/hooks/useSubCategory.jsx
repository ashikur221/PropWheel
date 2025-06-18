import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "./useAxiosPublic";

const useSubCategory = () => {
    const axiosPublic = useAxiosPublic();

    return useQuery({
        queryKey: ["subCategoryData"],
        queryFn: async () => {
            const { data } = await axiosPublic.get("/subCategory");
            if (data.success) {
                return data.data;
            } else {
                throw new Error(data.message || "Failed to fetch category data");
            }
        },
    });
};

export default useSubCategory;
