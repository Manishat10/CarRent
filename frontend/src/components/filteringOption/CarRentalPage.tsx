// CarRentalPage.tsx
import React, { useState, useEffect } from 'react';
import FilteringComponent from './FilteringComponent';
import CarCard from './CarCard';
import { Car } from './types';
import Pagination from './Pagination'; // You'll need to create this component

const CarRentalPage: React.FC = () => {
  const [allCars, setAllCars] = useState<Car[]>([]);
  const [filteredCars, setFilteredCars] = useState<Car[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [carsPerPage] = useState(8); // 8 cars per page (2 rows of 4)
  const [isLoading, setIsLoading] = useState(true);

  // Fetch cars data
  useEffect(() => {
    // This would be replaced with your actual API call
    const fetchCars = async () => {
      setIsLoading(true);
      try {
        // Example data - replace with your API call
        const response = await fetch('/api/cars');
        const data = await response.json();
        setAllCars(data);
        setFilteredCars(data); // Initially show all cars
      } catch (error) {
        console.error('Error fetching cars:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCars();
  }, []);

  // Handle filter application
  const handleFilterApply = (filteredResults: Car[]) => {
    setFilteredCars(filteredResults);
    setCurrentPage(1); // Reset to first page when filters change
  };

  // Get current cars for pagination
  const indexOfLastCar = currentPage * carsPerPage;
  const indexOfFirstCar = indexOfLastCar - carsPerPage;
  const currentCars = filteredCars.slice(indexOfFirstCar, indexOfLastCar);

  // Change page
  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  return (
    <div className="p-6 bg-neutral-50 min-h-screen">
      <h1 className="text-4xl font-bold mb-6 pb-2 inline-block">
        Choose a car for rental
      </h1>

      {/* Filtering Component */}
      <FilteringComponent cars={allCars} onFilterApply={handleFilterApply} />

      {/* Car List */}
      <div className="mt-8">
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <p className="text-xl text-gray-500">Loading cars...</p>
          </div>
        ) : filteredCars.length === 0 ? (
          <div className="flex justify-center items-center h-64">
            <p className="text-xl text-gray-500">No cars match your filters. Please try different criteria.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-4 gap-x-3 gap-y-4 sm:grid-cols-6 sm:gap-x-3 md:grid-cols-12 md:gap-x-3 xl:grid-cols-12 xl:gap-x-4">
              {currentCars.map((car) => (
                <div
                  key={car.carId}
                  className="col-span-4 sm:col-span-3 md:col-span-4 xl:col-span-3"
                >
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

            {/* Pagination */}
            <div className="mt-8 flex justify-center">
              <Pagination
                carsPerPage={carsPerPage}
                totalCars={filteredCars.length}
                currentPage={currentPage}
                paginate={paginate}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CarRentalPage;