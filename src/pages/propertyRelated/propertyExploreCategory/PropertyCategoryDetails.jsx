import BuyCards from '@/components/buyComponents/BuyCards';
import { CommonPageWrapper } from '@/components/common/CommonPageWrapper';
import PropertyBuyCards from '@/components/PropertyComponents/propertyCategoryDetails/PropertyBuyCards';
import PropertyCategoryDetailsBanner from '@/components/PropertyComponents/propertyCategoryDetails/PropertyCategoryDetailsBanner';
import { ImageProvider2 } from '@/imageProvider/ImageProvider2';
import React from 'react';
import { ScrollRestoration } from 'react-router-dom';

const categoryData = {
    "success": true,
    "message": "Vehicles fetched successfully",
    "code": 200,
    "data": {
        "vehicles": [
            {
                "_id": "6857933b40b8cf42db7dd27b",
                "categoryId": "685104ea34b1a113918e73cf",
                "title": "2017 FTE 16 Pallet, Tri Zone, Tail gate",
                "make": "honda",
                "brand": "ffa",
                "subCategory": "flatbed trailer",
                "model": "corolla",
                "variant": "new variant",
                "year": 2000,
                "price": 10500,
                "kilometers": 50000,
                "transmission": "Automatic",
                "bodyType": "Ledan",
                "fuelType": "Petrol",
                "engineSize": "2.0L",
                "color": "White",
                "driveType": "FWD",
                "description": "Excellent condition, one owner, full service history.",
                "vin": "JTDBU4EE9A9123456",
                "registrationNumber": "AB123CDE",
                "regoExpiry": "2026-01-31T00:00:00.000Z",
                "imageUrls": [
                    ImageProvider2.category1,
                    "https://res.cloudinary.com/dnkhrbepm/image/upload/v1750569785/ad-images/xb001gaw03scdbvmjdzn.png",
                    "https://res.cloudinary.com/dnkhrbepm/image/upload/v1750569785/ad-images/e9dqp8mwsik9xoqpdmmb.png"
                ],
                "videoUrl": "https://res.cloudinary.com/dnkhrbepm/image/upload/v1750569786/ad-videos/wsmjjskkbqy1mtkom509.png",
                "locationState": "New South Wales",
                "locationSuburb": "Parramatta",
                "locationPostcode": "2150",
                "dealerName": "Best Auto Sales1111",
                "dealerEmail": "dealer11@example.com",
                "dealerPhone": "04123456789",
                "stockType": "New",
                "weight": "heavy",
                "height": "average",
                "view": 358,
                "isActive": true,
                "createdAt": "2025-06-22T05:23:07.561Z",
                "updatedAt": "2025-06-28T10:30:50.256Z",
                "category": {
                    "name": "Track2",
                    "image": "https://res.cloudinary.com/dnkhrbepm/image/upload/v1750569317/category/yuspnfwnckpjhweivzvq.png"
                }
            },
            {
                "_id": "6850ff10eb6a87e6632b703b",
                "categoryId": "685104ea34b1a113918e73cf",
                "title": "2017 FTE 16 Pallet, Tri Zone, Tail gate",
                "make": "toyota",
                "brand": "corolla",
                "subCategory": "sedan",
                "model": "altis",
                "variant": "1.8L CVT",
                "year": 2018,
                "price": 15000,
                "kilometers": 45000,
                "transmission": "Automatic",
                "bodyType": "Sedan",
                "fuelType": "Petrol",
                "engineSize": "1.8L",
                "color": "White",
                "driveType": "FWD",
                "description": "A well-maintained Toyota Corolla Altis with excellent mileage and clean history.",
                "vin": "JTDBR32E720100111",
                "registrationNumber": "ABC-123",
                "regoExpiry": "2025-01-15",
                "imageUrls": [
                    ImageProvider2.category2,
                    "https://example.com/images/toyota-corolla-2.jpg"
                ],
                "videoUrl": null,
                "locationState": "NSW",
                "locationSuburb": "Parramatta",
                "locationPostcode": "2150",
                "dealerName": "City Motors",
                "dealerEmail": "info@citymotors.com",
                "dealerPhone": "+61280000001",
                "stockType": "Used",
                "weight": "light",
                "height": "average",
                "view": 68,
                "isActive": true,
                "updatedAt": "2025-06-28T02:42:22.278Z",
                "category": {
                    "name": "Track2",
                    "image": "https://res.cloudinary.com/dnkhrbepm/image/upload/v1750569317/category/yuspnfwnckpjhweivzvq.png"
                }
            },
            {
                "_id": "6850ff10eb6a87e6632b703d",
                "categoryId": "685104ea34b1a113918e73cf",
                "title": "2017 FTE 16 Pallet, Tri Zone, Tail gate",
                "make": "honda",
                "brand": "jazz",
                "subCategory": "hatchback",
                "model": "vti",
                "variant": null,
                "year": 2015,
                "price": 8500,
                "kilometers": 88000,
                "transmission": "Manual",
                "bodyType": "Hatchback",
                "fuelType": "Petrol",
                "engineSize": "1.5L",
                "color": "Silver",
                "driveType": "FWD",
                "description": "Reliable and economical city car, ideal for first-time buyers.",
                "vin": null,
                "registrationNumber": "JAZ-2015",
                "regoExpiry": "2024-11-10",
                "imageUrls": [
                    ImageProvider2.category3
                ],
                "videoUrl": null,
                "locationState": "QLD",
                "locationSuburb": "South Brisbane",
                "locationPostcode": "4101",
                "dealerName": "Affordable Cars",
                "dealerEmail": "support@affordablecars.com",
                "dealerPhone": "+61730000003",
                "stockType": "Used",
                "weight": "light",
                "height": "short",
                "view": 109,
                "isActive": true,
                "updatedAt": "2025-06-28T09:32:57.477Z",
                "category": {
                    "name": "Track2",
                    "image": "https://res.cloudinary.com/dnkhrbepm/image/upload/v1750569317/category/yuspnfwnckpjhweivzvq.png"
                }
            }
        ],
        "pagination": {
            "currentPage": 1,
            "totalPages": 2,
            "totalItems": 5,
            "itemsPerPage": 3,
            "hasNextPage": true,
            "hasPrevPage": false,
            "nextPage": 2,
            "prevPage": null,
            "startIndex": 1,
            "endIndex": 3,
            "page": 1,
            "limit": 3
        },
        "categoryHero": {
            "_id": "685104ea34b1a113918e73cf",
            "image": "https://res.cloudinary.com/dnkhrbepm/image/upload/v1750569317/category/yuspnfwnckpjhweivzvq.png",
            "title": "Browse the Best Trailers on the Market",
            "subTitle": "From heavy-duty haulers to light utility trailers — find it all here."
        }
    }
}

const PropertyCategoryDetails = () => {
    return (
        <div>
            <ScrollRestoration />
            <PropertyCategoryDetailsBanner />
            <CommonPageWrapper>
                <PropertyBuyCards
                    data={categoryData?.data}
                />
            </CommonPageWrapper>
        </div>
    );
};

export default PropertyCategoryDetails;