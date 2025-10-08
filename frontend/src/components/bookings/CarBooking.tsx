/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { Button } from "../Button";
import DateRangePicker from "../filteringOption/DateRangePicker";
import Alert from "../../hooks/Alertfile";
import { useAlert } from "../../hooks/useCustomAlert";
import { useNavigate } from "react-router";
import { backedURL } from "../../main";
import { jwtDecode } from "jwt-decode";
import { useSelector } from "react-redux";

type ExtendedJwtPayload = {
    id: string;
    email: string;
    given_name: string;
    family_name: string;
    role: string;
};

type CarReservationCardProps = {
    carID: string,
    imageUrl: string;
    title: string;
    location: string;
    totalPrice: number;
    deposit: number;
    onConfirm: (reservationDetails: ReservationDetails) => void;
};

type ILocation = {
    locationAddress: string;
    _id: string;
    locationImageUrl: string;
    locationName: string;
};

type ReservationDetails = {
    carID: string,
    clientID: string,
    pickUpDate: string,
    dropOffDate: string,
    pickUpLocationID: string,
    dropOffLocationID: string,
};

const CarBooking: React.FC<CarReservationCardProps> = ({
    carID,
    imageUrl,
    title,
    location,
    totalPrice,
    deposit,
}) => {
    const [isChanging, setIsChanging] = useState(false);
    const [pickupLocation, setPickupLocation] = useState<ILocation | null>(null);
    const [dropoffLocation, setDropoffLocation] = useState<ILocation | null>(null);
    const [pickupDate, setPickupDate] = useState<Date>(new Date());
    // const navigate = useNavigate();
    const [dropoffDate, setDropoffDate] = useState<Date>(() => {
        const twoDaysLater = new Date();
        twoDaysLater.setDate(twoDaysLater.getDate() + 2);
        return twoDaysLater;
    });

    const [isEditingDates, setIsEditingDates] = useState(false);
    const [showPickupOptions, setShowPickupOptions] = useState(false);
    const [showDropoffOptions, setShowDropoffOptions] = useState(false);
    const [locationOptions, setLocationOptions] = useState<ILocation[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const userData = useSelector((state: any) => state.user.user);
    const [user, setUser] = useState<{
        id: string;
        email: string;
        firstName: string;
        lastName: string;
        role: string;
    } | null>(null);
    const [token, setToken] = useState<string | null>(null);

    const [alert, setAlert] = useState<{ type: "success" | "error"; message: string; sub?: string } | null>(null);
    const { showAlert, AlertComponent, hideAlert } = useAlert();
    const navigate = useNavigate();

    useEffect(() => {
        async function getLocations() {
            const response = await fetch(
                `${backedURL}/home/locations`,
                { method: "GET" }
            );
            const data = await response.json();
            setLocationOptions(data.content);
        }
        getLocations();
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/login");
        }
        setToken(token);
        const decodedToken: ExtendedJwtPayload = jwtDecode(token as string);
        const userData = {
            id: decodedToken.id,
            email: decodedToken.email,
            firstName: decodedToken.given_name,
            lastName: decodedToken.family_name,
            role: decodedToken.role,
        };
        setUser(userData);
    }, [navigate]);

    const handleSave = () => {
        setIsChanging(false);
        setShowPickupOptions(false);
        setShowDropoffOptions(false);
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

    const handleConfirm = () => {
        if (!pickupLocation || !dropoffLocation) {
            showAlert(
                <div className="flex flex-col items-center gap-6 text-center">
                    <h1 className="text-2xl font-bold">Error</h1>
                    <p>Please select both pickup and dropoff locations.</p>
                    <button
                        className="px-6 py-2 bg-red-500 text-white rounded-lg"
                        onClick={hideAlert}
                    >
                        Ok
                    </button>
                </div>
            );
            return;
        }

        if (!pickupDate || !dropoffDate) {
            showAlert(
                <div className="flex flex-col items-center gap-6 text-center">
                    <h1 className="text-2xl font-bold">Error</h1>
                    <p>Please select pickup and dropoff dates.</p>
                    <button
                        className="px-6 py-2 bg-red-500 text-white rounded-lg"
                        onClick={hideAlert}
                    >
                        Ok
                    </button>
                </div>
            );
            return;
        }

        const formatDate = (date: Date) => {
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, "0");
            const day = String(date.getDate()).padStart(2, "0");
            const hours = String(date.getHours()).padStart(2, "0");
            const minutes = String(date.getMinutes()).padStart(2, "0");
            return `${year}-${month}-${day} ${hours}:${minutes}`;
        };
        const reservationDetails: ReservationDetails = {
            carID: carID,
            clientID: userData.userId,
            pickUpDate: formatDate(pickupDate),
            dropOffDate: formatDate(dropoffDate),
            pickUpLocationID: pickupLocation._id,
            dropOffLocationID: dropoffLocation._id,
        };

        async function confirm() {
            setIsSubmitting(true);
            const response = await fetch(`${backedURL}/bookings`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(reservationDetails),
            });
            const data = await response.json();
            setIsSubmitting(false);
            if (response.status === 201) {
                setAlert({
                    "message": data.message,
                    "type": "success",
                });
            } else if (response.status === 409) {
                showAlert(
                    <>
                        <h1 className="text-2xl font-medium text-left">Sorry,</h1>
                        <div className="flex flex-col gap-y-2">
                            <p className="text-gray-medium">It seems like someone has already reserved this car. </p>
                            <p className="text-gray-medium">
                                You can find a similar one &nbsp;
                                <Button variant="link" className="inline-block text-black" onClick={() => {
                                    navigate("/cars");
                                }}>
                                    here
                                </Button>
                            </p>
                            <Button variant="primary-m" onClick={hideAlert}>
                                Ok
                            </Button>
                        </div>
                    </>
                );
            } else {
                showAlert(
                    <>
                        <h1 className="text-lg text-red-500 font-medium">Error</h1>
                        <p className="text-gray-medium">{data.error}</p>
                        <Button variant="primary-m" onClick={hideAlert}>
                            Ok
                        </Button>
                    </>
                );
            }
        }
        confirm();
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
            {alert && (
                <Alert
                    type={alert.type}
                    message={alert.message}
                    subMessage={alert.sub}
                    onClose={() => setAlert(null)}
                />
            )}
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
        <>
            {alert && (
                <div className="relative">
                    <Alert
                        type={alert.type}
                        message={alert.message}
                        subMessage={alert.sub}
                        onClose={() => {
                            if (alert.type === "success") {
                                navigate("/mybookings");
                                setAlert(null);
                            }
                        }}
                        duration={8000}
                    />
                </div>
            )}

            <h2 className="text-[40px] font-semibold mb-5">Car Booking</h2>
            <div className="flex flex-col md:flex-row gap-6 w-full">
                <div className="flex flex-col gap-8 w-full">

                    {/* Personal Info */}
                    <div className="flex flex-col gap-4">
                        <h1 className="text-2xl font-semibold">Personal Info</h1>
                        <div className="flex flex-col gap-2 border-2 rounded-lg p-4">
                            <span>{user?.firstName + " " + user?.lastName}</span>
                            <span className="text-gray-500 truncate">
                                {user?.email}
                            </span>
                            <span className="text-gray-500">+38 111 111 11 11</span>
                        </div>
                    </div>

                    {/* Location */}
                    <div className="flex flex-col gap-4">
                        <h1 className="text-2xl font-semibold">Location</h1>
                        <div className="flex flex-row justify-between border-2 rounded-lg p-4">
                            <div className="flex flex-col gap-6 w-full">
                                <div className="flex flex-col gap-2 w-full">
                                    <span className="text-gray-500 text-sm">Pick-up Location</span>
                                    {isChanging ? (
                                        <Dropdown
                                            selectedLocation={pickupLocation}
                                            onSelect={setPickupLocation}
                                            showOptions={showPickupOptions}
                                            setShowOptions={setShowPickupOptions}
                                        />
                                    ) : (
                                        <div className="text-sm md:text-lg min-h-[42px] flex items-center">
                                            {pickupLocation?.locationName || "Not selected"}
                                        </div>
                                    )}
                                </div>

                                <div className="flex flex-col gap-2">
                                    <span className="text-gray-500 text-sm">Drop-off Location</span>
                                    {isChanging ? (
                                        <Dropdown
                                            selectedLocation={dropoffLocation}
                                            onSelect={setDropoffLocation}
                                            showOptions={showDropoffOptions}
                                            setShowOptions={setShowDropoffOptions}
                                        />
                                    ) : (
                                        <div className="text-sm md:text-lg min-h-[42px] flex items-center">
                                            {dropoffLocation?.locationName || "Not selected"}
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="relative">
                                <div className="absolute right-1 top-0">
                                    {/* Change button */}
                                    <button
                                        className="text-primary font-medium md:text-lg text-sm"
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
                    </div>

                    {/* Dates & Time */}
                    <div className="flex flex-col gap-4">
                        <h1 className="text-2xl font-semibold">Dates & Time</h1>
                        <div className="flex flex-row justify-between border-2 rounded-lg p-4 w-full">
                            <div className="flex flex-col gap-4 w-full">
                                <div className="flex flex-col gap-2">
                                    <span className="text-gray-500 text-sm">Pick-up</span>
                                    <div className="text-sm md:text-lg">{formatDateTime(pickupDate)}</div>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <span className="text-gray-500 text-sm">Drop-off</span>
                                    <div className="text-sm md:text-lg">{formatDateTime(dropoffDate)}</div>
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

                {/* Right Card */}
                <div className="flex flex-col gap-6 w-full">
                    <div className="w-full xl:w-[320px] bg-gray-100 rounded-lg p-4 space-y-4">
                        <img
                            src={imageUrl}
                            alt={title}
                            className="rounded-[6px] aspect-3/2"
                        />
                        <div className="space-y-1">
                            <h2 className="text-lg font-semibold">{title}</h2>
                            <p className="text-sm text-gray-500">{location}</p>
                        </div>

                        <div className="flex justify-between items-center border-t border-gray-300 pt-4 text-sm">
                            <div>
                                <p className="text-gray-700 font-medium">Total</p>
                                <p className="text-gray-400">Deposit: ${Math.floor(totalPrice * ((dropoffDate.getTime() - pickupDate.getTime()) / (1000 * 60 * 60 * 24)) * 0.2)}</p>
                            </div>
                            <p className="text-lg font-semibold">${Math.floor(totalPrice * ((dropoffDate.getTime() - pickupDate.getTime()) / (1000 * 60 * 60 * 24)))}</p>
                        </div>
                        <Button variant="primary-m" onClick={handleConfirm}
                            disabled={!pickupLocation || !dropoffLocation || !pickupDate || !dropoffDate || isChanging}
                        >
                            {isSubmitting ? <>
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white inline-block mx-auto"></div>
                            </> : "Confirm Booking"}
                        </Button>
                    </div>
                </div>
            </div>

            {/* Date Picker Modal */}
            {isEditingDates && (
                <div className="fixed inset-0 flex items-center justify-center z-50">
                    <div className="bg-[#FFFBF3] p-6 rounded-lg shadow-xl max-w-3xl w-full animate-fade-in">
                        <DateRangePicker
                            startDate={pickupDate}
                            endDate={dropoffDate}
                            onChange={handleDateChange}
                            onClose={() => setIsEditingDates(false)}
                        />
                    </div>
                </div>
            )}

            <AlertComponent />
        </>
    );
};

export default CarBooking;