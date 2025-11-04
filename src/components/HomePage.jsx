import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import BookCard from './BookCard';
import CartSidebar from './CartSidebar';

const styles = {
    pageWrapper: {
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden',
        color: '#fff',
    },
    gradientBg: {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'linear-gradient(-45deg, #ff9a9e, #fad0c4, #a1c4fd, #c2e9fb)',
        backgroundSize: '400% 400%',
        animation: 'gradientMove 10s ease infinite',
        zIndex: -2,
    },
    overlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backdropFilter: 'blur(30px)',
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        zIndex: -1,
    },
    header: {
        backdropFilter: 'blur(20px)',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderBottom: '1px solid rgba(255,255,255,0.2)',
        boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'sticky',
        top: 0,
        zIndex: 10,
        borderRadius: '0 0 20px 20px'
    },
    title: {
        fontSize: '1.8rem',
        fontWeight: 'bold',
        textShadow: '0 0 10px rgba(255,255,255,0.4)'
    },
    headerButtons: {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem'
    },
    btn: {
        border: 'none',
        padding: '8px 14px',
        borderRadius: '10px',
        color: '#fff',
        cursor: 'pointer',
        fontWeight: 500,
        transition: 'all 0.3s ease',
        backdropFilter: 'blur(10px)',
        boxShadow: '0 4px 15px rgba(255,255,255,0.1)',
    },
    profileBtn: { background: 'rgba(255, 193, 7, 0.4)' },
    logoutBtn: { background: 'rgba(220, 53, 69, 0.5)' },
    adminBtn: { background: 'rgba(0, 123, 255, 0.5)' },
    main: { padding: '2rem', textAlign: 'center' },
    searchBar: {
        width: '50%',
        padding: '0.75rem',
        fontSize: '1rem',
        border: 'none',
        borderRadius: '15px',
        outline: 'none',
        background: 'rgba(255, 255, 255, 0.2)',
        color: '#fff',
        boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
        marginBottom: '2rem',
        backdropFilter: 'blur(10px)',
    },
    categoryContainer: {
        marginBottom: '2rem',
        display: 'flex',
        justifyContent: 'center',
        gap: '10px',
        flexWrap: 'wrap'
    },
    categoryButton: {
        padding: '10px 20px',
        fontSize: '1rem',
        borderRadius: '30px',
        border: '1px solid rgba(255,255,255,0.4)',
        background: 'rgba(255,255,255,0.1)',
        color: '#fff',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        backdropFilter: 'blur(10px)',
    },
    categoryButtonActive: {
        background: 'rgba(0, 255, 200, 0.6)',
        color: '#000',
        fontWeight: 'bold',
        boxShadow: '0 0 20px rgba(0,255,200,0.4)'
    },
    bookContainer: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: '1.5rem',
        marginTop: '1rem'
    },
    cartIcon: {
        position: 'relative',
        cursor: 'pointer',
        fontSize: '1.8rem',
        color: '#fff',
        transition: 'transform 0.2s ease',
    },
    cartCount: {
        position: 'absolute',
        top: '-8px',
        right: '-10px',
        backgroundColor: '#ff4d4d',
        color: 'white',
        borderRadius: '50%',
        padding: '2px 6px',
        fontSize: '0.8rem',
        fontWeight: 'bold'
    }
};

const gradientAnimation = `
@keyframes gradientMove {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
`;

const CATEGORIES = ["All", "Fiction", "Non-Fiction", "Science", "History", "Other"];

