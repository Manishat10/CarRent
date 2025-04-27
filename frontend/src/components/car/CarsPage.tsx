import { useEffect, useState, useCallback } from "react";
import { CarCardT } from "../../types/car/car";
import CarCard from "./Card";
import FilteringComponent, { FilterRequest } from "../filteringOption/FilteringComponent";
import { useNavigate, useLocation } from "react-router-dom";
import Pagination from "../Selection/Pagination";
import { log } from "console";

const CarsPage: React.FC = () => {
    const location = useLocation();
    const initialFilters = location.state?.filterRequest || {};
    
    const [allCars, setAllCars] = useState<CarCardT[]>([]);
    const [filteredCars, setFilteredCars] = useState<CarCardT[]>([]);
    const [filterRequest, setFilterRequest] = useState<FilterRequest>(initialFilters);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [pageSize, setPageSize] = useState<number>(8);
    const [totalPages, setTotalPages] = useState<number>(1);
    const [totalElements, setTotalElements] = useState<number>(0);
    const navigate = useNavigate();

    // Function to fetch all cars
    const fetchAllCars = async (): Promise<void> => {
        try {
            setIsLoading(true);
            setError(null);
            
            console.log("Fetching all cars...");
            
            // Use mock data directly instead of API call
            useMockData();
            
        } catch (error) {
            console.error("Error fetching all cars:", error);
            setError(error instanceof Error ? error.message : "An unknown error occurred");
            useMockData();
        } finally {
            setIsLoading(false);
        }
    };

    // Update pagination based on filtered results
    const updatePagination = (cars: CarCardT[], newCurrentPage?: number): void => {
        const totalItems = cars.length;
        const pages = Math.ceil(totalItems / pageSize);
        setTotalElements(totalItems);
        setTotalPages(Math.max(1, pages));
        
        // Use the newCurrentPage parameter if provided, otherwise use currentPage state
        const pageToUse = newCurrentPage !== undefined ? newCurrentPage : currentPage;
        
        // Ensure current page is valid
        const validPage = pageToUse > pages && pages > 0 ? 1 : pageToUse;
        if (validPage !== currentPage) {
            setCurrentPage(validPage);
        }
        
        // Get current page of cars
        const startIndex = (validPage - 1) * pageSize;
        const endIndex = startIndex + pageSize;
        setFilteredCars(cars.slice(startIndex, endIndex));
        console.log(validPage, pages);
    };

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
        console.log("Filter change received:", newFilters);
        setFilterRequest(newFilters);
        
        // Always use client-side filtering for reliable results
        const filtered = applyClientSideFilters(allCars, newFilters);
        updatePagination(filtered);
        
    }, [allCars, applyClientSideFilters]);

    // Handle page change
    const handlePageChange = (page: number): void => {
        setCurrentPage(page);
        window.scrollTo(0, 0);
        
        // For client-side filtering, just update the page
        const startIndex = (page - 1) * pageSize;
        const endIndex = startIndex + pageSize;
        const filtered = applyClientSideFilters(allCars, filterRequest);
        setFilteredCars(filtered.slice(startIndex, endIndex));
    };

    // Clear all filters
    const clearFilters = (): void => {
        setFilterRequest({});
        setCurrentPage(1);
        updatePagination(allCars);
    };

    // Use mock data as fallback
    const useMockData = (): void => {
        console.log("Using mock data");
        const mockCars: CarCardT[] = [
            {
                carId: "1",
                model: "Audi A6 Quattro 2023",
                imageUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop",
                status: "Available",
                location: "NYC",
                category: "Passenger car",
                gearBoxType: "Automatic",
                fuelType: "Gasoline",
                carRating: 4.8,
                pricePerDay: 180,
            },
            {
                carId: "2",
                model: "Nissan Z 2024",
                imageUrl: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=2070&auto=format&fit=crop",
                status: "Available",
                location: "NYC",
                category: "Passenger car",
                gearBoxType: "Automatic",
                fuelType: "Gasoline",
                carRating: 4.8,
                pricePerDay: 550,
            },
            {
                carId: "3",
                model: "Jeep Wrangler 2020",
                imageUrl: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=2070&auto=format&fit=crop",
                status: "Available",
                location: "LAX",
                category: "SUV",
                gearBoxType: "Manual",
                fuelType: "Diesel",
                carRating: 4.8,
                pricePerDay: 220,
            },
            {
                carId: "4",
                model: "Ford Focus 2019",
                imageUrl: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop",
                status: "Available",
                location: "LAX",
                category: "Passenger car",
                gearBoxType: "Manual",
                fuelType: "Gasoline",
                carRating: 4.8,
                pricePerDay: 110,
            },
            {
                carId: "5",
                model: "Tesla Model 3 2023",
                imageUrl: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=80&w=2071&auto=format&fit=crop",
                status: "Available",
                location: "NYC",
                category: "Passenger car",
                gearBoxType: "Automatic",
                fuelType: "Electric",
                carRating: 4.9,
                pricePerDay: 300,
            },
            {
                carId: "6",
                model: "Toyota Prius 2022",
                imageUrl: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=2064&auto=format&fit=crop",
                status: "Available",
                location: "LAX",
                category: "Passenger car",
                gearBoxType: "Automatic",
                fuelType: "Hybrid",
                carRating: 4.6,
                pricePerDay: 150,
            },
            {
                carId: "7",
                model: "Range Rover 2023",
                imageUrl: "https://images.unsplash.com/photo-1550355291-bbee04a92027?q=80&w=2036&auto=format&fit=crop",
                status: "Available",
                location: "NYC",
                category: "SUV",
                gearBoxType: "Automatic",
                fuelType: "Gasoline",
                carRating: 4.9,
                pricePerDay: 450,
            },
            {
                carId: "8",
                model: "Mercedes E-Class 2022",
                imageUrl: "https://images.unsplash.com/photo-1617654112368-307b8c998f06?q=80&w=2070&auto=format&fit=crop",
                status: "Available",
                location: "LAX",
                category: "Luxury",
                gearBoxType: "Automatic",
                fuelType: "Gasoline",
                carRating: 4.8,
                pricePerDay: 380,
            },
            {
                carId: "9",
                model: "Mercedes E-Class 2022",
                imageUrl: "https://images.unsplash.com/photo-1617654112368-307b8c998f06?q=80&w=2070&auto=format&fit=crop",
                status: "Available",
                location: "LAX",
                category: "Luxury",
                gearBoxType: "Automatic",
                fuelType: "Gasoline",
                carRating: 4.8,
                pricePerDay: 380,
            },
            {
                carId: "10",
                model: "Mercedes E-Class 2022",
                imageUrl: "https://images.unsplash.com/photo-1617654112368-307b8c998f06?q=80&w=2070&auto=format&fit=crop",
                status: "Available",
                location: "LAX",
                category: "Luxury",
                gearBoxType: "Automatic",
                fuelType: "Gasoline",
                carRating: 4.8,
                pricePerDay: 380,
            },
            {
                carId: "11",
                model: "Mercedes E-Class 2022",
                imageUrl: "https://images.unsplash.com/photo-1617654112368-307b8c998f06?q=80&w=2070&auto=format&fit=crop",
                status: "Available",
                location: "LAX",
                category: "Luxury",
                gearBoxType: "Automatic",
                fuelType: "Gasoline",
                carRating: 4.8,
                pricePerDay: 380,
            },
            {
                carId: "12",
                model: "Mercedes E-Class 2022",
                imageUrl: "https://images.unsplash.com/photo-1617654112368-307b8c998f06?q=80&w=2070&auto=format&fit=crop",
                status: "Available",
                location: "LAX",
                category: "Luxury",
                gearBoxType: "Automatic",
                fuelType: "Gasoline",
                carRating: 4.8,
                pricePerDay: 380,
            },
            {
                carId: "13",
                model: "Mercedes E-Class 2022",
                imageUrl: "https://images.unsplash.com/photo-1617654112368-307b8c998f06?q=80&w=2070&auto=format&fit=crop",
                status: "Available",
                location: "LAX",
                category: "Luxury",
                gearBoxType: "Automatic",
                fuelType: "Gasoline",
                carRating: 4.8,
                pricePerDay: 380,
            },

        ];
        
        setAllCars(mockCars);
        
        // Apply any existing filters to the mock data
        if (Object.keys(filterRequest).length > 0) {
            const filtered = applyClientSideFilters(mockCars, filterRequest);
            updatePagination(filtered);
        } else {
            setFilteredCars(mockCars.slice(0, pageSize));
            setTotalElements(mockCars.length);
            setTotalPages(Math.ceil(mockCars.length / pageSize));
        }
        
        setIsLoading(false);
        setError(null);
    };

    // Apply initial filters if they exist
    useEffect(() => {
        fetchAllCars();
    }, []);

    // Apply filters when filterRequest changes
    useEffect(() => {
        if (allCars.length > 0 && Object.keys(filterRequest).length > 0) {
            console.log("Applying filters to cars:", filterRequest);
            const filtered = applyClientSideFilters(allCars, filterRequest);
            updatePagination(filtered);
        }
    }, [filterRequest, allCars, applyClientSideFilters]);

    return (
        <div className="m-2 bg-[#FFFBF3] p-4 space-y-12">
            <button 
                onClick={() => navigate(-1)} 
                className="text-blue-600 font-medium flex items-center gap-1"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path fillRule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
                </svg>
                Back to Home
            </button>
            
            <div className="p-8 sm:p-1 flex flex-col gap-4">
                <FilteringComponent 
                    setFilterRequest={handleFilterChange} 
                    initialFilters={initialFilters}
                />
                
                {isLoading && (
                    <div className="text-center py-8">
                        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent"></div>
                        <p className="mt-2">Loading cars...</p>
                    </div>
                )}
                
                {error && (
                    <div className="text-red-500 text-center py-4 bg-red-50 border border-red-200 rounded-md">
                        <p>Error: {error}</p>
                        <div className="mt-2 flex justify-center gap-4">
                            <button 
                                onClick={() => fetchAllCars()} 
                                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                            >
                                Try Again
                            </button>
                        </div>
                    </div>
                )}
                
                {!isLoading && !error && filteredCars.length === 0 && (
                    <div className="text-center py-8 bg-yellow-50 border border-yellow-200 rounded-md">
                        <p className="text-yellow-700 text-lg font-medium">No cars found matching your criteria.</p>
                    </div>
                )}
                
                {!isLoading && !error && filteredCars.length > 0 && (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                            {filteredCars.map((car) => (
                                <div key={car.carId}>
                                    <CarCard
                                        imageUrl={car.imageUrl}
                                        status={car.status}
                                        name={car.model}
                                        location={car.location}
                                        rating={car.carRating}
                                        pricePerDay={car.pricePerDay}
                                        onBook={() => console.log(`Booking ${car.carId}`)}
                                        onViewDetails={() => console.log(`Viewing details for ${car.model}`)}
                                    />
                                </div>
                            ))}
                        </div>
                        
                        {/* Show results count */}
                        <div className="text-sm text-gray-500 mt-4">
                            Showing {filteredCars.length} of {totalElements} cars
                        </div>
                        
                        {/* Pagination component */}
                        {totalPages > 1 && (
                            <Pagination 
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={handlePageChange}
                            />
                        )}
                    </>
                )}
                
                {/* Debug panel - only in development
                {process.env.NODE_ENV !== 'production' && (
                    <div className="mt-8 p-4 border border-gray-200 rounded-md bg-gray-50">
                        <h3 className="font-medium mb-2">Debug Information</h3>
                        <pre className="text-xs overflow-auto max-h-40">
                            {JSON.stringify({
                                filterRequest,
                                currentPage,
                                pageSize,
                                totalPages,
                                totalElements,
                                carsCount: filteredCars.length,
                                allCarsCount: allCars.length
                            }, null, 2)}
                        </pre>
                        <div className="mt-2">
                            <button 
                                onClick={() => console.log("Filter Request:", filterRequest)} 
                                className="text-xs text-blue-600 hover:underline mr-4"
                            >
                                Log Filters to Console
                            </button>
                        </div>
                    </div>
                )} */}
            </div>
        </div>
    );
};

export default CarsPage;















