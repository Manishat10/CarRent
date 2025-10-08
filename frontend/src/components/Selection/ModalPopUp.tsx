// components/Selection/ModalPopUp.tsx
import React, { useState, useEffect } from "react";
import "./CarRentalModal.css";
import CarRental, { BookingDates, CarInfo } from "./CarRental";
import { backedURL } from "../../main";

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
            const apiUrl = `${backedURL}/cars/${id}`;
            const response = await fetch(apiUrl);
            const carData = await response.json();
            const features = carData.additionalFeatures || [];
            const updatedCarInfo: CarInfo = {
                name: carData.model || "Unknown Model",
                location: carData.location,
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
            setCarInfo(updatedCarInfo);
            setImages(carData.images);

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
        <div className="modal-overlay w-screen h-screen fixed top-0 left-0 flex items-center justify-center bg-black bg-opacity-50">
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