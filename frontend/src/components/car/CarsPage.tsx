import { useEffect, useState, useCallback } from "react";
import { CarCardT } from "../../types/car/car";
import CarCard from "./Card";
import { FilterRequest } from "../filteringOption/FilteringComponent";
import Pagination from "../Selection/Pagination";

// Define interfaces for API response types
interface ApiCarLocation {
  $oid: string;
}

interface ApiCar {
  _id: { $oid: string } | string;
  model: string;
  category: string;
  pricePerDay: number;
  status: string;
  gearBoxType: string;
  fuelType: string;
  images: string[];
  engineCapacity: string;
  fuelConsumption: string;
  passengerCapacity: number;
  climateControl: string;
  carRating: number;
  serviceRating: number;
  location: ApiCarLocation | string;
}

interface ApiResponse {
  content: ApiCar[];
  totalElements: number;
  totalPages: number;
  currentPage: number;
  size: number;
}

const CarsPage = ({ filter }: { filter: FilterRequest }) => {
    const [filteredCars, setFilteredCars] = useState<CarCardT[]>([]);
    const [filterRequest, setFilterRequest] = useState<FilterRequest>(filter);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [totalPages, setTotalPages] = useState<number>(1);
    const [totalElements, setTotalElements] = useState<number>(0);
    const pageSize = 8;
    
    // Get selected locations from localStorage
    const [selectedPickupLocation, setSelectedPickupLocation] = useState<string | null>(
        localStorage.getItem('selectedPickupLocation')
    );
    const [selectedDropoffLocation, setSelectedDropoffLocation] = useState<string | null>(
        localStorage.getItem('selectedDropoffLocation')
    );
    
    // Update selected locations when component mounts or filter changes
    useEffect(() => {
        const storedPickupLocation = localStorage.getItem('selectedPickupLocation');
        const storedDropoffLocation = localStorage.getItem('selectedDropoffLocation');
        
        setSelectedPickupLocation(storedPickupLocation);
        setSelectedDropoffLocation(storedDropoffLocation);
    }, [filter]);

    // Function to build query string from filter request
    const buildQueryString = useCallback((filters: FilterRequest): string => {
        const params = new URLSearchParams();

        if (filters.pickupLocationId) params.append("pickupLocationId", filters.pickupLocationId);
        if (filters.dropOffLocationId) params.append("dropOffLocationId", filters.dropOffLocationId);

        // Format dates for API if they exist
        if (filters.pickupDateTime) {
            const pickupDate = new Date(filters.pickupDateTime);
            params.append("pickupDateTime", pickupDate.toISOString());
        }

        if (filters.dropOffDateTime) {
            const dropOffDate = new Date(filters.dropOffDateTime);
            params.append("dropOffDateTime", dropOffDate.toISOString());
        }

        if (filters.category) params.append("category", filters.category);
        if (filters.gearBoxType) params.append("gearBoxType", filters.gearBoxType);
        if (filters.fuelType) params.append("fuelType", filters.fuelType);
        if (filters.minPrice) params.append("minPrice", filters.minPrice.toString());
        if (filters.maxPrice) params.append("maxPrice", filters.maxPrice.toString());

        // Always include pagination parameters
        params.append("page", (filters.page || currentPage).toString());
        params.append("size", (filters.size || pageSize).toString());

        return params.toString();
    }, [currentPage, pageSize]);

    // Function to safely get the first image URL from an array
    const getFirstImageUrl = (car: ApiCar): string => {
        // Debug the car object and its images
        console.log(`Processing images for car: ${car.model}`);
        console.log("Car object:", JSON.stringify(car, null, 2));
        
        // Check if images exists and is an array
        if (!car.images) {
            console.warn(`No images property found for car: ${car.model}`);
            return "https://via.placeholder.com/300x200?text=No+Image";
        }
        
        if (!Array.isArray(car.images)) {
            console.warn(`Images is not an array for car: ${car.model}, it is: ${typeof car.images}`);
            return "https://via.placeholder.com/300x200?text=No+Image";
        }
        
        if (car.images.length === 0) {
            console.warn(`Empty images array for car: ${car.model}`);
            return "https://via.placeholder.com/300x200?text=No+Image";
        }
        
        // Return the first image URL and log it
        const imageUrl = car.images[0];
        console.log(`Selected image URL for ${car.model}: ${imageUrl}`);
        return imageUrl;
    };

    // Function to map API response to frontend car model
    const mapApiResponseToCars = useCallback((apiCars: ApiCar[]): CarCardT[] => {
        return apiCars.map(car => {
            // Extract the location ID from the car object
            let locationId: string;
            
            if (typeof car.location === 'string') {
                locationId = car.location;
            } else if (car.location && '$oid' in car.location) {
                locationId = car.location.$oid;
            } else {
                locationId = '';
            }
            
            // Use the selected location from the filter if available
            let locationName: string;
            
            // If we have a pickup location filter and this car matches that location
            if (filterRequest.pickupLocationId && locationId === filterRequest.pickupLocationId && selectedPickupLocation) {
                locationName = selectedPickupLocation;
            } 
            // If we have a dropoff location filter and this car matches that location
            else if (filterRequest.dropOffLocationId && locationId === filterRequest.dropOffLocationId && selectedDropoffLocation) {
                locationName = selectedDropoffLocation;
            }
            // Otherwise use a default location name
            else {
                locationName = "Car Location";
            }

            // Extract car ID
            let carId: string;
            if (typeof car._id === 'string') {
                carId = car._id;
            } else if (car._id && '$oid' in car._id) {
                carId = car._id.$oid;
            } else {
                carId = '';
            }
            
            // Get the image URL with extensive error handling
            const imageUrl = getFirstImageUrl(car);

            return {
                carId: carId,
                model: car.model || '',
                imageUrl: imageUrl,
                status: car.status || "Available",
                location: locationName,
                pricePerDay: car.pricePerDay || 0,
                carRating: car.carRating || 0,
                category: car.category || "",
                gearBoxType: car.gearBoxType || "",
                fuelType: car.fuelType || ""
            };
        });
    }, [filterRequest.pickupLocationId, filterRequest.dropOffLocationId, selectedPickupLocation, selectedDropoffLocation]);

    // Function to fetch cars from API with filters
    const fetchCars = useCallback(async (filters: FilterRequest, page: number = 1): Promise<void> => {
        try {
            setIsLoading(true);
            setError(null);

            // Update the filter with the current page
            const updatedFilters = { ...filters, page };
            const queryString = buildQueryString(updatedFilters);

            console.log(`Fetching cars with filters: ${queryString}`);

            const response = await fetch(`https://0fxaql37dc.execute-api.eu-north-1.amazonaws.com/dev/cars?${queryString}`);

            if (!response.ok) {
                throw new Error(`API request failed with status ${response.status}`);
            }

            // Get the raw text first for debugging
            const responseText = await response.text();
            console.log("Raw API Response:", responseText);
            
            // Parse the JSON
            let data: ApiResponse;
            try {
                data = JSON.parse(responseText) as ApiResponse;
            } catch (parseError) {
                console.error("Error parsing API response:", parseError);
                throw new Error("Failed to parse API response");
            }
            
            // Check if content exists and has items
            if (!data.content || !Array.isArray(data.content) || data.content.length === 0) {
                console.warn("API returned empty content array");
                setFilteredCars([]);
                setTotalElements(0);
                setTotalPages(1);
                return;
            }

            // Map API response to our car model
            const cars = mapApiResponseToCars(data.content);

            setFilteredCars(cars);
            setTotalElements(data.totalElements || 0);
            setTotalPages(data.totalPages || 1);
            setCurrentPage(data.currentPage || 1);

        } catch (error) {
            console.error("Error fetching cars:", error);
            setError(error instanceof Error ? error.message : "An unknown error occurred");

            // Clear cars and set empty state when API fails
            setFilteredCars([]);
            setTotalElements(0);
            setTotalPages(1);
        } finally {
            setIsLoading(false);
        }
    }, [buildQueryString, mapApiResponseToCars]);

    // Handle filter changes
    const handleFilterChange = useCallback((newFilters: FilterRequest): void => {
        console.log("Filter change received:", newFilters);
        setFilterRequest(newFilters);

        // Reset to page 1 when filters change
        fetchCars(newFilters, 1);
    }, [fetchCars]);

    // Apply initial filters
    useEffect(() => {
        handleFilterChange(filter);
    }, [filter, handleFilterChange]);

    // Handle page change
    const handlePageChange = (page: number): void => {
        setCurrentPage(page);
        window.scrollTo(0, 0);

        // Fetch the new page of data
        fetchCars(filterRequest, page);
    };

    return (
        <div className="m-2 bg-[#FFFBF3] p-4 space-y-12">
            <div className="p-8 sm:p-1 flex flex-col gap-4">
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
                                onClick={() => fetchCars(filterRequest, currentPage)}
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
                                        carID={car.carId}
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
            </div>
        </div>
    );
};

export default CarsPage;