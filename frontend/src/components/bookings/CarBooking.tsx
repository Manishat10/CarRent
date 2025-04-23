import { useState } from "react";
import { Button } from "../Button";

type CarReservationCardProps = {
    imageUrl: string;
    title: string;
    location: string;
    totalPrice: number;
    deposit: number;
    onConfirm: () => void;
};

const CarBooking: React.FC<CarReservationCardProps> = ({
    imageUrl,
    title,
    location,
    totalPrice,
    deposit,
    onConfirm,
}) => {
    const [isChanging, setIsChanging] = useState(false);
    const [pickupLocation, setPickupLocation] = useState("Kyiv");
    const [dropoffLocation, setDropoffLocation] = useState("Lviv");
    const [showPickupOptions, setShowPickupOptions] = useState(false);
    const [showDropoffOptions, setShowDropoffOptions] = useState(false);

    const locationOptions = ["Kyiv", "Lviv", "Odesa", "Dnipro"];

    const handleSave = () => {
        setIsChanging(false);
        setShowPickupOptions(false);
        setShowDropoffOptions(false);
    };

    return (
        <div className="p-8"> {/* BOUNDER = MUST BE REMOVED */}
            <h2 className="text-[56px] font-semibold mb-5">Car Booking</h2>
            <div className="flex flex-row flex-wrap gap-4 w-full">
                <div className="flex flex-col gap-6 w-full max-w-[400px] ">
                    {/* Personal Info Section */}
                    <div className="flex flex-col gap-4" id="personal-info">
                        <h1 className="text-2xl">Personal Info</h1>
                    </div>
                    <div className="flex flex-col gap-2 border-2 rounded-lg p-4">
                        <span>Anastasiya Dobrota</span>
                        <span className="text-gray-medium">dobrota@gmail.com</span>
                        <span className="text-gray-medium">+38 111 111 11 11</span>
                    </div>

                    {/* Location Section */}
                    <div className="flex flex-col gap-4" id="location">
                        <h1 className="text-2xl">Location</h1>
                        <div className="flex flex-row justify-between border-2 rounded-lg p-4">
                            <div className="flex flex-col gap-y-4">
                                {/* Pick-up Location */}
                                <div className="flex flex-col gap-2">
                                    <span className="text-gray-medium font-normal text-[12px]">Pick-up Location</span>
                                    <div className="w-full">
                                        {isChanging ? (
                                            <div className="relative group">
                                                <div
                                                    className="w-full border border-gray-300 rounded text-lg min-h-[42px] p-2 bg-white cursor-pointer flex items-center justify-between"
                                                    onClick={() => setShowPickupOptions(!showPickupOptions)}
                                                >
                                                    <span className="font-medium text-primary">{pickupLocation}</span>
                                                    <svg
                                                        className={`w-4 h-4 ml-2 transform transition-transform ${showPickupOptions ? "rotate-180" : ""}`}
                                                        fill="none"
                                                        stroke="currentColor"
                                                        viewBox="0 0 24 24"
                                                    >
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                                    </svg>
                                                </div>
                                                {showPickupOptions && (
                                                    <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded shadow">
                                                        {locationOptions.map((loc, i) => (
                                                            <div
                                                                key={i}
                                                                className={`px-3 py-2 cursor-pointer hover:bg-gray-100 ${loc === pickupLocation ? "bg-gray-100 font-medium text-primary" : ""}`}
                                                                onClick={() => {
                                                                    setPickupLocation(loc);
                                                                    setShowPickupOptions(false);
                                                                }}
                                                            >
                                                                {loc}
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        ) : (
                                            <span className="block w-full border border-transparent py-2 rounded text-lg min-h-[42px]">
                                                {pickupLocation}
                                            </span>
                                        )}
                                    </div>
                                </div>
                                {/* Drop-off Location */}
                                <div className="flex flex-col gap-2">
                                    <span className="text-gray-medium font-normal text-[12px]">Drop-off Location</span>
                                    <div className="w-full">
                                        {isChanging ? (
                                            <div className="relative group">
                                                <div
                                                    className="w-full border border-gray-300 rounded text-lg min-h-[42px] p-2 bg-white cursor-pointer flex items-center justify-between"
                                                    onClick={() => setShowDropoffOptions(!showDropoffOptions)}
                                                >
                                                    <span className="font-medium text-primary">{dropoffLocation}</span>
                                                    <svg
                                                        className={`w-4 h-4 ml-2 transform transition-transform ${showDropoffOptions ? "rotate-180" : ""}`}
                                                        fill="none"
                                                        stroke="currentColor"
                                                        viewBox="0 0 24 24"
                                                    >
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                                    </svg>
                                                </div>

                                                {showDropoffOptions && (
                                                    <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded shadow">
                                                        {locationOptions.map((loc, i) => (
                                                            <div
                                                                key={i}
                                                                className={`px-3 py-2 cursor-pointer hover:bg-gray-100 ${loc === dropoffLocation ? "bg-gray-100 font-medium text-primary" : ""}`}
                                                                onClick={() => {
                                                                    setDropoffLocation(loc);
                                                                    setShowDropoffOptions(false);
                                                                }}
                                                            >
                                                                {loc}
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        ) : (
                                            <span className="block w-full border border-transparent py-2 rounded text-lg min-h-[42px]">
                                                {dropoffLocation}
                                            </span>
                                        )}
                                    </div>
                                </div>

                            </div>

                            <div className="flex items-start pt-1">
                                <button
                                    className="text-primary text-lg cursor-pointer"
                                    onClick={() => {
                                        if (isChanging) handleSave();
                                        else setIsChanging(true);
                                    }}
                                >
                                    {isChanging ? "Save" : "Change"}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Dates & Time Section */}
                    <div className="flex flex-col gap-4" id="personal-info-duplicate">
                        <h1 className="text-2xl">Dates & Time</h1>
                        <div className="flex flex-col gap-2 border-2 rounded-lg p-4">
                            <span>Anastasiya Dobrota</span>
                            <span className="text-gray-medium">dobrota@gmail.com</span>
                            <span className="text-gray-medium">+38 111 111 11 11</span>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col gap-6">
                    <div className="w-[320px] bg-gray-soft rounded-lg p-4 space-y-4">
                        <img
                            src={imageUrl}
                            alt={title}
                            className="w-full h-[180px] object-cover rounded-lg"
                        />

                        <div className="space-y-1">
                            <h2 className="text-lg font-semibold">{title}</h2>
                            <p className="text-sm text-gray-500">{location}</p>
                        </div>

                        <div className="flex justify-between items-center border-t border-gray-light pt-4 text-sm">
                            <div>
                                <p className="text-gray-700 font-medium">Total</p>
                                <p className="text-gray-400">Deposit: ${deposit}</p>
                            </div>
                            <p className="text-lg font-semibold">${totalPrice}</p>
                        </div>
                        <Button variant="primary-m" onClick={onConfirm}>
                            Confirm reservation
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CarBooking;