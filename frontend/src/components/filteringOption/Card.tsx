import 'child_process'
import CarCard from './CarCard'
function Card(){
    return (<div className="grid grid-cols-4 gap-x-3 gap-y-4 sm:grid-cols-6 sm:gap-x-3 md:grid-cols-12 md:gap-x-3 xl:grid-cols-12 xl:gap-x-4">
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
</div>)
}