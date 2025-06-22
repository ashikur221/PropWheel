import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from './useAxiosSecure';

export const useSellerCount = () => {
    const axiosSecure = useAxiosSecure();
    return useQuery({
        queryKey: ["sellerCount"],
        queryFn: async () => {
            const { data } = await axiosSecure.get("/seller/count");
            if (data) {
                return data?.data;
            } else {
                throw new Error(data?.message || "Failed to fetch seller count");
            }
        }
    });
};

export const useSellerVehicles = () => {
    const axiosSecure = useAxiosSecure();
    return useQuery({
        queryKey: ["sellerVehicles"],
        queryFn: async () => {
            const { data } = await axiosSecure.get("/seller/ad-list");
            if (data) {
                return data?.data;
            } else {
                throw new Error(data?.message || "Failed to fetch seller vehicles");
            }
        }
    });
}