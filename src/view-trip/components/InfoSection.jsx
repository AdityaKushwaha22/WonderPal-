import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { GetPlaceDetails, PHOTO_REF_URL } from '@/service/GlobalApi';
import { IoShareSocialOutline } from "react-icons/io5";

function InfoSection({ trip }) {
    const [photoUrl, setPhotoUrl] = useState(null);
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        if (trip?.userSelection?.location?.label) {
            GetPlacePhoto();
        }
    }, [trip]);

    const GetPlacePhoto = async () => {
        const data = {
            textQuery: trip.userSelection.location.label,
        };
        try {
            const resp = await GetPlaceDetails(data);
            const name = resp.data.places[0]?.photos?.[3]?.name;
            if (name) {
                const photoUrl = PHOTO_REF_URL.replace('{NAME}', name);
                setPhotoUrl(photoUrl);
                setImageError(false);
            }
        } catch (error) {
            console.error("Error fetching place photo:", error);
        }
    };

    const handleImageError = () => {
        setImageError(true);
    };

    return (
        <div>
            <div className="h-[340px] w-full rounded-xl overflow-hidden">
                {photoUrl && !imageError ? (
                    <img
                        src={photoUrl}
                        className="h-full w-full object-cover"
                        alt="Destination"
                        onError={handleImageError}
                    />
                ) : (
                    <img
                        src="/placeholder.jpg" // Make sure this file exists in your public folder
                        className="h-full w-full object-cover"
                        alt="Placeholder"
                    />
                )}
            </div>

            <div className="flex justify-between items-center my-5">
                <div className="flex flex-col gap-5">
                    <h2 className="font-bold text-2xl">{trip?.userSelection?.location?.label}</h2>
                    <div className="flex gap-5 items-center">
                        <h2 className="p-1 px-3 bg-gray-200 rounded-full text-gray-500">
                            📅 {trip.userSelection?.noOfDays} Day
                        </h2>
                        <h2 className="p-1 px-3 bg-gray-200 rounded-full text-gray-500">
                            💰 {trip.userSelection?.budget} Budget
                        </h2>
                        <h2 className="p-1 px-3 bg-gray-200 rounded-full text-gray-500">
                            🧳 No. of Travellers: {trip.userSelection?.traveller}
                        </h2>
                    </div>
                </div>
                <Button><IoShareSocialOutline /></Button>
            </div>
        </div>
    );
}

export default InfoSection;