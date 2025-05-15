import { useNavigate } from "react-router";
import { Button } from "../Button";
import { useEffect, useState } from "react";
import CarRentalModal from "../Selection/ModalPopUp";

type CarCardProps = {
    carID: string;
    imageUrl: string;
    status: string;
    name: string;
    location: string;
    rating: number;
    pricePerDay: number;
    onViewDetails: () => void;
};
 
export default function CarCard({
    carID,
    imageUrl,
    status,
    name,
    location,
    rating,
    pricePerDay,
    onViewDetails,
}: CarCardProps) {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
 
    // Add this to debug the carID
    useEffect(() => {
        console.log(`CarCard initialized with carID: ${carID}`);
    }, [carID]);
 
    function onBook(e: React.MouseEvent<HTMLButtonElement>): void {
        e.preventDefault();
        navigate("/cars/booking", {
            state: {
                carID,
                imageUrl,
                location,
                name,
                pricePerDay
            }
        });
    }
 
    useEffect(() => {
        setIsLoading(true);
        const img = new Image();
        img.src = imageUrl;
        img.onload = () => {
            setIsLoading(false);
        };
        img.onerror = () => {
            setIsLoading(false);
        };
        return () => {
            setIsLoading(false);
        };
    }, [imageUrl]);
 
    function handleViewDetail() {
        console.log(`Opening modal for car ID: ${carID}`);
        setIsModalOpen(true);
        if (onViewDetails) {
            onViewDetails();
        }
    }
 
    function handleCloseModal() {
        setIsModalOpen(false);
    }
 
    return (
        <div className="rounded-lg bg-gray-soft p-4 space-y-3 h-full flex flex-col justify-between" id={carID}>
            <div className="relative">
                {isLoading ? <LoaderImage /> : <img
                    src={imageUrl}
                    alt={name}
                    className="rounded-[6px] aspect-3/2"
                />}
                <div className="absolute top-0 left-0 bg-white text-xs font-normal px-2 py-1 rounded">
                    {status.toLowerCase().slice(0, 1).toUpperCase() + status.toLowerCase().slice(1)}
                </div>
            </div>
 
            <div className="space-y-1">
                <div className="flex justify-between items-center">
                    <h3 className="font-normal text-lg line-clamp-1">{name}</h3>
                    <div className="flex items-center space-x-1 text-sm text-gray-medium">
                        <span>{rating}</span>
                        <span className="text-yellow-500">★</span>
                    </div>
                </div>
                <p className="text-sm text-gray-500">{location}</p>
            </div>
            <div className="mt-auto space-y-2">
                <Button variant="secondary-s" onClick={onBook}>
                    Book the car - ${pricePerDay}/day
                </Button>
                <Button variant="link" onClick={handleViewDetail} className="text-sm mx-auto block">
                    See more details
                </Button>
                {/* Only render the modal when it's open to avoid unnecessary API calls */}
                {isModalOpen && (
                    <CarRentalModal
                        isOpen={isModalOpen}
                        onClose={handleCloseModal}
                        carId={carID}
                    />
                )}
            </div>
        </div>
    );
}
 
function LoaderImage() {
    return (
        <div className="w-full h-40 bg-gray-soft animate-pulse rounded-[6px]">
            <div className="h-full w-full bg-gray-soft animate-pulse rounded-[6px]"></div>
        </div>
    );
}