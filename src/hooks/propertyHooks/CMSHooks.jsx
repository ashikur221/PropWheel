import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "../useAxiosPublic";



export const useBuyHeroPropertyData = () => {
    const axiosPublic = useAxiosPublic();

    return useQuery({
        queryKey: ["heroPropertyData"],
        queryFn: async () => {
            const { data } = await axiosPublic.get("/property/buy/hero");
            if (data.success) {
                return data.data;
            } else {
                throw new Error(data.message || "Failed to fetch hero property data");
            }
        },
    });
};


export const useRentHeroPropertyData = () => {
    const axiosPublic = useAxiosPublic();

    return useQuery({
        queryKey: ["RentHeroPropertyData"],
        queryFn: async () => {
            const { data } = await axiosPublic.get("/property/rent/hero");
            if (data.success) {
                return data.data;
            } else {
                throw new Error(data.message || "Failed to fetch hero property data");
            }
        },
    });
};

export const useAboutHeroPropertyData = () => {
    const axiosPublic = useAxiosPublic();

    return useQuery({
        queryKey: ["AboutHeroPropertyData"],
        queryFn: async () => {
            const { data } = await axiosPublic.get("/property/about/hero");
            if (data.success) {
                return data.data;
            } else {
                throw new Error(data.message || "Failed to fetch hero property data");
            }
        },
    });
};


export const usePropertyWhyChooseUs = () => {
    const axiosPublic = useAxiosPublic();

    return useQuery({
        queryKey: ["PropertyWhyChooseUs"],
        queryFn: async () => {
            const { data } = await axiosPublic.get("/property/why-choose");
            if (data.success) {
                return data.data;
            } else {
                throw new Error(data.message || "Failed to fetch hero property data");
            }
        },
    });
};


export const useBuySellSection = () => {
    const axiosPublic = useAxiosPublic();

    return useQuery({
        queryKey: ["BuySellSection"],
        queryFn: async () => {
            const { data } = await axiosPublic.get("/property/buy-sell");
            if (data.success) {
                return data.data;
            } else {
                throw new Error(data.message || "Failed to fetch hero property data");
            }
        },
    });
};


export const useWhoWeAreSection = () => {
    const axiosPublic = useAxiosPublic();

    return useQuery({
        queryKey: ["WhoWeAreSection"],
        queryFn: async () => {
            const { data } = await axiosPublic.get("/property/who-we_are");
            if (data.success) {
                return data.data;
            } else {
                throw new Error(data.message || "Failed to fetch hero property data");
            }
        },
    });
};


export const useAboutUsSection = () => {
    const axiosPublic = useAxiosPublic();

    return useQuery({
        queryKey: ["AboutUsSection"],
        queryFn: async () => {
            const { data } = await axiosPublic.get("/property/about-us");
            if (data.success) {
                return data.data;
            } else {
                throw new Error(data.message || "Failed to fetch hero property data");
            }
        },
    });
};

export const useHomeHero = () => {
    const axiosPublic = useAxiosPublic();

    return useQuery({
        queryKey: ["HomeHero"],
        queryFn: async () => {
            const { data } = await axiosPublic.get("/property/home/hero");
            if (data.success) {
                return data.data;
            } else {
                throw new Error(data.message || "Failed to fetch hero property data");
            }
        },
    });
};