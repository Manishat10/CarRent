import { backedURL } from "../../main";

export const fetchBookings = async (userID: string, token: string) => {
    try {
        const url = `${backedURL}/bookings/${userID}`;
        const response = await fetch(url, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching bookings:", error);
        return [];
    }
};
