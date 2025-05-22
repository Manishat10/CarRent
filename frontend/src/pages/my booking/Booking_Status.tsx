import React, { useEffect, useState } from "react";
import { fetchBookings } from "./fetchBookings";
import { Box, Tabs, Tab, useMediaQuery, useTheme } from "@mui/material";
import My_booking_card from "./My_booking_card";
import { RootState } from "../../store";
import { useSelector } from "react-redux";

interface RawBooking {
    _id: string;
    orderId: string;
    user: string;

    pickUpDate
    : string;
    dropOffDate: string;
    car: {
        model: string;
        images: string[];

        pricePerDay: number;
    };
    status: string;
    bookingDate: string;
    pickUpLocation: {
        locationName: string;
    };
    dropOffLocation: {
        locationName: string;
    };
    pricePerDay: number;
}

interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
}

function CustomTabPanel(props: TabPanelProps) {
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
        "cancelled"
    ];

    // const userId = "633ff4a5f9001fd370d9b12d"
    const userId = useSelector((state: RootState) => state.user.user?.userId) || "unknown";


    const getFilteredBookings = async (status: string) => {
        try {
            const data = await fetchBookings("all booking");
            console.log("All fetched bookings:", data);

            const filtered = data.filter((booking: RawBooking) => String(booking.user) === String(userId));


            console.log("Filtered by userId:", filtered);
            if (status === "all booking") {
                setBookings(filtered);
            } else {
                const statusFiltered = filtered.filter(b => b.status.toLowerCase() === status.toLowerCase());
                console.log("Filtered by status:", statusFiltered);
                setBookings(statusFiltered);
            }
        } catch (error) {
            console.error("Error fetching or filtering bookings:", error);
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
                                                    userId: userId,
                                                    pickUpDate: booking.pickUpDate,
                                                    dropOffDate: booking.dropOffDate,
                                                    orderId: booking.orderId,
                                                    carModel: booking.car?.model || "Unknown Car",
                                                    carImage: booking.car?.images?.[0] || "/default.jpg", // Using the first image
                                                    status: booking.status.toLowerCase(),
                                                    pickUpLocation: booking.pickUpLocation?.locationName || "Unknown Pickup",
                                                    dropOffLocation: booking.dropOffLocation?.locationName || "Unknown Dropoff",
                                                    pricePerDay: booking.car?.pricePerDay || 0,
                                                    date: booking.bookingDate,
                                                    feedback: (booking as any).feedback, // Optional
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