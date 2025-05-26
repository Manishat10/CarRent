/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useCallback, useEffect, useState } from "react";
import { fetchBookings } from "./fetchBookings";
import { Box, Tabs, Tab, useMediaQuery, useTheme } from "@mui/material";
import My_booking_card from "./My_booking_card";
import { RootState } from "../../store";
import { useSelector } from "react-redux";
import { CustomTabPanel } from "./customTabPanel";
import { useNavigate } from "react-router";

interface RawBooking {
    _id: string;
    bookingID: string;
    bookingStatus: string;
    carImageUrl: string;
    carModel: string;
    orderDetails: string;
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
    const [isLoading, setIsLoading] = useState(false);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
    const isAuth = useSelector((state: RootState) => state.user.isAuth);
    const navigate = useNavigate();

    useEffect(() => {
        if (!isAuth) {
            navigate("/login");
        }
    }, [isAuth, navigate]);

    const statusMap = [
        "all booking",
        "reserved",
        "service started",
        "service provided",
        "booking finished",
        "cancelled"
    ];
    const userId = useSelector((state: RootState) => state.user.user?.userId) || "unknown";

    const getFilteredBookings = useCallback(async (status: string) => {
        try {
            const token = localStorage.getItem("token");
            if (!token) {
                navigate("/login");
                return;
            }
            setIsLoading(true);
            const data = (await fetchBookings(userId, token)).content as RawBooking[];
            if (status === "all booking") {
                setBookings(data);
            } else {
                const statusFiltered = data.filter(b => b.bookingStatus.toLowerCase() === status.toLowerCase());
                setBookings(statusFiltered);
            }
            setIsLoading(false);
        } catch (error) {
            console.error("Error fetching or filtering bookings:", error);
        }
    }, [userId, navigate]);

    const handleChange = async (_event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
        await getFilteredBookings(statusMap[newValue]);
    };

    useEffect(() => {
        getFilteredBookings("all booking");
    }, [getFilteredBookings]);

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

                    {statusMap.map((_status, index) => (
                        <CustomTabPanel value={value} index={index} key={index}>
                            {
                                isLoading ?
                                    <span>Loading...</span>
                                    :
                                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                                        {bookings.length > 0 ? (
                                            bookings.map((booking, idx) => (
                                                <My_booking_card
                                                    booking={{
                                                        id: booking.bookingID,
                                                        userId: userId,
                                                        pickUpDate: "2023-10-01", // Placeholder, replace with actual data
                                                        dropOffDate: "2023-10-05", // Placeholder, replace with actual data
                                                        orderId: booking.bookingID,
                                                        carModel: booking.carModel,
                                                        carImage: booking.carImageUrl,
                                                        status: booking.bookingStatus.toLowerCase(),
                                                        pickUpLocation: "Unknown Pickup",
                                                        dropOffLocation: "Unknown Dropoff",
                                                        pricePerDay: 0,
                                                        date: "2023-10-01", // Placeholder, replace with actual data
                                                        feedback: (booking as any).feedback, // Optional
                                                    }}
                                                    key={idx}
                                                />
                                            ))
                                        ) : (
                                            <p>No bookings available for this status.</p>
                                        )}
                                    </div>
                            }
                        </CustomTabPanel>
                    ))}
                </Box>
            </div>
        </div>
    );
}