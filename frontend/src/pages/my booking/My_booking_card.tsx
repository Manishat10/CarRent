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
} from "@mui/material";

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

const statusColors: Record<string, string> = {
    reserved: "bg-white text-green-600",
    "service started": " bg-white  text-blue-600",
    "booking finished": "bg-white  text-yellow-600",
    "service provided": "bg-white text-black ",
    cancelled: "bg-white text-orange-600",
};

const getStatusColor = (status: string): string => {
    const normalized = status.trim().toLowerCase();
    return statusColors[normalized] ?? "bg-red text-gray-500";
};

export default function MyBookingCard({ booking }: BookingCardProps) {
    const { id, carModel, carImage, status, feedback, date } = booking;

    const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);
    const [viewFeedbackModalOpen, setViewFeedbackModalOpen] = useState(false);
    const [rating, setRating] = useState<number | null>(null);
    const [comment, setComment] = useState<string>("");
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState("");

    const handleLeaveFeedbackOpen = () => setFeedbackModalOpen(true);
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
            const response = await fetch(
                "https://qhbp4z3o99.execute-api.eu-north-1.amazonaws.com/dev/feedbacks",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ bookingId: id, feedback: { rating, comment } }),
                }
            );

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

    const handleViewFeedbackOpen = () => setViewFeedbackModalOpen(true);
    const handleViewFeedbackClose = () => setViewFeedbackModalOpen(false);

    const handleEditBooking = () => {
        console.log(`Editing booking ${id}`);
        setSnackbarMessage(`Edit functionality triggered for booking ID ${id}`);
        setSnackbarOpen(true);
    };

    const handleCancelBooking = async () => {
        const apiUrl = "https://c3zrvdwiec.execute-api.eu-north-1.amazonaws.com/dev/bookings";
        const requestData = { bookingId: id };

        try {
            const response = await fetch(apiUrl, {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(requestData),
            });

            const data = await response.json();

            if (response.ok) {
                setSnackbarMessage(`Booking with ID ${id} has been cancelled.`);
                console.log(data.message);
            } else {
                setSnackbarMessage(`Error: ${data.error}`);
                console.error(data.error);
            }
        } catch (error) {
            setSnackbarMessage("Failed to cancel booking. Please try again.");
            console.error("Error cancelling booking:", error);
        } finally {
            setSnackbarOpen(true);
        }
    };

    const isFeedbackAvailable = feedback?.comment;
    const showCancelEdit = !["booking finished", "cancelled", "service provided"].includes(status.toLowerCase());
    const showLeaveFeedback = status.toLowerCase() === "service provided";
    const showViewFeedback = status.toLowerCase() === "booking finished";

    return (
        <div className="relative w-block  sm:w-80 p-2 bg-zinc-100  md:pt-3 md:pr-3 md:pl-3 rounded-md shadow-md overflow-hidden">
            {/* Status Badge */}
            <div
                className={`absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-m capitalize ${getStatusColor(status)}`}
            >
                {status}
            </div>

            {/* Car Image */}
            <img src={carImage} alt={carModel} className="w-full  pb-2 h-40 sm:w-full rounded" />

            {/* Booking Content */}
            <div className="p-21flex flex-col justify-between ">
                <div>
                    <h2 className="text-m font-semibold mb-2">{carModel}</h2>
                    <p className="text-sm text-gray-400 mb-1 line-clamp-1">OrderID:{id}</p>
                    <p className="text-xs text-gray-400 mb-2"> </p>
                </div>

                <div className="flex flex-col gap-2 mt-auto">
                    {showCancelEdit && (
                        <>
                            <div className="flex gap-2">
                                <button
                                    onClick={handleCancelBooking}
                                    className="flex-1 bg-gray-200 hover:bg-gray-200  border text-sm px-3 py-2 rounded-4xl"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleEditBooking}
                                    className="flex-1 bg-red-600 hover:bg-red-700 text-white text-sm px-3 py-2 rounded-4xl"
                                >
                                    Edit
                                </button>
                            </div>
                            <p className="text-xs text-gray-400 p-2">
                                Have any questions?{" "}
                                <a href="#" className="text-xs underline text-black">
                                    Support chat
                                </a>
                            </p>
                        </>
                    )}

                    {showLeaveFeedback && (
                        <button
                            onClick={handleLeaveFeedbackOpen}
                            className="flex-1 bg-red-600 hover:bg-red-700 text-white text-sm px-3 py-2 rounded-4xl"
                        >
                            Leave Feedback
                        </button>
                    )}

                    {showViewFeedback && (
                        <button
                            onClick={handleViewFeedbackOpen}
                            className="flex-1 bg-gray-100 hover:bg-gray-200 border font-bold text-black text-sm px-3 py-2 rounded-4xl"
                        >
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
                <DialogActions sx={{ justifyContent: "space-between", gap: 2, padding: 3 }}>
                    <button
                        onClick={handleLeaveFeedbackClose}
                        className="flex-1 bg-white border hover:bg-gray-200 text-black text-sm px-3 py-2 rounded-4xl"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleFeedbackSubmit}
                        className="flex-1 bg-red-500 hover:bg-red-700 text-white text-sm px-3 py-2 rounded-4xl"
                    >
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

            {/* Snackbar */}
            <Snackbar open={snackbarOpen} autoHideDuration={6000} onClose={() => setSnackbarOpen(false)}>
                <Alert onClose={() => setSnackbarOpen(false)} severity="info" sx={{ width: "100%" }}>
                    {snackbarMessage}
                </Alert>
            </Snackbar>
        </div>
    );
}
