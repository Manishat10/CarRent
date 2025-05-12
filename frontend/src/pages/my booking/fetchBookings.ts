export const fetchBookings = async (status: string) => {
    try {
        const url = `https://c3zrvdwiec.execute-api.eu-north-1.amazonaws.com/dev/bookings?status=${encodeURIComponent(status)}`;

        const response = await fetch(url, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            }
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch bookings: ${response.statusText}`);
        }

        const data = await response.json();  // Directly parse as JSON array
        console.log("Bookings fetched:", data);

        // Optional: validate the shape of the data if needed
        if (!Array.isArray(data)) {
            throw new Error("Invalid response format: Expected an array");
        }

        return data;
    } catch (error) {
        console.error("Error fetching bookings:", error);
        return [];
    }
};
