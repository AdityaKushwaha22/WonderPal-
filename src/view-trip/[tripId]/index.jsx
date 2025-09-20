import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { toast } from 'sonner';
import { db } from '@/service/firebaseconfig';
import InfoSection from '../components/InfoSection';
import Hotels from '../components/Hotels';
import PlacesToVisit from '../components/PlacesToVisit';
import Footer from '../components/Footer';


function Viewtrip() {
    const { tripId } = useParams();
    const [trip, setTrip] = useState(null);

    useEffect(() => {
        if (tripId) {
            GetTripData();
        }
    }, [tripId]);

    const GetTripData = async () => {
        try {
            const docRef = doc(db, 'AITrips', tripId);
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                console.log("Document:", docSnap.data());
                setTrip(docSnap.data());
            } else {
                console.log("No such Document");
                toast('No trip Found');
            }
        } catch (error) {
            console.error("Error fetching trip:", error);
            toast('Failed to fetch trip');
        }
    };

   return (
  <div className='p-10 md:px-20 lg:px-44 xl:px-60 '>
    {trip ? (
      <InfoSection trip={trip} />

      
    ) : (
      <p className="text-center text-gray-500">Loading trip details or no trip found...</p>
    )}
    <Hotels trip={trip}/>

    <PlacesToVisit trip={trip}/>

    <Footer trip={trip} />
  </div>
);

   
}

export default Viewtrip;
