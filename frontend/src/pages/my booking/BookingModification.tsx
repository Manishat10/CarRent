import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "../../components/Button";
import DateRangePicker from "../../components/filteringOption/DateRangePicker";
import { useAlert } from "../../hooks/useCustomAlert";
import { backedURL } from "../../main";
import { useSelector } from "react-redux";
import { RootState } from "../../store";

type ILocation = {
    _id: string;
    locationName: string;
    locationAddress: string;
    locationMapQuery: string;
};

type BookingState = {
    bookingID: string;
    carID: string;
    carImageUrl: string;
    carLocation: string;
    title: string;
    pickUpDate: string;
    dropOffDate: string;
    pickUpLocationID: string;
    dropOffLocationID: string;
    carPrice: string;
    clientID: string;
};

const BookingModification: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const state = location.state as BookingState;
    const { carImageUrl, title, carPrice, carLocation, clientID } = state;
    const username = useSelector((state: RootState) => state.user.user?.username) || "unknown";

    const [isEditingDates, setIsEditingDates] = useState(false);
    const [pickupLocation, setPickupLocation] = useState<ILocation | null>(null);
    const [dropoffLocation, setDropoffLocation] = useState<ILocation | null>(null);
    const [pickupDate, setPickupDate] = useState<Date>(new Date(state.pickUpDate));
    const [dropOffDate, setDropoffDate] = useState<Date>(new Date(state.dropOffDate));
    const [locationOptions, setLocationOptions] = useState<ILocation[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showPickupOptions, setShowPickupOptions] = useState(false);
    const [showDropoffOptions, setShowDropoffOptions] = useState(false);

    const token = localStorage.getItem("token");
    if (!token) {
        navigate("/login");
    }

    const { showAlert, AlertComponent, hideAlert } = useAlert();

    useEffect(() => {
        if (!state) {
            navigate("/mybookings", { replace: true });
            return;
        }

        const fetchLocations = async () => {
            try {
                const response = await fetch(`${backedURL}/home/locations`);
                const data = await response.json();
                setLocationOptions(data.content || []);

                const initialPickup = data.content.find((loc: ILocation) => loc._id === state.pickUpLocationID);
                const initialDropoff = data.content.find((loc: ILocation) => loc._id === state.dropOffLocationID);
                setPickupLocation(initialPickup);
                setDropoffLocation(initialDropoff);
            } catch (error) {
                console.error("Error fetching locations", error);
            }
        };

        fetchLocations();
    }, [state, navigate]);

    const handleDateChange = (
        start: Date | undefined,
        end: Date | undefined,
        pickupTime: string,
        dropoffTime: string
    ) => {
        if (start) {
            const [pickupHours, pickupMinutes] = pickupTime.split(":").map(Number);
            const newPickup = new Date(start);
            newPickup.setHours(pickupHours, pickupMinutes, 0, 0);
            setPickupDate(newPickup);
        }

        if (end) {
            const [dropoffHours, dropoffMinutes] = dropoffTime.split(":").map(Number);
            const newDropoff = new Date(end);
            newDropoff.setHours(dropoffHours, dropoffMinutes, 0, 0);
            setDropoffDate(newDropoff);
        }
    };

    const handleConfirm = async () => {
        if (!pickupLocation || !dropoffLocation) {
            showAlert(
                <div>
                    <p>Please select both pickup and dropoff locations.</p>
                    <Button onClick={hideAlert}>Ok</Button>
                </div>
            );
            return;
        }

        setIsSubmitting(true);
        try {
            const bodyToSend = {
                carID: state.carID,
                pickUpDate: pickupDate.toISOString(),
                dropOffDate: dropOffDate.toISOString(),
                pickUpLocationId: pickupLocation._id,
                dropOffLocationId: dropoffLocation._id,
                clientID: clientID,
            };
            console.log(bodyToSend);
            const response = await fetch(
                `${backedURL}/bookings/${state.bookingID}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(bodyToSend),
                }
            );

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to modify booking");
            }

            showAlert(
                <div>
                    <p>Booking updated successfully!</p>
                    <Button
                        onClick={() => {
                            hideAlert();
                            navigate("/mybookings");
                        }}
                    >
                        Ok
                    </Button>
                </div>
            );
        } catch (error: any) {
            showAlert(
                <div>
                    <p>{error.message || "Failed to update booking."}</p>
                    <Button onClick={hideAlert}>Ok</Button>
                </div>
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    const formatDateTime = (date: Date) => {
        const options: Intl.DateTimeFormatOptions = {
            month: "long",
            day: "numeric",
        };
        const timeString = date.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
        });
        return `${date.toLocaleDateString("en-US", options)} | ${timeString}`;
    };

    const Dropdown = ({
        selectedLocation,
        onSelect,
        showOptions,
        setShowOptions,
    }: {
        selectedLocation: ILocation | null;
        onSelect: (loc: ILocation) => void;
        showOptions: boolean;
        setShowOptions: (v: boolean) => void;
    }) => (
        <div className="relative">
            <div
                className="w-full border border-gray-300 rounded min-h-[42px] p-2 bg-white cursor-pointer flex items-center justify-between md:text-lg text-sm truncate"
                onClick={() => setShowOptions(!showOptions)}
            >
                <span className="font-medium text-primary">
                    {selectedLocation?.locationName || "Select"}
                </span>
                <svg
                    className={`w-4 h-4 ml-2 transform transition-transform ${showOptions ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
            </div>

            {showOptions && (
                <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded shadow max-h-[200px] overflow-y-auto transition-all duration-300 text-sm md:text-lg">
                    {locationOptions.map((loc) => (
                        <div
                            key={loc._id}
                            className={`px-3 py-2 cursor-pointer hover:bg-gray-100 ${selectedLocation?._id === loc._id ? "bg-gray-100 font-medium" : ""}`}
                            onClick={() => {
                                onSelect(loc);
                                setShowOptions(false);
                            }}
                        >
                            {loc.locationName}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );

    return (
        <div className="p-4 md:p-8">
            <h2 className="text-[40px] font-semibold mb-5">Booking Modification</h2>

            <div className="flex flex-col md:flex-row gap-6 w-full">
                <div className="flex flex-col gap-6 w-full md:w-1/2">
                    {/* Personal Info Section */}
                    <div className="flex flex-col gap-4">
                        <h1 className="text-2xl font-semibold">Personal Info</h1>
                        <div className="flex flex-col gap-2 border-2 rounded-lg p-4">
                            <span className="font-medium">{username}</span>
                            <span className="text-gray-500">+123 456 7890</span>
                        </div>
                    </div>

                    {/* Location Section */}
                    <div className="flex flex-col gap-4">
                        <h1 className="text-2xl font-semibold">Location</h1>
                        <div className="border-2 rounded-lg p-4">
                            <div className="flex flex-col gap-6 w-full">
                                <div className="flex flex-col gap-2">
                                    <span className="text-gray-500 text-sm">Pick-up Location</span>
                                    <Dropdown
                                        selectedLocation={pickupLocation}
                                        onSelect={setPickupLocation}
                                        showOptions={showPickupOptions}
                                        setShowOptions={setShowPickupOptions}
                                    />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <span className="text-gray-500 text-sm">Drop-off Location</span>
                                    <Dropdown
                                        selectedLocation={dropoffLocation}
                                        onSelect={setDropoffLocation}
                                        showOptions={showDropoffOptions}
                                        setShowOptions={setShowDropoffOptions}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Dates & Time Section */}
                    <div className="flex flex-col gap-4">
                        <h1 className="text-2xl font-semibold">Dates & Time</h1>
                        <div className="border-2 rounded-lg p-4">
                            <div className="flex flex-col gap-4 w-full">
                                <div className="flex flex-col gap-2">
                                    <span className="text-gray-500 text-sm">Pick-up</span>
                                    <div className="text-sm md:text-lg">
                                        {formatDateTime(pickupDate)}
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <span className="text-gray-500 text-sm">Drop-off</span>
                                    <div className="text-sm md:text-lg">
                                        {formatDateTime(dropOffDate)}
                                    </div>
                                </div>
                            </div>
                            <div className="flex justify-end mt-2">
                                <button
                                    className="text-primary font-medium md:text-lg text-sm"
                                    onClick={() => setIsEditingDates(true)}
                                >
                                    Change
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Car Info Section */}
                <div className="w-full md:w-1/2">
                    <div className="w-full bg-gray-100 rounded-lg p-4 space-y-4">
                        <img
                            src={carImageUrl}
                            alt={title}
                            className="rounded-lg w-full aspect-video object-cover"
                        />
                        <div className="space-y-1">
                            <h2 className="text-lg font-semibold">{title}</h2>
                            <p className="text-sm text-gray-500">{carLocation}</p>
                        </div>
                        <div className="border-t border-gray-300 pt-4">
                            <div className="flex justify-between items-center text-sm">
                                <div>
                                    <p className="text-gray-700 font-medium">Total</p>
                                    <p className="text-gray-400">
                                        Deposit: ${Math.floor(
                                            parseInt(carPrice) *
                                            ((dropOffDate.getTime() - pickupDate.getTime()) / (1000 * 60 * 60 * 24)) *
                                            0.2
                                        )}
                                    </p>
                                </div>
                                <p className="text-lg font-semibold">
                                    ${Math.floor(
                                        parseInt(carPrice) *
                                        ((dropOffDate.getTime() - pickupDate.getTime()) / (1000 * 60 * 60 * 24))
                                    )}
                                </p>
                            </div>
                            <Button
                                variant="primary-m"
                                className="w-full mt-4"
                                onClick={handleConfirm}
                                disabled={isSubmitting || !pickupLocation || !dropoffLocation}
                            >
                                {isSubmitting ? (
                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white inline-block mx-auto"></div>
                                ) : (
                                    "Save Changes"
                                )}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Date Range Picker Modal */}
            {isEditingDates && (
                <div className="fixed inset-0 flex items-center justify-center z-50">
                    <div className="bg-[#FFFBF3] p-6 rounded-lg shadow-xl max-w-3xl w-full animate-fade-in">
                        <DateRangePicker
                            startDate={pickupDate}
                            endDate={dropOffDate}
                            onChange={handleDateChange}
                            onClose={() => setIsEditingDates(false)}
                        />
                    </div>
                </div>
            )}

            <AlertComponent />
        </div>
    );
};

export default BookingModification;