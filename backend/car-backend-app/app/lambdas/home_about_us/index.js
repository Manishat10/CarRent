// Lambda function to get the home about us data from MongoDB
const { MongoClient } = require('mongodb');

// Constants
const DB_NAME = "userDB";
const COLLECTION_NAME = "home_about_us";
const CARS_COLLECTION = "cars";
const CONFIG_COLLECTION = "config";
const LOCATION_COLLECTION = "locations";

//Headers for response 
function corsHeaders() {
    return {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type,Authorization",
        "Access-Control-Allow-Methods": "OPTIONS, GET",
        "Content-Type": "application/json",
    };
}

// Helper function to get business start year
const getBusinessStartYear = async (db) => {
    try {
        const config = await db.collection(CONFIG_COLLECTION).findOne({ key: "business_start_year" });
        if (!config) {
            await db.collection(CONFIG_COLLECTION).insertOne({
                key: "business_start_year",
                value: 2010,
                updatedAt: new Date()
            });
            return 2010;
        }
        return config.value;
    } catch (error) {
        console.error('Error getting business start year:', error);
        throw error;
    }
};

// Helper function to calculate years in business
const calculateYearsInBusiness = (startYear) => {
    const currentYear = new Date().getFullYear();
    return currentYear - startYear;
};

// Helper function to get cars data
const getCarsData = async (db) => {
    try {
        const totalCars = await db.collection(CARS_COLLECTION).countDocuments();
        const cars = await db.collection(CARS_COLLECTION).find({}).toArray();
        const uniqueBrands = [...new Set(cars.map(car => {
            const model = car.model || '';
            return model.split(' ')[0].toLowerCase();
        }))].filter(brand => brand);

        return { 
            totalCars, 
            brandCount: uniqueBrands.length,
            brands: uniqueBrands 
        };
    } catch (error) {
        console.error('Error getting cars data:', error);
        throw error;
    }
};

//Helper function to get locations data
const getLocationsData = async(db) => {
    try {
        const totalLocations = await db.collection(LOCATION_COLLECTION).countDocuments();
        return {
            totalLocations
        };
    } catch (error) {
        console.error('Error getting locations data:', error);
        throw error;
    }
};

// Helper function to update about us data
const updateAboutUsData = async (db, yearsInBusiness, brandCount, totalCars, totalLocations) => {
    try {
        const content = [
            {
                title: "years",
                numericValue: yearsInBusiness.toString(),
                description: "in car rentals highlights a steadfast commitment to excellence, marked by a track record of trust and satisfaction among thousands of clients worldwide"
            },
            {
                title: "car brands",
                numericValue: brandCount.toString(),
                description: "we cater to every kind of traveler, from business professionals to families and adventure seekers, ensuring the perfect vehicle is always available"
            },
            {
                title: "cars",
                numericValue: totalCars.toString(),
                description: "we cater to every kind of traveler, from business professionals to families and adventure seekers, ensuring the perfect vehicle is always available"
            },
            {
                title: "locations",
                numericValue: totalLocations.toString(),
                description: "we make car rentals accessible and convenient for customers no matter where their travels take them, ensuring quality service and easy access"
            } 
        ];

        await db.collection(COLLECTION_NAME).updateOne(
            {},
            {
                $set: {
                    content: content,
                    lastUpdated: new Date()
                }
            },
            { upsert: true }
        );

        return content;
    } catch (error) {
        console.error('Error updating about us data:', error);
        throw error;
    }
};

// Main handler function
exports.handler = async (event) => {
    console.log('Lambda function started');
    let client;

    try {
        // Connect to MongoDB
        const uri = process.env.MONGO_URI;
        if (!uri) {
            throw new Error('MONGO_URI environment variable is not set');
        }

        client = new MongoClient(uri);
        await client.connect();
        console.log('Connected to MongoDB');

        const db = client.db(DB_NAME);

        // Get business start year and calculate years in business
        const startYear = await getBusinessStartYear(db);
        const yearsInBusiness = calculateYearsInBusiness(startYear);

        // Get dynamic cars data
        const { totalCars, brandCount } = await getCarsData(db);

        // Get locations data
        const { totalLocations } = await getLocationsData(db);

        // Update about us data with dynamic values
        const updatedContent = await updateAboutUsData(db, yearsInBusiness, brandCount, totalCars, totalLocations);

        // Return success response with the updated content
        return {
            statusCode: 200,
            headers: corsHeaders(),
            body: JSON.stringify({
                success: true,
                data: {
                    content: updatedContent
                }
            })
        };

    } catch (error) {
        console.error('Error:', error);
        return {
            statusCode: 500,
            headers: corsHeaders(),
            body: JSON.stringify({
                success: false,
                error: 'Internal Server Error',
                message: error.message
            })
        };
    } finally {
        // Close the connection
        if (client) {
            try {
                await client.close();
                console.log('MongoDB connection closed');
            } catch (error) {
                console.error('Error closing MongoDB connection:', error);
            }
        }
    }
};



