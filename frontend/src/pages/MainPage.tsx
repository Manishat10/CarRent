import { useEffect, useState } from "react";
import { CarCardT } from "../types/car/car";
import CarCard from "../components/car/Card";
import { Button } from "../components/Button";
import { useNavigate } from "react-router";
import AboutUs from "../components/About";
import FAQComponent from "../components/FAQs";
import { cars as popularCars } from "../assets/JSON/MainPg.json";
import FilteringComponent, { FilterRequest } from "../components/filteringOption/FilteringComponent";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import Footer from "../components/Footer";

const MainPage = ({ role = "Visitor" }: { role?: string }) => {
    const [cars, setCars] = useState<CarCardT[]>([]);
    const [filterRequest, setFilterRequest] = useState<FilterRequest>({});
    useEffect(() => {
        console.log(filterRequest);
    });
    const navigate = useNavigate();

    function getPopularCars() {
        setCars(popularCars.map((c) => ({
            carId: c.carId,
            carRating: Number(c.carRating),
            imageUrl: c.images[0],
            location: c.location,
            model: c.model,
            pricePerDay: Number(c.pricePerDay),
            serviceRating: c.serviceRating,
            status: c.status,
        })).sort((a, b) => b.carRating - a.carRating).slice(0, 4));
    }

    useEffect(() => {
        getPopularCars();
    }, []);
    const user = useSelector((state: RootState) => state.user.user);
    console.log(user);
    return (

        <div className=" m-8 bg-[#FFFBF3] p-3 space-y-12">
            {/* header */}
            <div className="p-8 sm:p-1 flex flex-col gap-4">
                <FilteringComponent setFilterRequest={setFilterRequest} />
                <h1 className="text-[22px] font-normal text-gray-medium">(POPULAR CARS)</h1>

                <div className="grid grid-cols-4 gap-x-3 gap-y-4 sm:grid-cols-6 sm:gap-x-3 md:grid-cols-12 md:gap-x-3 xl:grid-cols-12 xl:gap-x-4">
                    {cars?.map((car) => (
                        <div
                            key={car.carId}
                            className="col-span-4 sm:col-span-3 md:col-span-4 xl:col-span-3">
                            <CarCard
                                imageUrl={car.imageUrl}
                                status={car.status}
                                name={car.model}
                                location={car.location}
                                rating={car.carRating}
                                pricePerDay={car.pricePerDay}
                                onBook={() => alert(`Booking ${car.carId}`)}
                                onViewDetails={() => console.log(`Viewing details for ${car.model}`)}
                            />
                        </div>
                    ))}
                </div>
                <Button variant="link" className="font-semibold text-sm ml-auto" onClick={() => navigate("/cars")}>
                    View all cars
                </Button>
            </div>

            {/*About us */}
            <AboutUs />
            {/*FAQ component */}
            <FAQComponent />
            {/*Footer component */}
            <Footer role={role} />
        </div>
    );
};

export default MainPage;