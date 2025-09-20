import { db } from "@/service/firebaseconfig";
import { collection, query, where, getDocs } from "firebase/firestore";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import UserCardTripItem from "./component/UserCardTripItem";


function MyTrips() {
  const navigate = useNavigate();
  const [userTrips, setUserTrips] = useState([]);

  useEffect(() => {
    GetUserTrips();
  }, []);

  const GetUserTrips = async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      navigate("/");
      return;
    }

    setUserTrips([]);

    const q = query(collection(db, 'AITrips'), where('userEmail', '==', user?.email));
    const querySnapshot = await getDocs(q);

    querySnapshot.forEach((doc) => {
      const tripData = { id: doc.id, ...doc.data() };
      setUserTrips(prevVal => [...prevVal, tripData]);
    });
  };

  return (
    <div className='sm:px-10 md:px-32 lg:px-56 xl:px-72 px-5 mt-10'>
      <h2 className='font-bold text-3xl'>My Trips</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-10">
        {userTrips.map((trip, index) => (
          <UserCardTripItem key={index} trip={trip} />
        ))}
      </div>
    </div>
  );
}

export default MyTrips;
