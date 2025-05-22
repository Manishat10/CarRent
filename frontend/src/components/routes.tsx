import { Routes, Route, useLocation } from "react-router";
import Login from "../pages/Login/Login";
import Registration from "../pages/Registration/Registration";
import MainLayout from "../layouts/main";
import MainPage from "../pages/MainPage";
import Support from "../pages/dummy pages/Support";
import AdminPage from "../pages/AdminPage";
import Booking_Status from "../pages/my booking/Booking_Status";
import CarBookingsPage from "../pages/cars/bookings/page";
import { useLayoutEffect } from "react";
import AuthLayout from "../layouts/AuthLayout";
import ErrorPage from "../pages/ErrorPage/ErrorPage";

import Profile from "../pages/Profile/Profile";
import BookingModification from "../pages/my booking/bookingModification";

const AppRoutes = () => {
    const location = useLocation();

    useLayoutEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }, [location.pathname]);

    return (
        <>
            <Routes>
                <Route element={<AuthLayout />} errorElement={<ErrorPage />}>
                    <Route path="/login" element={<Login />} />
                    <Route path="/registration" element={<Registration />} />
                </Route>
                <Route element={<MainLayout />} errorElement={<ErrorPage />}>
                    <Route path="/" element={<MainPage />} />
                    <Route path="/support" element={<Support />} />
                    <Route path="/mybookings" element={<Booking_Status />} />
                    <Route path="/admin" element={<AdminPage />} />
                    <Route path="/cars/booking" element={<CarBookingsPage />} />
                    <Route path="/cars" element={<MainPage />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/edit" element={<BookingModification />} />
                </Route>
                <Route path="*" element={<ErrorPage />} />
            </Routes>
        </>
    );
};

export default AppRoutes;