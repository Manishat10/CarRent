import { useEffect, useState } from "react";
import { CarCardT } from "../types/car/car";
import CarCard from "../components/car/Card";
import { Button } from "../components/Button";
import { useNavigate } from "react-router";
import AboutUs from "../components/About";
import FAQComponent from "../components/FAQs";
import FilteringComponent, { FilterRequest } from "../components/filteringOption/FilteringComponent";

const MainPage = () => {
    const [cars, setCars] = useState<CarCardT[]>([]);
    const [filterRequest, setFilterRequest] = useState<FilterRequest>({});
    const [isLoading, setIsLoading] = useState<boolean>(false);

    useEffect(() => {
        console.log("Filter Request", filterRequest);
    });

    const navigate = useNavigate();
    async function fetchData() {
        const reqData = {
            "page": 1,
            "size": 4
        };
        const response = await fetch("https://demodata-9bjf.onrender.com/api/v1/cars/popular", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(reqData)
        });
        setIsLoading(true);
        const data = await response.json();
        setCars(data.content);
        setIsLoading(false);
    }

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className="bg-[#FFFBF3] p-3 space-y-12">
            <div className="p-8 sm:p-4 flex flex-col gap-4">
                <FilteringComponent setFilterRequest={setFilterRequest} />
                <h1 className="text-[22px] font-normal text-gray-medium">(POPULAR CARS)</h1>
                <div className="grid grid-cols-4 gap-x-3 gap-y-4 sm:grid-cols-6 sm:gap-x-3 md:grid-cols-12 md:gap-x-3 xl:grid-cols-12 xl:gap-x-4">
                    {isLoading && <span>Loading...</span>}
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
                <AboutUs />
                <FAQComponent />
            </div>
        </div>
    );
};

export default MainPage;