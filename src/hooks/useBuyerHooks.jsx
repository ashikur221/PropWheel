import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from './useAxiosSecure';

export const useBuyerCount = () => {
    const axiosSecure = useAxiosSecure();
    return useQuery({
        queryKey: ["buyerCount"],
        queryFn: async () => {
            const { data } = await axiosSecure.get("/buyer/count");
            if (data) {
                return data?.data;
            } else {
                throw new Error(data?.message || "Failed to fetch buyer count");
            }
        },
    });
};


export const useSaveAds = () => {
    const axiosSecure = useAxiosSecure();
    return useQuery({
        queryKey: ["saveAds"],
        queryFn: async () => {
            const { data } = await axiosSecure.get("/save");
            if (data) {
                return data?.data;
            } else {
                throw new Error(data?.message || "Failed to fetch save ads");
            }
        },
    });
};

export const useRecommendationAds = () => {
    const axiosSecure = useAxiosSecure();
    return useQuery({
        queryKey: ["recommendationAds"],
        queryFn: async () => {
            const { data } = await axiosSecure.get('/buyer/recommend');
            if (data) {
                return data?.data;
            } else {
                throw new Error(data?.message || "Failed to fetch recommendation ads");
            }
        }
    })
}

