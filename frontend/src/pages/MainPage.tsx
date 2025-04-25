import { useEffect, useState } from "react";
import { CarCardT } from "../types/car/car";
import CarCard from "../components/car/Card";
import { Button } from "../components/Button";
import { useNavigate } from "react-router";
import AboutUs from "../components/About";
import FAQComponent from "../components/FAQs";
import Footer from "../components/Footer";
import Header from "../common/Header/Header";
import { useSelector } from "react-redux";
import { RootState } from "../store";
interface MainPageProps {
    role: string;
}
import FilteringComponent, { FilterRequest } from "../components/filteringOption/FilteringComponent";
interface MainPageProps {
    role: string;
}

const MainPage = ({ role }: MainPageProps) => {
    const [cars, setCars] = useState<CarCardT[]>([]);
    const [filterRequest, setFilterRequest] = useState<FilterRequest>({})
    useEffect(() => {
        console.log(filterRequest)
    })
    const navigate = useNavigate();
    const name = "John Doe";  // Example user name (you can fetch this from Redux)
    const email = "johndoe@example.com";  // Example user email (fetch from Redux)
    async function fetchData() {
        const response = await fetch("https://hackend.in/api/v1/cars/popular", {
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

    //added by feature/EPMEDAI-16580
    const useremail = localStorage.getItem('email')
    const username=localStorage.getItem('name');
    
    
    const user = useSelector((state: RootState) => state.user.user);
    console.log(user);
    return (
    
        <div className=" m-8 bg-[#FFFBF3] p-3 space-y-12">
            {/* header */}
            <Header name={username} email={useremail}/>
            <div className="p-8 sm:p-1 flex flex-col gap-4">
                <FilteringComponent setFilterRequest={setFilterRequest} />
                <h1 className="text-[22px] font-normal text-gray-medium">(POPULAR CARS)</h1>

                {/* <div className="grid grid-cols-4 gap-x-3 gap-y-4 sm:grid-cols-6 sm:gap-x-3 md:grid-cols-12 md:gap-x-3 xl:grid-cols-12 xl:gap-x-4">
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
                </div> */}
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