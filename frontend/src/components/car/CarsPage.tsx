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
    imageUrl?: string;
    engineCapacity: string;
    fuelConsumption: string;
    passengerCapacity: number;
    climateControl: string;
    carRating: number;
    serviceRating: number;
    location: ApiCarLocation | string;
}

// Updated ApiResponse interface to match the actual API response structure
interface ApiResponse {
    // Use optional properties to handle different response structures
    content?: ApiCar[];
    cars?: ApiCar[];  // Some APIs might return data under 'cars' instead of 'content'
    data?: ApiCar[];  // Some APIs might return data under 'data'
    totalElements?: number;
    totalPages?: number;
    currentPage?: number;
    size?: number;
    // Add any other possible response fields
}

// Fallback images to use if API images fail
const FALLBACK_IMAGES = [
    "https://carsguide-res.cloudinary.com/image/upload/f_auto,fl_lossy,q_auto,t_cg_hero_low/v1/editorial/toyota-corolla-2020-index-1.png",
    "https://www.carscoops.com/wp-content/uploads/2021/06/Honda-Civic-Type-R-1a-1.jpg",
    "https://platform.cstatic-images.com/xlarge/in/v2/stock_photos/f19e3815-e982-460f-986f-2191d7a7f6e6/63b84d38-3c98-44aa-803e-dbb61a8f4c03.png",
    "https://i.gaw.to/vehicles/photos/40/35/403524-2022-honda-civic.jpg"
];

// Location name to ID mapping (for filtering)
const LOCATION_NAME_TO_ID: Record<string, string> = {
    "New York": "6819e5ca72ee8eadbc8c04da",
    "Los Angeles": "6819e5ca72ee8eadbc8c04d9"
};

// Location ID to name mapping (for display)
const LOCATION_ID_TO_NAME: Record<string, string> = {
    "6819e5ca72ee8eadbc8c04da": "New York",
    "6819e5ca72ee8eadbc8c04d9": "Los Angeles"
};

