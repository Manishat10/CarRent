// components/Selection/ModalPopUp.tsx
import React, { useState, useEffect } from "react";
// import CarRental, { CarInfo, BookingDates } from './CarRental';
import "./CarRentalModal.css";

import carsData from "../../assets/JSON/cars.json";
import CarRental, { BookingDates, CarInfo } from "../CarRental";

interface CarRentalModalProps {
  isOpen: boolean;
  onClose: () => void;
  carInfo: CarInfo;
  images: string[];
  bookingDates: BookingDates;
  carId?: string;
}

const CarRentalModal: React.FC<CarRentalModalProps> = ({
    isOpen,
    onClose,
    carInfo: initialCarInfo,
    images: initialImages,
    bookingDates: initialBookingDates,
    carId
}) => {
    const [carInfo, setCarInfo] = useState<CarInfo>(initialCarInfo);
    const [images, setImages] = useState<string[]>(initialImages);
    const [bookingDates, setBookingDates] = useState<BookingDates>(initialBookingDates);

    useEffect(() => {
    // If carId is provided, try to find the car in the JSON data
        if (carId) {
            try {
                const carData = carsData.find(car => car.carId === carId);

                if (carData) {
                    // Transform the JSON data to match our CarInfo interface
                    const updatedCarInfo: CarInfo = {
                        name: carData.model,
                        location: carData.location,
                        rating: parseFloat(carData.carRating),
                        available: carData.status === "AVAILABLE",
                        specifications: {
                            transmission: carData.gearBoxType,
                            engine: carData.engineCapacity,
                            fuel: carData.fuelType,
                            seats: carData.passengerCapacity + " seats",
                            consumption: carData.fuelConsumption,
                            features: carData.additionalFeatures || []
                        },
                        price: parseInt(carData.pricePerDay)
                    };

                    // Update state with the fetched data
                    setCarInfo(updatedCarInfo);
                    setImages(carData.images);

                    // Format dates from the JSON
                    if (carData.availabilityByDates) {
                        const pickupDate = new Date(carData.availabilityByDates.pickupDateTime);
                        const dropOffDate = new Date(carData.availabilityByDates.dropOffDateTime);

                        const formatDate = (date: Date): string => {
                            const options: Intl.DateTimeFormatOptions = { month: "long", day: "numeric" };
                            return date.toLocaleDateString("en-US", options);
                        };

                        setBookingDates({
                            startDate: formatDate(pickupDate),
                            endDate: formatDate(dropOffDate)
                        });
                    }
                }
            } catch (error) {
                console.error("Error loading car data:", error);
            }
        }
    }, [carId]);

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <button className="close-button" onClick={onClose}>×</button>
                <CarRental
                    carInfo={carInfo}
                    images={images}
                    bookingDates={bookingDates}
                />
            </div>
        </div>
    );
};

export default CarRentalModal;