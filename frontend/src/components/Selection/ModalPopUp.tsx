// components/Selection/ModalPopUp.tsx
import React, { useState, useEffect } from "react";
import "./CarRentalModal.css";
import CarRental, { BookingDates, CarInfo } from "./CarRental";

interface CarRentalModalProps {
  isOpen: boolean;
  onClose: () => void;
  carId: string;
}

const CarRentalModal: React.FC<CarRentalModalProps> = ({
    isOpen,
    onClose,
    carId
}) => {
    const [carInfo, setCarInfo] = useState<CarInfo | null>(null);
    const [images, setImages] = useState<string[]>([]);
    const [bookingDates, setBookingDates] = useState<BookingDates>({
        startDate: new Date(),
        endDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
        pickupTime: "10:00",
        dropoffTime: "16:00"
    });
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (isOpen && carId) {
            console.log(`Modal opened with carId: ${carId}`);
            fetchCarData(carId);
        }
    }, [isOpen, carId]);

    const fetchCarData = async (id: string) => {
        setLoading(true);
        setError(null);

        try {
            console.log(`Attempting to fetch car data for ID: ${id}`);

            // Check if the ID has the "car-" prefix (invalid format)
            if (id.startsWith("car-")) {
                console.error(`Received invalid car ID format: ${id}`);

                // TEMPORARY WORKAROUND: Use a hardcoded valid ID for testing
                const validIds = [
                    "6819ced6601d738b008388ee", // Toyota Corolla
                    "6819ced6601d738b008388ef", // Honda Civic
                    "6819ced6601d738b008388f0"  // Nissan Altima
                ];

                // Extract index from car-X format
                const index = parseInt(id.replace("car-", "")) - 1;
                const validId = validIds[index >= 0 && index < validIds.length ? index : 0];

                console.log(`Using valid ID ${validId} as a workaround`);
                id = validId;
            }

            // Proceed with the API call
            console.log(`Fetching car data for ID: ${id}`);
            const apiUrl = `https://bnrjm4j5x5.execute-api.eu-north-1.amazonaws.com/dev/cars/${id}`;
            console.log(`API URL: ${apiUrl}`);

            const response = await fetch(apiUrl);

            if (!response.ok) {
                const errorText = await response.text();
                console.error(`API error (${response.status}): ${errorText}`);
                throw new Error(`Failed to fetch car data: ${response.status}`);
            }

            const carData = await response.json();
            console.log("Received car data:", carData);

            // Get location name from ID
            let locationName = "Unknown Location";
            if (carData.location) {
                let locationId: string;

                if (typeof carData.location === "string") {
                    locationId = carData.location;
                } else if (carData.location && typeof carData.location === "object" && carData.location !== null && "$oid" in carData.location) {
                    locationId = carData.location.$oid;
                } else {
                    locationId = String(carData.location);
                }

                const locationMapping: {[key: string]: string} = {
                    "6819e5ca72ee8eadbc8c04da": "New York",
                    "6819e5ca72ee8eadbc8c04d9": "Los Angeles"
                };

                locationName = locationMapping[locationId] || "Unknown Location";
            }

            // Extract features or create an empty array
            const features = carData.additionalFeatures || [];

            // Transform the API data to match our CarInfo interface
            const updatedCarInfo: CarInfo = {
                name: carData.model || "Unknown Model",
                location: locationName,
                rating: carData.carRating || 0,
                available: carData.status === "AVAILABLE",
                specifications: {
                    transmission: carData.gearBoxType || "Unknown",
                    engine: carData.engineCapacity || "Unknown",
                    fuel: carData.fuelType || "Unknown",
                    seats: `${carData.passengerCapacity || 0} seats`,
                    consumption: carData.fuelConsumption || "Unknown",
                    features: features
                },
                price: carData.pricePerDay || 0
            };

            console.log("Transformed car info:", updatedCarInfo);
            setCarInfo(updatedCarInfo);
            setImages(carData.images || []);

            setLoading(false);
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : String(error);
            console.error("Error fetching car data:", errorMessage);
            setError(`Failed to load car information: ${errorMessage}`);
            setLoading(false);
        }
    };

    // Handle booking dates change
    const handleBookingDatesChange = (newDates: BookingDates) => {
        setBookingDates(newDates);
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <button className="close-button" onClick={onClose}>×</button>
                {loading ? (
                    <div className="loading-spinner">Loading...</div>
                ) : error ? (
                    <div className="error-message">{error}</div>
                ) : carInfo ? (
                    <CarRental
                        carInfo={carInfo}
                        images={images}
                        bookingDates={bookingDates}
                        onBookingDatesChange={handleBookingDatesChange}
                        carId={carId}
                    />
                ) : (
                    <div className="error-message">No car information available</div>
                )}

            </div>
        </div>
    );
};

export default CarRentalModal;