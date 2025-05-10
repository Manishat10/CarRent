import { useCallback, useEffect, useState } from "react";
import { CarApiResponse, CarCardT } from "../types/car/car";
import CarCard from "../components/car/Card";
import { Button } from "../components/Button";
import { useLocation, useNavigate } from "react-router";
import AboutUs from "../components/About";
import FAQComponent from "../components/FAQs";
import FilteringComponent, { FilterRequest } from "../components/filteringOption/FilteringComponent";
import CarsPage from "../components/car/CarsPage";
import HotelMap from "../components/Location";
import { ApiEndPointURL } from "../main";
import CarCardSkeleton from "../components/skeletons/CarCardSkeleton";

const MainPage = () => {
    const [filteredCars, setFilteredCars] = useState<CarCardT[]>([]);
    const location = useLocation();
    const initialFilters = location.state?.filterRequest || {};
    const [filterRequest, setFilterRequest] = useState<FilterRequest>(initialFilters);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const navigate = useNavigate();

    useEffect(() => {
        console.log("Filter Request", filterRequest);
    });

    const getPageSize = () => {
        if (window.innerWidth >= 1536) return 5; // 2xl
        if (window.innerWidth >= 1280) return 4; // xl
        if (window.innerWidth >= 1024) return 3; // lg
        if (window.innerWidth >= 640) return 2;  // sm
        return 4;
    };

    const fetchData = useCallback(async () => {
        const reqData = {
            "page": 1,
            "size": getPageSize()
        };
        const response = await fetch(`${ApiEndPointURL}/cars/popular?size=${reqData.size}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            },
        });
        setIsLoading(true);
        const data = await response.json();
        setFilteredCars(data.content?.map((car: CarApiResponse): CarCardT => ({
            ...car,
            location: car?.location?.locationName,
        })));
        setIsLoading(false);
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    // Client-side filtering function with more flexible matching
    const applyClientSideFilters = useCallback((cars: CarCardT[], filters: FilterRequest): CarCardT[] => {
        console.log("Applying client-side filters:", filters);
        console.log("Cars before filtering:", cars.length);

        // If no filters or empty filter object, return all cars
        if (!filters || Object.keys(filters).length === 0) {
            return cars;
        }

        const filtered = cars.filter(car => {
            // Match pickup location (case insensitive)
            if (filters.pickupLocationId && car.location &&
                car.location.toLowerCase() !== filters.pickupLocationId.toLowerCase()) {
                return false;
            }

            // Match category (car type) - case insensitive partial match
            if (filters.category && car.category &&
                !car.category.toLowerCase().includes(filters.category.toLowerCase())) {
                return false;
            }

            // Match gearbox type - case insensitive partial match
            if (filters.gearBoxType && car.gearBoxType &&
                !car.gearBoxType.toLowerCase().includes(filters.gearBoxType.toLowerCase())) {
                return false;
            }

            // Match fuel type - case insensitive partial match
            if (filters.fuelType && car.fuelType &&
                !car.fuelType.toLowerCase().includes(filters.fuelType.toLowerCase())) {
                return false;
            }

            // Match price range
            if (filters.minPrice && car.pricePerDay < filters.minPrice) {
                return false;
            }
            if (filters.maxPrice && car.pricePerDay > filters.maxPrice) {
                return false;
            }

            // If all filters pass, include the car
            return true;
        });

        console.log("Cars after filtering:", filtered.length);
        return filtered;
    }, []);

    // Handle filter changes
    const handleFilterChange = useCallback((newFilters: FilterRequest): void => {
        setFilterRequest(newFilters);
        const filtered = applyClientSideFilters(filteredCars, newFilters);
        setFilteredCars(filtered);

    }, [filteredCars, applyClientSideFilters]);

    const MainContent = () => (
        <div className="space-y-12">
            <div className="space-y-6">
                <h1 className="text-[22px] font-normal text-gray-medium">(POPULAR CARS)</h1>
                <div className="carCards grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
                    {isLoading ? (
                        <>
                            {Array.from({ length: getPageSize() }, (_, index) => (
                                <CarCardSkeleton key={index} />
                            ))}
                        </>
                    ) : (
                        filteredCars.slice(0, getPageSize())?.map((car) => (
                            <CarCard
                                key={car.carId}
                                carID={car.carId}
                                imageUrl={car.imageUrl}
                                status={car.status}
                                name={car.model}
                                location={car.location}
                                rating={car.carRating}
                                pricePerDay={car.pricePerDay}
                                onViewDetails={() => console.log(`Viewing details for ${car.model}`)}
                            />
                        ))
                    )}
                </div>
                <div className="flex justify-end">
                    <Button
                        variant="link"
                        type="button"
                        className="font-semibold text-sm"
                        onClick={() => {
                            navigate("/cars");
                            setFilterRequest(initialFilters);
                        }}
                    >
                        View all cars
                    </Button>
                </div>
            </div>

            <div className="space-y-12">
                <HotelMap />
                <AboutUs />
                <FAQComponent />
            </div>
        </div>
    );
    const isMainPage = location.pathname === "/";
    return (<>
        <div className="bg-[#FFFBF3] p-8">
            <div className="space-y-12">
                <FilteringComponent
                    setFilterRequest={handleFilterChange}
                    initialFilters={initialFilters}
                />
                {isMainPage ? <MainContent /> : <CarsPage filter={filterRequest} />}
            </div>
        </div>
    </>);
};

export default MainPage;