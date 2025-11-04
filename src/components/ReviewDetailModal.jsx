import React, { useState, useEffect } from 'react';

const modalStyles = {
    overlay: {
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.7)', zIndex: 1000,
        display: 'flex', justifyContent: 'center', alignItems: 'center'
    },
    modal: {
        backgroundColor: 'white', padding: '30px', borderRadius: '10px',
        maxWidth: '550px', width: '90%', boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
        maxHeight: '80vh', overflowY: 'auto'
    },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
    closeBtn: { cursor: 'pointer', fontSize: '1.5rem', border: 'none', background: 'none' },
    reviewItem: { borderBottom: '1px solid #eee', padding: '15px 0' },
    reviewUser: { fontWeight: 'bold', color: '#007BFF' },
    reviewText: { margin: '5px 0' },
    reviewDate: { fontSize: '0.8em', color: '#888' },
    ratingStarFilled: { color: '#ffc107', fontSize: '1.2rem' }
};

function ReviewDetailModal({ bookId, bookTitle, onClose }) {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch reviews when the modal opens
    useEffect(() => {
        const fetchReviews = async () => {
            try {
                // The GET endpoint is public, so no token is needed
                const response = await fetch(`http://localhost:8080/api/reviews/${bookId}`);
                const data = await response.json();
                setReviews(data);
            } catch (error) {
                console.error("Error fetching reviews:", error);
            }
            setLoading(false);
        };
        fetchReviews();
    }, [bookId]); // Re-fetch if the bookId changes

    const renderStars = (rating) => {
        return Array(5).fill(0).map((_, i) => (
            <span 
                key={i} 
                style={i < rating ? modalStyles.ratingStarFilled : modalStyles.reviewDate}
            >
                ★
            </span>
        ));
    };

    return (
        <div style={modalStyles.overlay} onClick={onClose}>
            <div style={modalStyles.modal} onClick={(e) => e.stopPropagation()}>
                <div style={modalStyles.header}>
                    <h3>Reviews for {bookTitle}</h3>
                    <button style={modalStyles.closeBtn} onClick={onClose}>&times;</button>
                </div>

                {loading ? (
                    <p>Loading reviews...</p>
                ) : reviews.length === 0 ? (
                    <p>Be the first to leave a review!</p>
                ) : (
                    <div>
                        {reviews.map(review => (
                            <div key={review.id} style={modalStyles.reviewItem}>
                                <div>
                                    {renderStars(review.rating)}
                                </div>
                                <p style={modalStyles.reviewUser}>
                                    {review.user ? review.user.username : 'Anonymous'}
                                </p>
                                <p style={modalStyles.reviewText}>{review.reviewText}</p>
                                <p style={modalStyles.reviewDate}>
                                    Posted on: {new Date(review.datePosted).toLocaleDateString()}
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default ReviewDetailModal;
