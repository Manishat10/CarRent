// import { useNavigate } from "react-router";
// import { Button } from "../Button";
// import CarRentalModal from "../Selection/ModalPopUp";
// import { useState } from "react";
// import carsData from "../../assets/JSON/cars.json";

// type CarCardProps = {
//     carID: string;
//     imageUrl: string;
//     status: string;
//     name: string;
//     location: string;
//     rating: number;
//     pricePerDay: number;
//     onViewDetails: () => void;
// };

// export default function CarCard({
//     carID,
//     imageUrl,
//     status,
//     name,
//     location,
//     rating,
//     pricePerDay,
//     onViewDetails,
// }: CarCardProps) {
//     const navigate = useNavigate();
//     const [isModalOpen,setIsModalOpen]=useState(false);
//     const carData = carsData.find(car => car.carId === carID);
//     const carImages = carData?.images || [imageUrl];

//     const defaultCarInfo = {
//         name: name,
//         location: location,
//         rating: rating,
//         available: status.toLowerCase() === "available",
//         specifications: {
//             transmission: "Automatic",
//             engine: "2.0L",
//             fuel: "Gasoline",
//             seats: "5 seats",
//             consumption: "8.5L/100km",
//             features: []
//         },
//         price: pricePerDay
//     };
//     const defaultBookingDates = {
//         startDate: "June 15",
//         endDate: "June 20"
//     };
//     function onBook(e: React.MouseEvent<HTMLButtonElement>): void {
//         e.preventDefault();
//         navigate("/cars/booking", {
//             state: {
//                 carID,
//                 imageUrl,
//                 location,
//                 name,
//                 pricePerDay
//             }
//         });
//     }
//     function handleViewDetail(){
//         setIsModalOpen(true);
//         if(onViewDetails){
//             onViewDetails();
//         }
//     }
//     function handleCloseModal(){
//         setIsModalOpen(false);
//     }
//     return (
//         <div className="rounded-lg bg-gray-soft p-4 space-y-3 h-full flex flex-col justify-between" id={carID}>
//             <div className="relative">
//                 {isLoading ? <LoaderImage /> : <img
//                     src={imageUrl}
//                     alt={name}
//                     className="rounded-[6px] aspect-3/2"
//                 />}
//                 <div className="absolute top-0 left-0 bg-white text-xs font-normal px-2 py-1 rounded">
//                     {status.toLowerCase().slice(0, 1).toUpperCase() + status.toLowerCase().slice(1)}
//                 </div>
//             </div>

//             <div className="space-y-1">
//                 <div className="flex justify-between items-center">
//                     <h3 className="font-normal text-lg line-clamp-1">{name}</h3>
//                     <div className="flex items-center space-x-1 text-sm text-gray-medium">
//                         <span>{rating}</span>
//                         <span className="text-yellow-500">★</span>
//                     </div>
//                 </div>
//                 <p className="text-sm text-gray-500">{location}</p>
//             </div>
//             <Button variant="secondary-s" onClick={onBook}>
//                 Book the car - ${pricePerDay}/day
//             </Button>
//             <Button variant="link" onClick={handleViewDetail} className="text-sm mx-auto block">
//                 See more details
//             </Button>
//             <CarRentalModal isOpen={isModalOpen} onClose={handleCloseModal} carInfo={defaultCarInfo} images={carImages} bookingDates={defaultBookingDates} carId={carID} />

//         </div>
//     );
// }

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

    // Define carImages array with the imageUrl
    const carImages = [imageUrl];

    // Define defaultCarInfo object
    const defaultCarInfo = {
        name: name,
        location: location,
        rating: rating,
        available: status.toLowerCase() === "available",
        specifications: {
            transmission: "Automatic",
            engine: "2.0L",
            fuel: "Gasoline",
            seats: "5 seats",
            consumption: "8.5L/100km",
            features: []
        },
        price: pricePerDay
    };

    const defaultBookingDates = {
        startDate: "June 15",
        endDate: "June 20"
    };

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
                <CarRentalModal
                    isOpen={isModalOpen}
                    onClose={handleCloseModal}
                    carInfo={defaultCarInfo}
                    images={carImages}
                    bookingDates={defaultBookingDates}
                    carId={carID}
                />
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

