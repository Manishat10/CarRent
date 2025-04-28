import { useEffect, useState } from "react";
import { CarCardT } from "../types/car/car";
import CarCard from "../components/car/Card";
import { Button } from "../components/Button";
import { useNavigate } from "react-router";
import AboutUs from "../components/About";
import FAQComponent from "../components/FAQs";
import FilteringComponent, { FilterRequest } from "../components/filteringOption/FilteringComponent";

const MainPage = ({ role }: MainPageProps) => {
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
        const response = await fetch("https://demodata-5qcb.onrender.com/api/v1/cars/popular", {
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

        <div className="bg-[#FFFBF3] p-8 space-y-12">
            {/* header */}
            {/* <Header name={username} email={useremail}/> */}
            <div className="p-8 sm:p-1 flex flex-col gap-4">
                <FilteringComponent setFilterRequest={setFilterRequest} />
                <h1 className="text-[22px] font-normal text-gray-medium">(POPULAR CARS)</h1>
                <div className="carCards grid grid-cols-1 gap-y-4 sm:grid-cols-2 sm:gap-x-3 md:grid-cols-4 md:gap-x-4">
                    {cars?.map((car) => (
                        <div
                            id={car.carId}
                            key={car.carId}
                            className="col-span-1 sm:col-span-1 md:col-span-1">
                            <CarCard
                                carID={car.carId}  // Change from onBook to carID
                                imageUrl={car.imageUrl}
                                status={car.status}
                                name={car.model}
                                location={car.location}
                                rating={car.carRating}
                                pricePerDay={car.pricePerDay}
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
            <FAQComponent />
        </div >
    );
};

export default MainPage;