const CarsPage = ({ filter }: { filter: FilterRequest }) => {
    const [filteredCars, setFilteredCars] = useState<CarCardT[]>([]);
    const [filterRequest, setFilterRequest] = useState<FilterRequest>(filter);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [totalPages, setTotalPages] = useState<number>(1);
    const [totalElements, setTotalElements] = useState<number>(0);
    const pageSize = 8;

    // Function to build query string from filter request
    const buildQueryString = useCallback((filters: FilterRequest, pageNum: number): string => {
        const params = new URLSearchParams();

        // Use the correct location IDs for filtering
        if (filters.pickupLocationId) {
            // If the location ID is already in the correct format, use it directly
            params.append("pickupLocationId", filters.pickupLocationId);
        }

        if (filters.dropOffLocationId) {
            // If the location ID is already in the correct format, use it directly
            params.append("dropOffLocationId", filters.dropOffLocationId);
        }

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

        // Always include pagination parameters - use the provided page number
        params.append("page", pageNum.toString());
        params.append("size", pageSize.toString());

        return params.toString();
    }, [pageSize]);

    // Function to map API response to frontend car model
    const mapApiResponseToCars = useCallback((apiCars: ApiCar[]): CarCardT[] => {
        return apiCars.map((car, index) => {
            // Log the entire car object
            console.log(`Raw car object at index ${index}:`, JSON.stringify(car, null, 2));

            // Extract car ID
            let carId: string;

            if (car._id) {
                console.log(`Car _id type: ${typeof car._id}, value:`, car._id);

                // If _id is a string, use it directly
                if (typeof car._id === "string") {
                    carId = car._id;
                    console.log(`Car ID extracted as string: ${carId}`);
                }
                // If _id is an object with $oid property (MongoDB format)
                else if (typeof car._id === "object" && car._id !== null) {
                    console.log("Car _id is an object:", car._id);

                    if ("$oid" in car._id) {
                        carId = car._id.$oid;
                        console.log(`Car ID extracted from $oid: ${carId}`);
                    } else {
                        // Try to stringify and extract
                        const idStr = JSON.stringify(car._id);
                        console.log(`Stringified _id: ${idStr}`);
                        carId = String(car._id);
                        console.log(`Car ID converted to string: ${carId}`);
                    }
                }
                // Fallback
                else {
                    carId = String(car._id);
                    console.log(`Car ID converted to string: ${carId}`);
                }
            } else {
                // If no _id is found, use a fallback
                carId = `car-${index}`;
                console.warn(`No _id found for car at index ${index}, using fallback ID: ${carId}`);
            }

            // Use a fallback image based on the car's index
            const fallbackImageIndex = index % FALLBACK_IMAGES.length;
            const fallbackImage = FALLBACK_IMAGES[fallbackImageIndex];

            // Try to get an image from the car object, but use fallbacks if needed
            let imageUrl;

            // Check for direct imageUrl property first
            if (car.imageUrl && typeof car.imageUrl === "string" && car.imageUrl.trim() !== "") {
                imageUrl = car.imageUrl;
            }
            // Then check the images array
            else if (car.images && Array.isArray(car.images) && car.images.length > 0) {
                // Check if the first image URL is valid
                const firstImage = car.images[0];
                if (firstImage && typeof firstImage === "string" && firstImage.trim() !== "") {
                    imageUrl = firstImage;
                } else {
                    // If car has images array but first image is invalid, use fallback
                    imageUrl = fallbackImage;
                }
            } else {
                // If car has no images array, use fallback
                imageUrl = fallbackImage;
            }

            // Extract location ID
            let locationId: string;
            if (typeof car.location === "string") {
                locationId = car.location;
            } else if (car.location && typeof car.location === "object" && car.location !== null && "$oid" in car.location) {
                locationId = car.location.$oid;
            } else {
                locationId = String(car.location || "");
            }

            // Use the location mapping to get the location name
            const locationName = LOCATION_ID_TO_NAME[locationId] || "Unknown Location";

            // Log the extracted data for debugging
            console.log(`Processed car data: ID=${carId}, Model=${car.model}, Location=${locationName}`);

            return {
                carId: carId,
                model: car.model || "Car Model",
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
    }, []);

    // Function to fetch cars from API with filters
    const fetchCars = useCallback(async (filters: FilterRequest, pageNum: number): Promise<void> => {
        try {
            setIsLoading(true);
            setError(null);

            // Build query string with the specific page number
            const queryString = buildQueryString(filters, pageNum);

            console.log(`Fetching cars for page ${pageNum} with filters:`, filters);
            console.log(`Query string: ${queryString}`);

            // Use the correct API endpoint with query parameters
            const apiUrl = `https://s8klcoa1l8.execute-api.eu-north-1.amazonaws.com/dev/cars?${queryString}`;

            const response = await fetch(apiUrl);

            if (!response.ok) {
                throw new Error(`API request failed with status ${response.status}`);
            }

            const data = await response.json() as ApiResponse;
            console.log("API response:", data);

            // Extract cars array from the response, checking multiple possible fields
            const carsArray = data.content || data.cars || data.data || [];

            // Check if we have valid cars data
            if (!Array.isArray(carsArray) || carsArray.length === 0) {
                console.warn(`API returned empty cars array for page ${pageNum}`);
                if (pageNum > 1) {
                    // If we're on a page beyond the first and get no results,
                    // go back to page 1 as a fallback
                    console.log("Empty results on page > 1, returning to page 1");
                    setCurrentPage(1);
                    fetchCars(filters, 1);
                    return;
                }

                setFilteredCars([]);
                setTotalElements(0);
                setTotalPages(1);
                return;
            }

            // Map API response to our car model
            const cars = mapApiResponseToCars(carsArray);

            // Update state with the new data
            setFilteredCars(cars);
            setTotalElements(data.totalElements || carsArray.length || 0);
            setTotalPages(data.totalPages || 1);

            // Only update currentPage if we got valid results
            // This prevents page state from changing if the API returns an error
            setCurrentPage(data.currentPage || pageNum);

        } catch (error) {
            console.error(`Error fetching cars for page ${pageNum}:`, error);
            setError(error instanceof Error ? error.message : "An unknown error occurred");

        } finally {
            setIsLoading(false);
        }
    }, [buildQueryString, mapApiResponseToCars]);

    // Handle filter changes
    const handleFilterChange = useCallback((newFilters: FilterRequest): void => {
        console.log("Filter change received:", newFilters);

        // Make a copy of the filters to modify
        const updatedFilters = { ...newFilters };

        // If the filter contains location names, convert them to IDs
        if (updatedFilters.pickupLocationId && LOCATION_NAME_TO_ID[updatedFilters.pickupLocationId]) {
            updatedFilters.pickupLocationId = LOCATION_NAME_TO_ID[updatedFilters.pickupLocationId];
        }

        if (updatedFilters.dropOffLocationId && LOCATION_NAME_TO_ID[updatedFilters.dropOffLocationId]) {
            updatedFilters.dropOffLocationId = LOCATION_NAME_TO_ID[updatedFilters.dropOffLocationId];
        }

        console.log("Updated filters with correct location IDs:", updatedFilters);

        setFilterRequest(updatedFilters);

        // Reset to page 1 when filters change
        setCurrentPage(1);
        fetchCars(updatedFilters, 1);
    }, [fetchCars]);

    // Apply initial filters
    useEffect(() => {
        // Make a copy of the filter to modify
        const initialFilter = { ...filter };

        // If the filter contains location names, convert them to IDs
        if (initialFilter.pickupLocationId && LOCATION_NAME_TO_ID[initialFilter.pickupLocationId]) {
            initialFilter.pickupLocationId = LOCATION_NAME_TO_ID[initialFilter.pickupLocationId];
        }

        if (initialFilter.dropOffLocationId && LOCATION_NAME_TO_ID[initialFilter.dropOffLocationId]) {
            initialFilter.dropOffLocationId = LOCATION_NAME_TO_ID[initialFilter.dropOffLocationId];
        }

        console.log("Initial filter with correct location IDs:", initialFilter);

        handleFilterChange(initialFilter);
    }, [filter, handleFilterChange]);

    // Handle page change
    const handlePageChange = (pageNum: number): void => {
        console.log(`Page change requested: ${currentPage} -> ${pageNum}`);

        // Don't do anything if we're already on this page
        if (pageNum === currentPage) return;

        // Scroll to top
        window.scrollTo(0, 0);

        // Update the current page state first
        setCurrentPage(pageNum);

        // Fetch the new page of data
        fetchCars(filterRequest, pageNum);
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
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 3xl:grid-cols-6 gap-4">
                            {filteredCars.map((car) => {
                                // Debug log to see what ID is being passed
                                console.log(`Rendering CarCard for ${car.model} with ID: ${car.carId}`);

                                // Check if the ID is in the expected format
                                const isValidId = typeof car.carId === "string" &&
                                    /^[0-9a-f]{24}$/i.test(car.carId) &&
                                    !car.carId.startsWith("car-");

                                if (!isValidId) {
                                    console.error(`Invalid car ID format detected: ${car.carId}`);
                                }

                                return (
                                    <div key={car.carId}>
                                        <CarCard
                                            carID={car.carId}
                                            imageUrl={car.imageUrl}
                                            status={car.status}
                                            name={car.model}
                                            location={car.location}
                                            rating={car.carRating}
                                            pricePerDay={car.pricePerDay}
                                            onViewDetails={() => console.log(`Viewing details for ${car.model} with ID ${car.carId}`)}
                                        />
                                    </div>
                                );
                            })}
                        </div>

                        {/* Show results count and current page info */}
                        <div className="text-sm text-gray-500 mt-4">
                            Showing {filteredCars.length} of {totalElements} cars (Page {currentPage} of {totalPages})
                        </div>

                        {/* Pagination component - only show if we have more than one page */}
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
