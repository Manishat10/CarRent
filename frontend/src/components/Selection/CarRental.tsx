// components/Selection/CarRental.tsx
import React, { useEffect, useState } from "react";
import "./CarRental.css";
import { TbManualGearbox } from "react-icons/tb";
import { LuFuel } from "react-icons/lu";
import { FaPerson } from "react-icons/fa6";
import { RiSpeedUpLine } from "react-icons/ri";
import { TbCarFan } from "react-icons/tb";
import { PiEngine } from "react-icons/pi";
import { format } from "date-fns";
import { useNavigate } from "react-router-dom";
import DateRangePicker from "../filteringOption/DateRangePicker";
import { Button } from "../Button";
import { FeedbackItem } from "../../types/Feedback/feedback";
import FeedbackSection from "../Feedback/FeedbackSection";

// Import a local placeholder image to prevent API calls
const PLACEHOLDER_IMAGE = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

// Define TypeScript interfaces
interface CarSpecifications {
  transmission: string;
  engine: string;
  fuel: string;
  seats: string;
  consumption: string;
  features: string[];
}

export interface CarInfo {
  name: string;
  location: string;
  rating: number;
  available: boolean;
  specifications: CarSpecifications;
  price: number;
}

export interface BookingDates {
  startDate: Date | undefined;
  endDate: Date | undefined;
  pickupTime: string;
  dropoffTime: string;
}

interface CarRentalProps {
  carInfo: CarInfo;
  images: string[];
  bookingDates: BookingDates;
  onBookingDatesChange: (dates: BookingDates) => void;
  carId: string;
  feedback?: FeedbackItem[];

}

