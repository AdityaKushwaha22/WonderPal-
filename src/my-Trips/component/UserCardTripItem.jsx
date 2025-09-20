import React from 'react'
import { GetPlaceDetails, PHOTO_REF_URL } from "@/service/GlobalApi";
import { useState, useEffect } from 'react';

function UserCardTripItem({ trip }) {

  
      const [photoUrl, setPhotoUrl] = useState();
  
      useEffect(() => {
          if (trip) {
              GetPlacePhoto();
          }
      }, [trip]);
  
      const GetPlacePhoto = async () => {
          const data = {
              textQuery: trip?.userSelection?.location?.label,
          };
          try {
              const resp = await GetPlaceDetails(data);
              const name = resp.data.places[0]?.photos?.[1]?.name; // safer access
              if (name) {
                  const photoUrl = PHOTO_REF_URL.replace('{NAME}', name);
                  setPhotoUrl(photoUrl);
              }
          } catch (error) {
              console.error("Error fetching place photo:", error);
          }
      };

    return (
        <div>
            <img src={photoUrl?photoUrl:'/placeholder.jpg'} className="object-cover rounded-xl"/>
                <div>
                  <h2 className='font-bold text-lg'>{trip?.userSelection?.location?.label}</h2>
                  <h2 className='text-sm text-gray-500'>{trip?.userSelection.noOfDays} Days trip with {trip?.userSelection?.budget} Budget</h2>
               
                </div>
        
        </div>
    )
}

export default UserCardTripItem;