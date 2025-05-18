import { Button } from "./Button";
import { useState, useEffect} from "react";
import { useNavigate } from "react-router";
import CarCard from "./car/Card";
import { CarCardT } from "../types/car/car";
function CarProfile(){
    const [cars, setCars] = useState<CarCardT[]>([]);
    const navigate = useNavigate();

    async function fetchData() {
        const response = await fetch("http://localhost:8080/api/v1/cars/popular", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });
        const data = await response.json();
        setCars(data.content.slice(0, 4));
    }

    useEffect(() => {
        fetchData();
    }, []);
    return (
        <div className="flex flex-col gap-4">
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
    );
}
export default CarProfile;