const CarRental: React.FC<CarRentalProps> = ({
    carInfo,
    images,
    bookingDates,
    onBookingDatesChange,
    carId,
    feedback=[]
}) => {
    const navigate = useNavigate();
    // State to track the currently selected image
    const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0);
    const [isDatePickerOpen, setIsDatePickerOpen] = useState<boolean>(false);

    // Create a state to track valid images
    const [validImages, setValidImages] = useState<boolean[]>(images.map(() => true));
    // Format dates for display
    const formatDateDisplay = (date: Date | undefined): string => {
        if (!date) return "";
        return format(date, "MMMM d");
    };

    // Handle date picker changes
    const handleDateChange = (
        startDate: Date | undefined,
        endDate: Date | undefined,
        pickupTime: string,
        dropoffTime: string
    ) => {
        const newDates: BookingDates = {
            startDate,
            endDate,
            pickupTime,
            dropoffTime
        };
        onBookingDatesChange(newDates);
    };

    // Calculate total days and price
    const calculateTotalDays = (): number => {
        if (!bookingDates.startDate || !bookingDates.endDate) return 1;

        const start = new Date(bookingDates.startDate);
        const end = new Date(bookingDates.endDate);
        const diffTime = Math.abs(end.getTime() - start.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays || 1; // Minimum 1 day
    };

    const totalDays = calculateTotalDays();
    const totalPrice = carInfo.price * totalDays;

    // Handle image error once and mark it as invalid
    const handleImageError = (index: number) => {
        const newValidImages = [...validImages];
        newValidImages[index] = false;
        setValidImages(newValidImages);
    };

    // Get image source with fallback to placeholder
    const getImageSrc = (index: number) => {
        if (index >= 0 && index < images.length && validImages[index]) {
            return images[index];
        }
        return PLACEHOLDER_IMAGE;
    };

    // Handle booking button click
    const handleBooking = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        navigate("/cars/booking", {
            state: {
                carID: carId, // This should be the actual car ID
                imageUrl: images.length > 0 ? getImageSrc(0) : PLACEHOLDER_IMAGE,
                location: carInfo.location,
                name: carInfo.name,
                pricePerDay: carInfo.price,
                startDate: bookingDates.startDate,
                endDate: bookingDates.endDate,
                pickupTime: bookingDates.pickupTime,
                dropoffTime: bookingDates.dropoffTime,
                totalPrice: totalPrice
            }
        });
    };








    return (
        <>
            <div className="car-rental-container">
                <div className="car-gallery">
                    <div className="gallery-layout">
                        <div className="thumbnails-vertical">
                            {images.map((_, index) => (
                                <div
                                    key={index}
                                    className={`thumbnail ${selectedImageIndex === index ? "active" : ""}`}
                                    onClick={() => setSelectedImageIndex(index)}
                                >
                                    <img
                                        src={getImageSrc(index)}
                                        alt={`${carInfo.name} view ${index + 1}`}
                                        onError={() => handleImageError(index)}
                                    />
                                </div>
                            ))}
                        </div>
                        <div className="main-image-container">
                            {carInfo.available && <div className="availability-tag">Available</div>}
                            <img
                                src={getImageSrc(selectedImageIndex)}
                                alt={carInfo.name}
                                className="main-image"
                                onError={() => handleImageError(selectedImageIndex)}
                            />
                        </div>
                    </div>
                </div>

                <div className="car-details">
                    <div className="car-header">
                        <div className="car-title-rating">
                            <h2>{carInfo.name}</h2>
                            <div className="rating">
                                <span>{carInfo.rating.toFixed(1)}</span>
                                <span className="star">★</span>
                            </div>
                        </div>
                        <div className="location">{carInfo.location}</div>
                    </div>

                    <div className="specifications">
                        <div className="spec-item">
                            <span className="spec-icon"><TbManualGearbox /></span>
                            <span className="spec-text">{carInfo.specifications.transmission}</span>
                        </div>
                        <div className="spec-item">
                            <span className="spec-icon"><PiEngine /></span>
                            <span className="spec-text">{carInfo.specifications.engine}</span>
                        </div>
                        <div className="spec-item">
                            <span className="spec-icon"><LuFuel /></span>
                            <span className="spec-text">{carInfo.specifications.fuel}</span>
                        </div>
                        <div className="spec-item">
                            <span className="spec-icon"><FaPerson /></span>
                            <span className="spec-text">{carInfo.specifications.seats}</span>
                        </div>
                        <div className="spec-item">
                            <span className="spec-icon"><RiSpeedUpLine /></span>
                            <span className="spec-text">{carInfo.specifications.consumption}</span>
                        </div>
                        {carInfo.specifications.features && carInfo.specifications.features.length > 0 &&
                        carInfo.specifications.features.map((feature, index) => (
                            <div className="spec-item" key={index}>
                                <span className="spec-icon"><TbCarFan /></span>
                                <span className="spec-text">{feature}</span>
                            </div>
                        ))
                        }
                    </div>

                    <div className="booking-section">
                        <div className="date-selection-container">
                            <div className="date-picker-fields">
                                <div
                                    className="date-picker-field"
                                    onClick={() => setIsDatePickerOpen(true)}
                                >
                                    <div className="selected-date">
                                        {bookingDates.startDate ?
                                            formatDateDisplay(bookingDates.startDate) :
                                            "October 29"}
                                        <span className="dropdown-icon">▼</span>
                                    </div>
                                </div>
                                <div
                                    className="date-picker-field"
                                    onClick={() => setIsDatePickerOpen(true)}
                                >
                                    <div className="selected-date">
                                        {bookingDates.endDate ?
                                            formatDateDisplay(bookingDates.endDate) :
                                            "October 31"}
                                        <span className="dropdown-icon">▼</span>
                                    </div>
                                </div>
                            </div>

                            {isDatePickerOpen && (
                                <div className="date-picker-modal">
                                    <div className="date-picker-overlay" onClick={() => setIsDatePickerOpen(false)}></div>
                                    <div className="date-picker-content">
                                        <DateRangePicker
                                            startDate={bookingDates.startDate}
                                            endDate={bookingDates.endDate}
                                            onChange={handleDateChange}
                                            onClose={() => setIsDatePickerOpen(false)}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="mt-auto space-y-2">
                            <Button variant="primary-m" onClick={handleBooking}>
                            Book the car - ${carInfo.price}/day
                                {totalDays > 1 && ` (Total: $${totalPrice})`}
                            </Button>
                        </div>
                    </div>

                </div>
            </div>
            <FeedbackSection feedbackItems={feedback} />
        </>
    );
};

export default CarRental;