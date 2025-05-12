import React, { useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Rating,
    TextField,
    Snackbar,
    Alert,
} from "@mui/material";  // Import from MUI

interface BookingCardProps {
    booking: {
        id: string;
        carModel: string;
        carImage: string;
        status: string;
        pickUpLocation: string;
        dropOffLocation: string;
        pricePerDay: number;
        date: string;
        feedback?: {
            rating: number;
            comment: string;
        };
    };
}

const statusColors: { [key: string]: string } = {
    reserved: "text-white bg-yellow-500",
    "service started": "text-white bg-orange-500",
    "booking finished": "text-white bg-green-600",
    "service provided": "text-white bg-blue-600",
    cancelled: "text-white bg-red-600",
};

export default function MyBookingCard({ booking }: BookingCardProps) { // Match the prop name here
    const { id, carModel, carImage, status, feedback } = booking;

    const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);
    const [viewFeedbackModalOpen, setViewFeedbackModalOpen] = useState(false);
    const [rating, setRating] = useState<number | null>(null);
    const [comment, setComment] = useState<string>("");
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState("");

    const handleLeaveFeedbackOpen = () => {
        setFeedbackModalOpen(true);
    };

    const handleLeaveFeedbackClose = () => {
        setFeedbackModalOpen(false);
        setRating(null);
        setComment("");
    };

    const handleFeedbackSubmit = async () => {
        if (!rating || comment.trim() === "") {
            setSnackbarMessage("Please provide a rating and comment before submitting.");
            setSnackbarOpen(true);
            return;
        }

        try {
            const response = await fetch("https://qhbp4z3o99.execute-api.eu-north-1.amazonaws.com/dev/feedbacks", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    bookingId: id,
                    feedback: {
                        rating,
                        comment,
                    },
                }),
            });

            const data = await response.json();

            if (response.ok) {
                setSnackbarMessage(data.message || "Feedback submitted successfully!");
                handleLeaveFeedbackClose();
            } else {
                setSnackbarMessage(data.message || "Something went wrong.");
            }
        } catch (error) {
            console.error("Error submitting feedback:", error);
            setSnackbarMessage("An error occurred. Please try again.");
        } finally {
            setSnackbarOpen(true);
        }
    };

    const handleViewFeedbackOpen = () => {
        setViewFeedbackModalOpen(true);
    };

    const handleViewFeedbackClose = () => {
        setViewFeedbackModalOpen(false);
    };

    const handleEditBooking = () => {
        console.log(`Editing booking ${id}`);
        setSnackbarMessage(`Edit functionality triggered for booking ID ${id}`);
        setSnackbarOpen(true);
    };
    const handleCancelBooking = async () => {
        const apiUrl = "https://c3zrvdwiec.execute-api.eu-north-1.amazonaws.com/dev/bookings"; // No id in the URL if it's in the body
        const requestData = {
            bookingId: id, // Pass the booking id in the body
        };

        try {
            const response = await fetch(apiUrl, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(requestData),
            });

            if (response.ok) {
                const data = await response.json();
                setSnackbarMessage(`Booking with ID ${id} has been cancelled.`);
                setSnackbarOpen(true);
                console.log(data.message);
            } else {
                const errorData = await response.json();
                setSnackbarMessage(`Error: ${errorData.error}`);
                setSnackbarOpen(true);
                console.error(errorData.error);
            }
        } catch (error) {
            setSnackbarMessage("Failed to cancel booking. Please try again.");
            setSnackbarOpen(true);
            console.error("Error cancelling booking:", error);
        }
    };



    const isFeedbackAvailable = feedback && feedback.comment;

    const showCancelEdit = !["booking finished", "cancelled", "service provided"].includes(status.toLowerCase());
    const showLeaveFeedback = status.toLowerCase() === "service provided";
    const showViewFeedback = status.toLowerCase() === "booking finished";

    return (
        <div className="relative w-72 bg-white border border-gray-300 rounded-xl shadow-md overflow-hidden">
            {/* Status Badge */}
            <div
                className={`absolute top-3 left-3 text-white text-xs font-semibold px-3 py-1 rounded-s capitalize ${statusColors[status.toLowerCase()] || "text-white bg-gray-400"}`}
            >
                {status}
            </div>

            {/* Car Image */}
            <img src={carImage} alt={carModel} className="w-full h-40 object-cover" />

            {/* Booking Content */}
            <div className="p-4 flex flex-col justify-between">
                <div>
                    <h2 className="text-m font-semibold mb-2">{carModel}</h2>
                    <p className="text-sm text-gray-400 mb-2">Order: #{id}</p>
                </div>

                <div className="flex flex-col gap-2 mt-auto">
                    {showCancelEdit && (
                        <div className="flex gap-2">
                            <button
                                onClick={handleCancelBooking}
                                className="flex-1 bg-gray-200 hover:bg-gray-300 text-sm px-3 py-2 rounded"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleEditBooking}
                                className="flex-1 bg-red-600 hover:bg-red-700 text-white text-sm px-3 py-2 rounded"
                            >
                                Edit
                            </button>
                        </div>
                    )}

                    {showLeaveFeedback && (
                        <button onClick={handleLeaveFeedbackOpen} className="flex-1 bg-red-600 hover:bg-red-700 text-white text-sm px-3 py-2 rounded">
                            Leave Feedback
                        </button>
                    )}

                    {showViewFeedback && (
                        <button onClick={handleViewFeedbackOpen} className="flex-1 bg-gray-500 hover:bg-gray-700 text-white text-sm px-3 py-2 rounded">
                            View Feedback
                        </button>
                    )}
                </div>
            </div>

            {/* Leave Feedback Modal */}
            <Dialog open={feedbackModalOpen} onClose={handleLeaveFeedbackClose}>
                <DialogTitle>How was your experience?</DialogTitle>
                <DialogContent>
                    <Typography variant="subtitle1" gutterBottom>
                        Booking Name: {carModel}
                    </Typography>

                    <Typography variant="body1" gutterBottom>
                        Rate your experience:
                    </Typography>
                    <Rating
                        name="feedback-rating"
                        value={rating}
                        onChange={(event, newValue) => setRating(newValue)}
                        size="large"
                        precision={1}
                    />

                    <TextField
                        multiline
                        rows={4}
                        fullWidth
                        label="Leave your feedback"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        sx={{ marginTop: 2 }}
                    />
                </DialogContent>
                <DialogActions sx={{ justifyContent: "space-between", marginTop: "auto", gap: 2, padding: 3 }}>
                    <button onClick={handleLeaveFeedbackClose} className="flex-1 bg-white border hover:bg-gray-200 text-black text-sm px-3 py-2 rounded-xl">
                        Cancel
                    </button>
                    <button onClick={handleFeedbackSubmit} className="flex-1 bg-red-500 hover:bg-red-700 text-white text-sm px-3 py-2 rounded-xl">
                        Submit
                    </button>
                </DialogActions>
            </Dialog>

            {/* View Feedback Modal */}
            <Dialog open={viewFeedbackModalOpen} onClose={handleViewFeedbackClose}>
                <DialogTitle>View Feedback</DialogTitle>
                <DialogContent>
                    {isFeedbackAvailable ? (
                        <>
                            <Typography variant="body1">
                                <strong>Rating:</strong> {feedback!.rating} / 5
                            </Typography>
                            <Typography variant="body1">
                                <strong>Comment:</strong> {feedback!.comment}
                            </Typography>
                        </>
                    ) : (
                        <Typography variant="body1">No feedback available for this booking.</Typography>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleViewFeedbackClose} color="secondary">
                        Close
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Snackbar for Alerts */}
            <Snackbar
                open={snackbarOpen}
                autoHideDuration={6000}
                onClose={() => setSnackbarOpen(false)}
            >
                <Alert onClose={() => setSnackbarOpen(false)} severity="info" sx={{ width: "100%" }}>
                    {snackbarMessage}
                </Alert>
            </Snackbar>
        </div>
    );
}
