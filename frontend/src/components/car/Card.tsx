import { Button } from "../Button";

type CarCardProps = {
    imageUrl: string;
    status: string;
    name: string;
    location: string;
    rating: number;
    pricePerDay: number;
    onBook: () => void;
    onViewDetails: () => void;
};

export default function CarCard({
    imageUrl,
    status,
    name,
    location,
    rating,
    pricePerDay,
    onBook,
    onViewDetails,
}: CarCardProps) {
    return (
        <div className="w-[332px] rounded-lg bg-gray-soft shadow p-4 space-y-3">
            <div className="relative">
                <img
                    src={imageUrl}
                    alt={name}
                    className="rounded-[6px] w-full h-[180px] object-cover"
                />
                <div className="absolute top-0 left-0 bg-white text-sm font-normal px-2 py-1 rounded">
                    {status.toLowerCase().slice(0, 1).toUpperCase() + status.toLowerCase().slice(1)}
                </div>
            </div>

            <div className="space-y-1">
                <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-lg">{name}</h3>
                    <div className="flex items-center space-x-1 text-sm text-gray-700">
                        <span>{rating}</span>
                        <span className="text-yellow-500">★</span>
                    </div>
                </div>
                <p className="text-sm text-gray-500">{location}</p>
            </div>
            <Button variant="secondary-s" onClick={onBook}>
                Book the car - ${pricePerDay}/day
            </Button>
            <Button variant="link" onClick={onViewDetails} className="text-sm mx-auto block">
                See more details
            </Button>
        </div>
    );
}