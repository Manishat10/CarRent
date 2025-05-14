import { useEffect, useState, useCallback } from "react";
import { CarCardT } from "../../types/car/car";
import CarCard from "./Card";
import { FilterRequest } from "../filteringOption/FilteringComponent";
import Pagination from "../Selection/Pagination";
import { ApiEndPointURL } from "../../main";

interface ApiCarLocation {
    _id: string;
    locationName: string;
    locationAddress: string;
    locationMapQuery: string;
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
    location: ApiCarLocation;
}

interface ApiResponse {
    content?: ApiCar[];
    cars?: ApiCar[];
    data?: ApiCar[];
    totalElements?: number;
    totalPages?: number;
    currentPage?: number;
    size?: number;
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

    const buildQueryString = useCallback((filters: FilterRequest, pageNum: number): string => {
        const params = new URLSearchParams();
        if (filters.pickupLocationId) {
            params.append("pickupLocationId", filters.pickupLocationId);
        }

        if (filters.dropOffLocationId) {
            params.append("dropOffLocationId", filters.dropOffLocationId);
        }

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
        params.append("page", pageNum.toString());
        params.append("size", pageSize.toString());

        return params.toString();
    }, [pageSize]);

    const mapApiResponseToCars = useCallback((apiCars: ApiCar[]): CarCardT[] => {
        return apiCars.map((car) => {
            return {
                carId: car._id,
                model: car.model,
                imageUrl: car.images?.[0] || car.imageUrl || "",
                status: car.status,
                location: car.location.locationName,
                pricePerDay: car.pricePerDay,
                carRating: car.carRating,
                category: car.category,
                gearBoxType: car.gearBoxType,
                fuelType: car.fuelType
            };
        });
    }, []);

    const fetchCars = useCallback(async (filters: FilterRequest, pageNum: number): Promise<void> => {
        try {
            setIsLoading(true);
            setError(null);
            const queryString = buildQueryString(filters, pageNum);
            const apiUrl = `${ApiEndPointURL}/cars?${queryString}`;
            const response = await fetch(apiUrl);
            if (!response.ok) {
                throw new Error(`API request failed with status ${response.status}`);
            }
            const data = await response.json() as ApiResponse;
            const carsArray = data.content || data.cars || data.data || [];
            if (!Array.isArray(carsArray) || carsArray.length === 0) {
                if (pageNum > 1) {
                    setCurrentPage(1);
                    fetchCars(filters, 1);
                    return;
                }
                setFilteredCars([]);
                setTotalElements(0);
                setTotalPages(1);
                return;
            }
            const cars = mapApiResponseToCars(carsArray);
            setFilteredCars(cars);
            setTotalElements(data.totalElements || carsArray.length || 0);
            setTotalPages(data.totalPages || 1);
            setCurrentPage(data.currentPage || pageNum);
        } catch (error) {
            setError(error instanceof Error ? error.message : "An unknown error occurred");
        } finally {
            setIsLoading(false);
        }
    }, [buildQueryString, mapApiResponseToCars]);

    const handleFilterChange = useCallback((newFilters: FilterRequest): void => {
        const updatedFilters = { ...newFilters };
        if (updatedFilters.pickupLocationId && LOCATION_NAME_TO_ID[updatedFilters.pickupLocationId]) {
            updatedFilters.pickupLocationId = LOCATION_NAME_TO_ID[updatedFilters.pickupLocationId];
        }

        if (updatedFilters.dropOffLocationId && LOCATION_NAME_TO_ID[updatedFilters.dropOffLocationId]) {
            updatedFilters.dropOffLocationId = LOCATION_NAME_TO_ID[updatedFilters.dropOffLocationId];
        }
        setFilterRequest(updatedFilters);
        setCurrentPage(1);
        fetchCars(updatedFilters, 1);
    }, [fetchCars]);

    useEffect(() => {
        const initialFilter = { ...filter };
        if (initialFilter.pickupLocationId && LOCATION_NAME_TO_ID[initialFilter.pickupLocationId]) {
            initialFilter.pickupLocationId = LOCATION_NAME_TO_ID[initialFilter.pickupLocationId];
        }
        if (initialFilter.dropOffLocationId && LOCATION_NAME_TO_ID[initialFilter.dropOffLocationId]) {
            initialFilter.dropOffLocationId = LOCATION_NAME_TO_ID[initialFilter.dropOffLocationId];
        }
        handleFilterChange(initialFilter);
    }, [filter, handleFilterChange]);

    // Handle page change
    const handlePageChange = (pageNum: number): void => {
        if (pageNum === currentPage) return;
        setCurrentPage(pageNum);
        fetchCars(filterRequest, pageNum);
    };

    return (
        <div className="bg-[#FFFBF3] space-y-12">
            <div className="flex flex-col gap-4">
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
                                return <div className="flex justify-center" key={car.carId}>
                                    <CarCard
                                        carID={car.carId}
                                        imageUrl={car.imageUrl}
                                        status={car.status}
                                        name={car.model}
                                        location={car.location.locationName || "TO BE UPDATED"}
                                        rating={car.carRating}
                                        pricePerDay={car.pricePerDay}
                                    />
                                </div>;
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
