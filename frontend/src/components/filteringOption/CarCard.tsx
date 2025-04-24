import React from 'react';
import { FaStar, FaMapMarkerAlt } from 'react-icons/fa';

interface CarCardProps {
  imageUrl: string;
  status: string;
  name: string;
  location: string;
  rating: number;
  pricePerDay: number;
  onBook: () => void;
  onViewDetails: () => void;
}

const CarCard: React.FC<CarCardProps> = ({
  imageUrl,
  status,
  name,
  location,
  rating,
  pricePerDay,
  onBook,
  onViewDetails
}) => {
  return (
    <div className="car-card">
      <div className="car-image-container">
        <img src={imageUrl} alt={name} className="car-image" />
        <div className={`status-badge ${status.toLowerCase()}`}>
          {status}
        </div>
      </div>
      
      <div className="car-details">
        <h3 className="car-name">{name}</h3>
        
        <div className="location">
          <FaMapMarkerAlt className="location-icon" />
          <span>{location}</span>
        </div>
        
        <div className="rating">
          <FaStar className="star-icon" />
          <span>{rating.toFixed(1)} / 5</span>
        </div>
        
        <div className="price-section">
          <span className="price">${pricePerDay.toFixed(2)}</span>
          <span className="per-day">/day</span>
        </div>
        
        <div className="action-buttons">
          <button 
            className="view-details-btn" 
            onClick={onViewDetails}
            aria-label="View car details"
          >
            View Details
          </button>
          <button 
            className="book-now-btn" 
            onClick={onBook}
            aria-label="Book this car"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarCard;