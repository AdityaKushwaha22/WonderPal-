import React, { useEffect, useState } from "react";
import { GetPlaceDetails, PHOTO_REF_URL } from "@/service/GlobalApi";

function PlaceCardItem({ place }) {
    const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.location_name)}`;
    const [photoUrl, setPhotoUrl] = useState();

    useEffect(() => {
        if (place) {
            GetPlacePhoto();
        }
    }, [place]);

    const GetPlacePhoto = async () => {
        const data = {
            textQuery: place.location_name,
        };
        try {
            const resp = await GetPlaceDetails(data);
            const name = resp.data?.places?.[0]?.photos?.[1]?.name;

            if (name) {
                const url = PHOTO_REF_URL.replace('{NAME}', name);
                setPhotoUrl(url);
            } else {
                console.warn("No photo found for", place.location_name);
            }
        } catch (error) {
            console.error("Error fetching place photo:", error);
        }
    };

    return (
        <a href={mapLink} target="_blank" rel="noopener noreferrer">
            <div className="border rounded-xl p-4 mt-2 my-2 flex flex-col gap-2 hover:scale-105 transition-all duration-300">
                <img
                    src={photoUrl || "/placeholder.jpg"}
                    className="w-[100px] h-[100px] rounded-xl object-cover"
                    alt="Place"
                />
                <div>
                    <h2 className="font-bold text-lg">{place.location_name}</h2>
                    <p className="text-sm text-gray-800">{place.place_detail}</p>
                    <h2 className="text-sm">Best time to visit: {place.best_time_to_visit}</h2>
                </div>
            </div>
        </a>
    );
}

export default PlaceCardItem;
