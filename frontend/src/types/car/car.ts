export type CarCardT = {
    carId: string;
    model: string;
    imageUrl: string;
    carRating: number;
    location: string;
    status: string;
    pricePerDay: number;
    category?: string;
    gearBoxType?: string;
    fuelType?: string;
}

export interface CarApiResponse {
    carId: string;
    imageUrl: string;
    status: string;
    model: string;
    location: {
        _id: string;
        locationName: string;
        locationAddress: string;
        locationMapQuery: string;
    };
    carRating: number;
    pricePerDay: number;
    category?: string;
    gearBoxType?: string;
    fuelType?: string;
}