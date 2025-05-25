import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "../../components/Button";
import DateRangePicker from "../../components/filteringOption/DateRangePicker";
import { useAlert } from "../../hooks/useCustomAlert";
import { backedURL } from "../../main";
import { useSelector } from "react-redux";
import { RootState } from "../../store";

type ILocation = {
    locationName: string;
    locationId: string;
};

type BookingState = {
    bookingID: string;
    carID: string;
    carImageUrl: string;
    title: string;
    pickUpDate: string;
    dropOffDate: string;
    location: string;
    totalPrice: number;
    deposit: number;
};

const BookingModification: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const state = location.state as BookingState;
    const username = useSelector((state: RootState) => state.user.user?.username) || "unknown";

    const [isEditingDates, setIsEditingDates] = useState(false);
    const [pickupLocation, setPickupLocation] = useState<ILocation | null>(null);
    const [dropoffLocation, setDropoffLocation] = useState<ILocation | null>(null);
    const [pickupDate, setPickupDate] = useState<Date>(() => new Date(state?.pickUpDate || ""));
    const [dropOffDate, setDropoffDate] = useState<Date>(() =>
        state?.dropOffDate ? new Date(state?.dropOffDate) : new Date()
    );
    const [locationOptions, setLocationOptions] = useState<ILocation[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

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

                const [pickupName, dropoffName] = state.location.split(" to ");
                setPickupLocation(data.content.find((loc: ILocation) => loc.locationName === pickupName) || null);
                setDropoffLocation(data.content.find((loc: ILocation) => loc.locationName === dropoffName) || null);
            } catch (error) {
                console.error("Error fetching locations", error);
            }
        };

        fetchLocations();
    }, [state, navigate]);

    const handleDateChange = (start: Date | undefined, end: Date | undefined) => {
        if (start) setPickupDate(start);
        if (end) setDropoffDate(end);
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
            const response = await fetch(
                `${backedURL}/bookings/${state.bookingID}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        carID: state.carID,
                        pickUpDate: pickupDate.toISOString(),
                        dropOffDate: dropOffDate.toISOString(),
                        pickUpLocationId: pickupLocation.locationId,
                        dropOffLocationId: dropoffLocation.locationId,
                    }),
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
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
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

    return (
        <div>
            <h2 className="text-[40px] font-semibold mb-5 ">Booking modification</h2>

            <div className="flex flex-col md:flex-row gap-6 w-full">
                <div className="flex flex-col gap-6 w-full sm:w-1/2">
                    <div className="flex flex-col gap-4">
                        <h1 className="text-2xl font-semibold">Personal Info</h1>
                        <div className="flex flex-col gap-2 border-2 rounded-lg p-4">
                            <span>{username}</span>
                            <span className="text-gray-500">+12368 78 09</span>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h1 className="text-2xl font-semibold">Location</h1>
                        <div className="flex flex-row justify-between border-2 rounded-lg p-4">
                            <div className="flex flex-col gap-6 w-full">
                                <div className="flex flex-col gap-2">
                                    <span className="text-gray-500 text-sm">Pick-up Location</span>
                                    <select
                                        className="border border-gray-300 rounded p-2 bg-white"
                                        value={pickupLocation?.locationId || ""}
                                        onChange={(e) =>
                                            setPickupLocation(
                                                locationOptions.find((loc) => loc.locationId === e.target.value) || null
                                            )
                                        }
                                    >
                                        <option value="" disabled>Select Pickup Location</option>
                                        {locationOptions.map((loc) => (
                                            <option key={loc.locationId} value={loc.locationId}>
                                                {loc.locationName}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <span className="text-gray-500 text-sm">Drop-off Location</span>
                                    <select
                                        className="border border-gray-300 rounded p-2 bg-white"
                                        value={dropoffLocation?.locationId || ""}
                                        onChange={(e) =>
                                            setDropoffLocation(
                                                locationOptions.find((loc) => loc.locationId === e.target.value) || null
                                            )
                                        }
                                    >
                                        <option value="" disabled>Select Dropoff Location</option>
                                        {locationOptions.map((loc) => (
                                            <option key={loc.locationId} value={loc.locationId}>
                                                {loc.locationName}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h1 className="text-2xl font-semibold">Dates & Time</h1>
                        <div className="flex flex-row justify-between border-2 rounded-lg p-4 w-full">
                            <div className="flex flex-col gap-4 w-full">
                                <div className="flex flex-col gap-2">
                                    <span className="text-gray-500 text-sm">Pick-up</span>
                                    <div className="text-sm md:text-lg">
                                        <strong>{pickupDate.toLocaleDateString()} | {pickupDate.toLocaleTimeString()}</strong>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <span className="text-gray-500 text-sm">Drop-off</span>
                                    <div className="text-sm md:text-lg">
                                        <strong>{dropOffDate.toLocaleDateString()} | {dropOffDate.toLocaleTimeString()}</strong>
                                    </div>
                                </div>
                            </div>
                            <div className="relative">
                                <div className="flex items-start pt-1 pl-4">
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
                </div>

                <div className=" sm:w-1/2">
                    <div className="w-full bg-gray-100 rounded-lg p-4">
                        <img src={state.carImageUrl} alt={state.title} className="rounded-[6px] " />
                        <h2 className="text-lg font-semibold mt-3">{state.title}</h2>
                        <p className="text-sm text-gray-500">{state.location}</p>
                        <div className="border-t border-gray-300 pt-3 mt-2">
                            <p>Total: ${state.totalPrice}</p>
                            <p>Deposit: ${state.deposit}</p>
                            <Button
                                variant="primary-m"
                                onClick={handleConfirm}
                                disabled={isSubmitting || !pickupLocation || !dropoffLocation}
                            >
                                {isSubmitting ? "Submitting..." : "Save Changes"}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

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
