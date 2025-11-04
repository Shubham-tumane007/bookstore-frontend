import React, { useState } from 'react';

const modalStyles = {
    overlay: {
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.7)', zIndex: 1000,
        display: 'flex', justifyContent: 'center', alignItems: 'center'
    },
    modal: {
        backgroundColor: 'white', padding: '30px', borderRadius: '10px',
        maxWidth: '450px', width: '90%', boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
    },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
    closeBtn: { cursor: 'pointer', fontSize: '1.5rem', border: 'none', background: 'none' },
    formGroup: { marginBottom: '15px' },
    label: { display: 'block', marginBottom: '5px', fontWeight: 'bold' },
    textarea: { width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', minHeight: '80px' },
    ratingInput: { display: 'flex', gap: '5px', marginBottom: '10px' },
    ratingStar: { cursor: 'pointer', fontSize: '1.5rem', color: '#ccc' },
    ratingStarFilled: { color: '#ffc107' },
    submitBtn: { backgroundColor: '#28a745', color: 'white', padding: '10px', borderRadius: '4px', border: 'none', width: '100%' },
    status: { marginTop: '10px', textAlign: 'center', fontSize: '0.9rem' }
};

function ReviewModal({ bookId, bookTitle, onClose, onReviewSubmitted }) {
    const [rating, setRating] = useState(0);
    const [reviewText, setReviewText] = useState('');
    const [statusMessage, setStatusMessage] = useState('');

    const token = localStorage.getItem('jwtToken');
    const username = localStorage.getItem('username'); // Used for display

    const handleRatingClick = (newRating) => {
        setRating(newRating);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (rating === 0) {
            setStatusMessage("Please select a star rating.");
            return;
        }

        setStatusMessage("Submitting...");

        const reviewData = {
            bookId: bookId,
            rating: rating,
            reviewText: reviewText
        };

        try {
            const response = await fetch('http://localhost:8080/api/reviews', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}` 
                },
                body: JSON.stringify(reviewData)
            });

            if (response.ok) {
                setStatusMessage("Review submitted successfully!");
                // Call the parent function to refresh the data
                onReviewSubmitted(); 
                setTimeout(onClose, 1000);
            } else if (response.status === 401 || response.status === 403) {
                 // Should not happen if page is protected, but good practice
                 throw new Error("Access denied. Please log in again.");
            } else {
                 throw new Error("Failed to submit review.");
            }
        } catch (error) {
            setStatusMessage(error.message);
        }
    };

    return (
        <div style={modalStyles.overlay} onClick={onClose}>
            <div style={modalStyles.modal} onClick={(e) => e.stopPropagation()}>
                <div style={modalStyles.header}>
                    <h3>Reviewing: {bookTitle}</h3>
                    <button style={modalStyles.closeBtn} onClick={onClose}>&times;</button>
                </div>
                
                <form onSubmit={handleSubmit}>
                    <div style={modalStyles.formGroup}>
                        <label style={modalStyles.label}>Your Rating:</label>
                        <div style={modalStyles.ratingInput}>
                            {[1, 2, 3, 4, 5].map((star) => (
                                <span
                                    key={star}
                                    style={{
                                        ...modalStyles.ratingStar,
                                        ...(star <= rating && modalStyles.ratingStarFilled)
                                    }}
                                    onClick={() => handleRatingClick(star)}
                                >
                                    ★
                                </span>
                            ))}
                        </div>
                    </div>
                    
                    <div style={modalStyles.formGroup}>
                        <label style={modalStyles.label}>Your Review (Optional):</label>
                        <textarea
                            style={modalStyles.textarea}
                            value={reviewText}
                            onChange={(e) => setReviewText(e.target.value)}
                            maxLength="500"
                        />
                    </div>
                    
                    <button type="submit" style={modalStyles.submitBtn}>
                        Submit Review
                    </button>
                    <p style={{...modalStyles.status, color: statusMessage.includes('successfully') ? 'green' : 'red'}}>
                        {statusMessage}
                    </p>
                </form>
            </div>
        </div>
    );
}

export default ReviewModal;
