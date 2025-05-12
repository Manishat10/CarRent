import React, { useEffect, useState } from "react";
import { Box, Tabs, Tab, useMediaQuery, useTheme } from "@mui/material";
import My_booking_card from "./My_booking_card";

interface RawBooking {
    _id: string;
    user: string;
    status: string;
    pickUpDate: string;
    dropOffDate: string;
    madeBy: string;
    createdAt: string;
    updatedAt: string;
    car: {
        _id: string;
        model: string;
        category: string;
        pricePerDay: number;
        status: string;
        gearBoxType: string;
        fuelType: string;
        images: string[];
        engineCapacity: string;
        fuelConsumption: string;
        passengerCapacity: number;
        climateControl: string;
        carRating: number;
        serviceRating: number;
        location: string;
        updatedAt: string;
    };
    pickUpLocation: {
        _id: string;
        locationAddress: string;
        locationMapQuery: string;
        locationName: string;
    };
    dropOffLocation: {
        _id: string;
        locationAddress: string;
        locationMapQuery: string;
        locationName: string;
    };
}

function CustomTabPanel(props: { children?: React.ReactNode; index: number; value: number }) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
        </div>
    );
}

function a11yProps(index: number) {
    return {
        id: `simple-tab-${index}`,
        "aria-controls": `simple-tabpanel-${index}`,
    };
}

export default function Booking_Status() {
    const [value, setValue] = useState(0);
    const [bookings, setBookings] = useState<RawBooking[]>([]);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

    const statusMap = [
        "all booking",
        "reserved",
        "service started",
        "service provided",
        "booking finished",
        "cancelled",
    ];

    const userId = "681e3630379964afb05421a1"; // Replace with real user ID

    const getFilteredBookings = async (status: string) => {
        try {
            const url =
                status === "all booking"
                    ? "https://c3zrvdwiec.execute-api.eu-north-1.amazonaws.com/dev/bookings"
                    : `https://c3zrvdwiec.execute-api.eu-north-1.amazonaws.com/dev/bookings?status=${encodeURIComponent(
                        status
                    )}`;

            const response = await fetch(url, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
            });
            const data: RawBooking[] = await response.json();

            // Filter bookings by the user ID (if necessary)
            const filtered = data.filter((booking) => booking.user === userId);

            if (status === "all booking") {
                setBookings(filtered);
            } else {
                const statusFiltered = filtered.filter(
                    (b) => b.status.toLowerCase() === status.toLowerCase()
                );
                setBookings(statusFiltered);
            }
        } catch (error) {
            console.error("Error fetching bookings:", error);
        }
    };

    const handleChange = async (_event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
        await getFilteredBookings(statusMap[newValue]);
    };

    useEffect(() => {
        getFilteredBookings("all booking");
    }, []);

    return (
        <div>
            <h1 className="p-5 text-5xl font-bold">My bookings</h1>
            <div className="pt-4 flex-row flex tab-components">
                <Box sx={{ width: "100%" }}>
                    <Box sx={{ borderBottom: 0, borderColor: "divider" }}>
                        <Tabs
                            value={value}
                            onChange={handleChange}
                            aria-label="booking status tabs"
                            textColor="inherit"
                            TabIndicatorProps={{ style: { backgroundColor: "white" } }}
                            variant={isMobile ? "scrollable" : "standard"}
                            scrollButtons={isMobile ? "auto" : "off"}
                        >
                            {statusMap.map((label, index) => (
                                <Tab
                                    key={index}
                                    label={label.replace(/^\w/, (c) => c.toUpperCase())}
                                    {...a11yProps(index)}
                                    sx={{
                                        color: "black",
                                        "&.Mui-selected": {
                                            color: "black",
                                            fontWeight: "bold",
                                        },
                                    }}
                                />
                            ))}
                        </Tabs>
                    </Box>

                    {statusMap.map((status, index) => (
                        <CustomTabPanel value={value} index={index} key={index}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                                {bookings.length > 0 ? (
                                    bookings.map((booking, idx) => (
                                        <div key={idx} className="flex-row flex">
                                            <My_booking_card
                                                booking={{
                                                    id: booking._id,
                                                    carModel: booking.car.model,
                                                    carImage: booking.car.images[0],
                                                    status: booking.status,
                                                    pickUpLocation: booking.pickUpLocation?.locationName,
                                                    dropOffLocation: booking.dropOffLocation?.locationName,
                                                    pricePerDay: booking.car.pricePerDay,
                                                    date: booking.pickUpDate,
                                                }}
                                            />
                                        </div>
                                    ))
                                ) : (
                                    <p>No bookings available for this status.</p>
                                )}
                            </div>
                        </CustomTabPanel>
                    ))}
                </Box>
            </div>
        </div>
    );
}