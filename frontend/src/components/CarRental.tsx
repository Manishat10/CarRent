// components/Selection/CarRental.tsx
import React, { useState } from "react";
import "./CarRental.css";
import { TbManualGearbox } from "react-icons/tb";
import { LuFuel } from "react-icons/lu";
import { FaPerson } from "react-icons/fa6";
import { RiSpeedUpLine } from "react-icons/ri";
import { TbCarFan } from "react-icons/tb";
import { PiEngine } from "react-icons/pi";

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
  startDate: string;
  endDate: string;
}

interface CarRentalProps {
  carInfo: CarInfo;
  images: string[];
  bookingDates: BookingDates;
}

const CarRental: React.FC<CarRentalProps> = ({ carInfo, images, bookingDates }) => {
    // State to track the currently selected image
    const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0);

    return (
        <div className="car-rental-container">
            <div className="car-gallery">
                <div className="main-image-container">
                    {carInfo.available && <div className="availability-tag">Available</div>}
                    <img
                        src={images[selectedImageIndex]}
                        alt={carInfo.name}
                        className="main-image"
                    />
                </div>

                <div className="thumbnails">
                    {images.map((image, index) => (
                        <div
                            key={index}
                            className={`thumbnail ${selectedImageIndex === index ? "active" : ""}`}
                            onClick={() => setSelectedImageIndex(index)}
                        >
                            <img src={image} alt={`${carInfo.name} view ${index + 1}`} />
                        </div>
                    ))}
                </div>
            </div>

            <div className="car-details">
                <div className="car-header">
                    <h2>{carInfo.name}</h2>
                    <div className="location">{carInfo.location}</div>
                    <div className="rating">
                        <span>{carInfo.rating}</span>
                        <span className="star">★</span>
                    </div>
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
                    {carInfo.specifications.features.map((feature, index) => (
                        <div className="spec-item" key={index}>
                            <span className="spec-icon"><TbCarFan /></span>
                            <span className="spec-text">{feature}</span>
                        </div>
                    ))}
                </div>

                <div className="booking-section">
                    <div className="date-pickers">
                        <div className="date-picker-field">
                            <div className="selected-date">
                                {bookingDates.startDate}
                            </div>
                        </div>
                        <div className="date-picker-field">
                            <div className="selected-date">
                                {bookingDates.endDate}
                            </div>
                        </div>
                    </div>

                    <button className="book-button">
            Book the car - ${carInfo.price}/day
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CarRental;