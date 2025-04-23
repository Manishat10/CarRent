import { useEffect, useState } from "react";
import CarCard from "./components/car/Card";
import { CarCardT } from "./types/car/car";
import PersonalInfo from "./components/bookings/PersonalInfo";
import Header from './components/Header/Header';

function App() {

    const [name, setName] = useState(''); 
    const [email, setEmail] = useState(''); 
    const [cars, setCars] = useState<CarCardT[]>([]);

    async function fetchData() {
        const response = await fetch("http://localhost:8080/api/v1/cars/popular", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });
        const data = await response.json();
        setCars(data.content);
    }

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <>  
            <Header name={name} email={email}/> 
            <div className="p-8">
                <h1 className="text-2xl font-bold mb-4">Popular Cars</h1>
                <div className="inline-flex mx-auto flex-wrap gap-x-3 gap-y-4 xl:gap-x-4 overflow-x-auto">
                    {cars?.map((car) => (
                        <CarCard
                            key={car.carId}
                            imageUrl={car.imageUrl}
                            status={car.status}
                            name={car.model}
                            location={car.location}
                            rating={car.carRating}
                            pricePerDay={car.pricePerDay}
                            onBook={() => alert(`Booking ${car.carId}`)}
                            onViewDetails={() => console.log(`Viewing details for ${car.model}`)}
                        />
                    ))}
                </div>
            </div>
        </>
    )
}

export default App;
