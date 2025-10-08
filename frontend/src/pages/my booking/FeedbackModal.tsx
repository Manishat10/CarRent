import React, { useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Typography,
    Box,
    Button,
    TextField,
} from "@mui/material";
import Rating from "@mui/material/Rating";

interface FeedbackModalProps {
    open: boolean; // Controls the visibility of the modal
    carName: string; // The name of the car to display
    orderId: string; // The order ID of the booking
    onClose: () => void; // Callback to close the modal
    onSubmit: (rating: number, comment: string) => void; // Callback to handle submission
}

export const FeedbackModal: React.FC<FeedbackModalProps> = ({
    open,
    carName,
    orderId,
    onClose,
    onSubmit,
}) => {
    const [rating, setRating] = useState<number | null>(null);
    const [comment, setComment] = useState<string>("");

    const handleSubmit = () => {
        // Ensure both rating and comment are provided before submission
        if (rating === null || comment.trim() === "") {
            alert("Please provide a rating and comment before submitting.");
            return;
        }

        // Pass the data back to the parent for handling
        onSubmit(rating, comment);
        setRating(null); // Reset the input fields
        setComment("");
        onClose(); // Close the modal
    };

    return (
        <Dialog open={open} onClose={onClose}>
            <DialogTitle>How was your experience?</DialogTitle>
            <DialogContent>
                {/* Car Name */}
                <Typography variant="body1" sx={{ marginBottom: 1 }}>
                    {carName}
                </Typography>
                {/* Order ID */}
                <Typography variant="body2" color="textSecondary" sx={{ marginBottom: 3 }}>
                    Order #{orderId}
                </Typography>

                {/* Star Rating */}
                <Box>
                    <Typography variant="body1" sx={{ marginBottom: 1 }}>
                        Rate your experience:
                    </Typography>
                    <Rating
                        name="experience-rating"
                        value={rating}
                        precision={1}
                        onChange={(_event, newValue) => setRating(newValue)}
                    />
                </Box>

                {/* Comments */}
                <Box sx={{ marginTop: 3 }}>
                    <Typography variant="body1" sx={{ marginBottom: 1 }}>
                        Review
                    </Typography>
                    <TextField
                        multiline
                        rows={4}
                        placeholder="Add your comment..."
                        fullWidth
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                    />
                </Box>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} color="inherit">
                    Cancel
                </Button>
                <Button onClick={handleSubmit} variant="contained" color="error">
                    Submit
                </Button>
            </DialogActions>
        </Dialog>
    );
};