function HomePage() {
    const navigate = useNavigate();
    const token = localStorage.getItem('jwtToken');
    const userRole = localStorage.getItem('userRole');
    const username = localStorage.getItem('username');

    const [books, setBooks] = useState([]);
    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    useEffect(() => {
        const timer = setTimeout(() => setDebouncedSearchTerm(searchTerm), 500);
        return () => clearTimeout(timer);
    }, [searchTerm]);

    const handleLogout = useCallback(() => {
        localStorage.clear();
        navigate('/login');
    }, [navigate]);

    const fetchBooks = useCallback(async () => {
        setLoading(true);
        let url = 'http://localhost:8080/api/books';
        if (debouncedSearchTerm)
            url = `http://localhost:8080/api/books/search?title=${encodeURIComponent(debouncedSearchTerm)}`;
        else if (selectedCategory !== 'All')
            url = `http://localhost:8080/api/books/category/${selectedCategory}`;

        try {
            const res = await fetch(url, { headers: { 'Authorization': `Bearer ${token}` } });
            if (res.status === 401 || res.status === 403) return handleLogout();
            const data = await res.json();
            setBooks(data);
        } catch (e) {
            console.error("Error fetching books:", e);
        }
        setLoading(false);
    }, [debouncedSearchTerm, selectedCategory, token, handleLogout]);

    useEffect(() => {
        if (!token) return navigate('/login');
        fetchBooks();
    }, [token, navigate, fetchBooks]);

    const handleClearCart = () => {
        setCart([]);
        setIsCartOpen(false);
    };

    const handleAddToCart = (book) => {
        if (cart.find(i => i.id === book.id)) return alert('This book is already in your cart!');
        setCart(prev => [...prev, book]);
        setIsCartOpen(true);
    };

    const handleRemoveFromCart = (id) => {
        setCart(prev => prev.filter(i => i.id !== id));
    };

    const handleCheckout = () => {
        let message = "Hello! I'd like to order these books:\n\n";
        let total = 0;
        cart.forEach(b => { message += `• ${b.title} - ₹${b.price.toFixed(2)}\n`; total += b.price; });
        message += `\nTotal: ₹${total.toFixed(2)}`;
        const encoded = encodeURIComponent(message);
        window.open(`https://wa.me/919691790321?text=${encoded}`, '_blank');
    };

    // 🧩 ADMIN DELETE HANDLER
    const handleDeleteBook = async (bookId) => {
        if (!window.confirm("Are you sure you want to delete this book?")) return;
        try {
            const response = await fetch(`http://localhost:8080/api/books/${bookId}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` },
            });
            if (response.ok) {
                alert('Book deleted successfully!');
                setBooks(prevBooks => prevBooks.filter(book => book.id !== bookId));
            } else {
                alert('Failed to delete the book.');
            }
        } catch (error) {
            console.error('Error deleting book:', error);
            alert('An error occurred while deleting the book.');
        }
    };

    return (
        <div style={styles.pageWrapper}>
            <style>{gradientAnimation}</style>
            <div style={styles.gradientBg}></div>
            <div style={styles.overlay}></div>

            <header style={styles.header}>
                <h1 style={styles.title}>📚 Books Villa</h1>
                <div style={styles.headerButtons}>
                    <button style={{ ...styles.btn, ...styles.profileBtn }} onClick={() => navigate('/orders')}>Orders</button>
                    <button style={{ ...styles.btn, ...styles.profileBtn }} onClick={() => navigate('/profile')}>Profile</button>
                    {userRole === 'ROLE_ADMIN' && (
                        <button style={{ ...styles.btn, ...styles.adminBtn }} onClick={() => navigate('/admin')}>Admin</button>
                    )}
                    <button style={{ ...styles.btn, ...styles.logoutBtn }} onClick={handleLogout}>Logout</button>
                    <div style={styles.cartIcon} onClick={() => setIsCartOpen(!isCartOpen)}>
                        <i className="fas fa-shopping-cart"></i>
                        <span style={styles.cartCount}>{cart.length}</span>
                    </div>
                </div>
            </header>

            <main style={styles.main}>
                <h2>Welcome, {username}!</h2>
                <input
                    type="text"
                    placeholder="Search by title..."
                    style={styles.searchBar}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <div style={styles.categoryContainer}>
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat}
                            style={{
                                ...styles.categoryButton,
                                ...(selectedCategory === cat ? styles.categoryButtonActive : {})
                            }}
                            onClick={() => { setSelectedCategory(cat); setSearchTerm(''); }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {loading ? (
                    <p>Loading books...</p>
                ) : (
                    <div style={styles.bookContainer}>
                        {books.length > 0 ? (
                            books.map(book => (
                                <BookCard
                                    key={book.id}
                                    book={book}
                                    userRole={userRole}
                                    onAddToCart={handleAddToCart}
                                    onDeleteBook={handleDeleteBook}
                                />
                            ))
                        ) : (
                            <p>No books found.</p>
                        )}
                    </div>
                )}
            </main>

            <CartSidebar
                isOpen={isCartOpen}
                items={cart}
                token={token}
                onToggle={() => setIsCartOpen(!isCartOpen)}
                onRemove={handleRemoveFromCart}
                onCheckout={handleCheckout}
                onClearCart={handleClearCart}
            />
        </div>
    );
}

export default HomePage;
