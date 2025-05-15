export type CarCardT = {
    carId: string;
    model: string;
    imageUrl: string;
    carRating: number;
    location: {
        _id: string;
        locationName: string;
        locationAddress: string;
        locationMapQuery: string;
    };
    status: string;
    pricePerDay: number;
    category?: string;
    gearBoxType?: string;
    fuelType?: string;
}