import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useParams } from 'react-router-dom';
import './EditBookPage.css'; // <-- We'll add a small CSS for 3D animation

const IMAGE_BASE_URL = 'http://localhost:8080/uploads/';

function EditBookPage() {
  const navigate = useNavigate();
  const { bookId } = useParams();
  const token = localStorage.getItem('jwtToken');
  const role = localStorage.getItem('userRole');

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [currentImagePath, setCurrentImagePath] = useState('');
  const [newImageFile, setNewImageFile] = useState(null);
  const [statusMessage, setStatusMessage] = useState('Loading book details...');

  useEffect(() => {
    if (!token || role !== 'ROLE_ADMIN') {
      navigate('/login');
      return;
    }

    const fetchBook = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/books', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Could not fetch book details.');

        const books = await response.json();
        const bookToEdit = books.find(b => b.id.toString() === bookId);

        if (bookToEdit) {
          setTitle(bookToEdit.title);
          setAuthor(bookToEdit.author);
          setDescription(bookToEdit.description);
          setPrice(bookToEdit.price);
          setCategory(bookToEdit.category);
          setCurrentImagePath(bookToEdit.imagePath);
          setStatusMessage('');
        } else throw new Error('Book not found.');
      } catch (error) {
        setStatusMessage(error.message);
      }
    };
    fetchBook();
  }, [bookId, token, role, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage('Saving changes...');

    const formData = new FormData();
    formData.append('title', title);
    formData.append('author', author);
    formData.append('description', description);
    formData.append('price', price);
    formData.append('category', category);
    if (newImageFile) formData.append('image', newImageFile);

    try {
      const response = await fetch(`http://localhost:8080/api/books/${bookId}`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });
      if (response.ok) {
        setStatusMessage('Success! Book updated.');
        setTimeout(() => navigate('/home'), 1500);
      } else throw new Error('Failed to update book.');
    } catch (error) {
      setStatusMessage(error.message);
    }
  };

  return (
    <div className="editbook-bg">
      <div className="editbook-card">
        <h2 className="editbook-title">📚 Edit Book</h2>
        <form onSubmit={handleSubmit}>
          <div className="editbook-group">
            <label>Title</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>

          <div className="editbook-group">
            <label>Author</label>
            <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} required />
          </div>

          <div className="editbook-group">
            <label>Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} required>
              <option value="">Select a category</option>
              <option value="Fiction">Fiction</option>
              <option value="Non-Fiction">Non-Fiction</option>
              <option value="Science">Science</option>
              <option value="History">History</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="editbook-group">
            <label>Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} required />
          </div>

          <div className="editbook-group">
            <label>Price (₹)</label>
            <input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} required />
          </div>

          <div className="editbook-group">
            <label>Book Image (Optional)</label>
            {currentImagePath && (
              <div className="image-preview">
                <img src={IMAGE_BASE_URL + currentImagePath} alt="Current" />
              </div>
            )}
            <input type="file" onChange={(e) => setNewImageFile(e.target.files[0])} />
          </div>

          <button type="submit" className="editbook-btn">Save Changes</button>
        </form>
        <p className={`status-msg ${statusMessage.includes('Success') ? 'success' : 'error'}`}>
          {statusMessage}
        </p>
        <Link to="/home" className="editbook-link">← Back to Home</Link>
      </div>
    </div>
  );
}

export default EditBookPage;
