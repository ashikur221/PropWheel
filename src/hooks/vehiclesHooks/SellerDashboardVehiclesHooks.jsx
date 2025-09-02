import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../useAxiosSecure";

export const useSubCategorydata = () => {
    const axiosSecure = useAxiosSecure();
    return useQuery({
        queryKey: ["subCategoryData"],
        queryFn: async () => {
            const { data } = await axiosSecure.get(`/subCategory`);
            if(data) {
                return data?.data;
            }else{
                throw new Error(data?.message || "Failed to fetch sub category data");
            }
        }
    });
}