// types.ts
export interface Car {
    carId: string;
    model: string;
    imageUrl: string;
    status: 'Available' | 'Unavailable';
    location: string;
    carRating: number;
    pricePerDay: number;
    category: string;
    gearbox: 'Automatic' | 'Manual';
    engine: 'Gasoline' | 'Diesel' | 'Electric' | 'Hybrid';
    year?: number;
  }