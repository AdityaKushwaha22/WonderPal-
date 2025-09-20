import React from 'react';
import PlaceCardItem from './PlaceCardItem';

function PlacesToVisit({ trip }) {
    const itinerary = trip?.tripData?.itinerary;

    if (!itinerary || typeof itinerary !== 'object') {
        return <p>No itinerary available.</p>;
    }

    const dayEntries = Object.entries(itinerary);

    return (
        <div>
            <h2 className="font-bold text-2xl mt-5">Places to Visit</h2>

            <div>
                {dayEntries.map(([dayKey, dayData], index) => (
                    <div key={index} className="my-4 p-4 border rounded">
                        <h3 className="font-bold text-xl mb-8">
                            {dayKey.replace('_', ' ').toUpperCase()}
                        </h3>

                        {Object.entries(dayData)
                            .filter(([timeOfDay]) => timeOfDay.toUpperCase() !== 'THEME') // 👈 FILTERS OUT "THEME"
                            .map(([timeOfDay, place], idx) => (
                                <div key={idx} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                                    <p className="text-sm text-gray-700 mb-1">
                                        <strong>{timeOfDay.toUpperCase()}</strong> - {place.time}
                                    </p>

                                    <PlaceCardItem place={place} />

                                    {place.place_url && (
                                        <a
                                            href={place.place_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-blue-500 mb-4 p-8 underline text-sm mt-2 inline-block"
                                        >
                                            More Info
                                        </a>
                                    )}
                                </div>
                            ))}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default PlacesToVisit;
