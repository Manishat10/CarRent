import { Routes, Route, useLocation } from "react-router";
import Login from "../pages/Login/Login";
import Registration from "../pages/Registration/Registration";
import MainLayout from "../layouts/main";
import MainPage from "../pages/MainPage";
import Support from "../pages/dummy pages/Support";
import Admin from "../pages/dummy pages/Admin";
import Booking_Status from "../pages/my booking/Booking_Status";
// import AdminPage from "../pages/AdminPage";
import CarBookingsPage from "../pages/cars/bookings/page";
import { useLayoutEffect } from "react";
import AuthLayout from "../layouts/AuthLayout";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import Profile from "../pages/Profile/Profile";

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
                    <Route path="/admin" element={<Admin />} />
                    <Route path="/mybookings" element={<Booking_Status />} />
                    {/* <Route path="/admin" element={<AdminPage />} /> */}
                    <Route path="/mybooking" element={<Booking_Status />} />
                    <Route path="/cars/booking" element={<CarBookingsPage />} />
                    <Route path="/cars" element={<MainPage />} />
                    <Route path="/profile" element={<Profile />} />
                </Route>
                <Route path="*" element={<ErrorPage />} />
            </Routes>
        </>
    );
};

export default AppRoutes;