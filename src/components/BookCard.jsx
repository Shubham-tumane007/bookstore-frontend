import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const BookCard = ({ book, userRole, onAddToCart, onDeleteBook }) => {
  const navigate = useNavigate();
  const IMAGE_BASE_URL = 'http://localhost:8080/uploads/';
  const imageUrl = IMAGE_BASE_URL + book.imagePath;

  return (
    <motion.div
      className="relative bg-gradient-to-br from-gray-900 via-indigo-900 to-indigo-700 text-white rounded-2xl shadow-2xl overflow-hidden border border-indigo-400/30 hover:shadow-indigo-500/50 transition-all duration-500"
      whileHover={{ scale: 1.04, rotateY: 4, boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}
      whileTap={{ scale: 0.97 }}
      style={{ perspective: '1000px' }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/30 to-purple-600/20 blur-2xl opacity-70"></div>
      <motion.img
        src={imageUrl}
        alt={book.title}
        className="relative w-full h-72 object-cover rounded-t-2xl transform transition-transform duration-500 hover:scale-110"
        whileHover={{ rotateY: 5 }}
      />

      <div className="relative p-5 text-center">
        <h3 className="text-xl font-bold mb-1 tracking-wide">{book.title}</h3>
        <p className="text-sm text-indigo-200 mb-2 italic">{book.author || 'No author'}</p>
        <p className="text-sm text-gray-300 mb-3 line-clamp-2">{book.description}</p>

        <motion.p
          className="text-2xl font-extrabold text-yellow-400 mb-4"
          whileHover={{ scale: 1.1, textShadow: '0px 0px 10px rgba(255,255,100,0.8)' }}
        >
          ₹{parseFloat(book.price).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
        </motion.p>

        <motion.button
          whileHover={{
            scale: 1.05,
            boxShadow: '0 0 20px rgba(0,255,180,0.8)',
            backgroundColor: '#00ffcc'
          }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onAddToCart(book)}
          className="w-full py-2 bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-semibold rounded-lg transition-all duration-300"
        >
          Add to Cart
        </motion.button>

        {userRole === 'ROLE_ADMIN' && (
          <div className="flex gap-3 mt-4">
            <motion.button
              whileHover={{
                scale: 1.05,
                backgroundColor: '#ffda6a',
                boxShadow: '0 0 15px rgba(255,255,120,0.6)'
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate(`/edit/${book.id}`)}
              className="w-1/2 bg-yellow-400 text-black font-medium rounded-md py-2 transition-all duration-300"
            >
              Edit
            </motion.button>

            <motion.button
              whileHover={{
                scale: 1.05,
                backgroundColor: '#ff4b5c',
                boxShadow: '0 0 15px rgba(255,80,80,0.6)'
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onDeleteBook(book.id)}
              className="w-1/2 bg-red-500 text-white font-medium rounded-md py-2 transition-all duration-300"
            >
              Remove
            </motion.button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default BookCard;
