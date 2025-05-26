import { useLocation, useNavigate } from "react-router";
import CarBooking from "../../../components/bookings/CarBooking";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../../store";

const CarBookingsPage = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const isAuth = useSelector((state: RootState) => state.user.isAuth);

    useEffect(() => {
        if (!isAuth) {
            navigate("/login");
        }
        if (state === null) {
            navigate("/cars");
        }
    }, [state, navigate, isAuth]);

    return (
        <>
            <CarBooking
                deposit={state?.pricePerDay * 0.2}
                carID={state?.carID}
                imageUrl={state?.imageUrl}
                location={state?.location}
                onConfirm={() => { }}
                title={state?.name}
                totalPrice={state?.pricePerDay}
            />
        </>
    );
};

export default CarBookingsPage;