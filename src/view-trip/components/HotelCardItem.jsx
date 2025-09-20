import React, { useEffect, useState } from 'react';
import { GetPlaceDetails, PHOTO_REF_URL } from '@/service/GlobalApi';

const USD_TO_INR = 83; // Fixed conversion rate from USD to INR

function HotelCardItem({ hotel }) {
    const [photoUrl, setPhotoUrl] = useState();

    useEffect(() => {
        if (hotel) {
            GetPlacePhoto();
        }
    }, [hotel]);

    const GetPlacePhoto = async () => {
        const data = {
            textQuery: hotel?.hotel_name,
        };
        try {
            const resp = await GetPlaceDetails(data);
            const name = resp.data.places[0]?.photos?.[1]?.name;
            if (name) {
                const photoUrl = PHOTO_REF_URL.replace('{NAME}', name);
                setPhotoUrl(photoUrl);
            }
        } catch (error) {
            console.error("Error fetching place photo:", error);
        }
    };

    const getPriceInINR = (usdPrice) => {
        if (!usdPrice) return '₹0';
        const inr = usdPrice * USD_TO_INR;
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(inr);
    };

    return (
        <a
            href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(hotel.hotel_name + ", " + hotel?.hotel_address)}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:scale-105 transition-all duration-300 cursor-pointer p-5 border rounded-lg block"
        >
            <img src={photoUrl || "/placeholder.jpg"} className="rounded-lg h-[180px] w-full object-cover" alt="Hotel" />
            <div className="my-2 flex flex-col gap-2">
                <h2 className="font-medium">{hotel?.hotel_name}</h2>
                <h2 className="text-xs text-gray-500">📍{hotel?.hotel_address}</h2>
                <h2 className="text-sm font-medium">💵 {getPriceInINR(hotel?.price_per_night)} per night</h2>
                <h2 className="text-sm font-medium">★ {hotel?.rating}</h2>
            </div>
        </a>
    );
}

export default HotelCardItem;
