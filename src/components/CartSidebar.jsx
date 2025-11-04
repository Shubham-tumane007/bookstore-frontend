import React, { useState } from 'react';

const IMAGE_BASE_URL = 'http://localhost:8080/uploads/';

const CartSidebar = ({ isOpen, items, token, onToggle, onRemove, onCheckout, onClearCart }) => {
  const [isLoading, setIsLoading] = useState(false);
  const total = items.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = async () => {
    if (items.length === 0) return;
    setIsLoading(true);
    const orderData = items.map(item => ({
      id: item.id,
      title: item.title,
      price: item.price
    }));
    try {
      const response = await fetch('http://localhost:8080/api/orders/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(orderData)
      });
      if (!response.ok) throw new Error('Failed to create order. Please log in again.');
      onCheckout();
      onClearCart();
    } catch (error) {
      console.error("Checkout error:", error);
      alert(error.message);
    }
    setIsLoading(false);
  };

  return (
    <>
      {/* --- Background Overlay with Animated Gradient --- */}
      <div
        className={`fixed inset-0 transition-all duration-700 ${
          isOpen ? 'bg-black/60 backdrop-blur-sm visible' : 'invisible opacity-0'
        }`}
        onClick={onToggle}
      />

      {/* --- Neon Animated Cart Sidebar --- */}
      <div
        className={`fixed top-0 right-0 h-full w-[400px] transform transition-all duration-700 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{
          background:
            'linear-gradient(145deg, rgba(10,10,30,0.95), rgba(20,0,40,0.95))',
          borderLeft: '2px solid rgba(0,255,255,0.3)',
          boxShadow: '0 0 25px rgba(0,255,255,0.2)',
          backdropFilter: 'blur(8px)',
          overflow: 'hidden',
        }}
      >
        {/* Floating background lights */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-[600px] h-[600px] rounded-full bg-cyan-500 opacity-10 blur-3xl animate-pulse -top-40 -left-40"></div>
          <div className="absolute w-[500px] h-[500px] rounded-full bg-fuchsia-500 opacity-10 blur-3xl animate-pulse delay-1000 -bottom-40 -right-40"></div>
        </div>

        {/* --- Cart Header --- */}
        <h2
          className="text-center text-3xl font-bold text-cyan-400 py-6 drop-shadow-[0_0_10px_#0ff]"
          style={{ letterSpacing: '1px' }}
        >
          🛒 Your Cart
        </h2>

        {/* --- Cart Items --- */}
        <div className="flex flex-col gap-4 px-5 overflow-y-auto h-[65%] scrollbar-thin scrollbar-thumb-cyan-600/60">
          {items.length === 0 ? (
            <p className="text-gray-400 text-center mt-10">Your cart is empty.</p>
          ) : (
            items.map(item => (
              <div
                key={item.id}
                className="relative flex items-center gap-4 bg-gradient-to-r from-cyan-900/30 to-fuchsia-900/20 border border-cyan-700/40 p-3 rounded-lg hover:scale-[1.02] transition-transform duration-300"
                style={{
                  boxShadow: '0 0 15px rgba(0,255,255,0.15)',
                }}
              >
                <img
                  src={IMAGE_BASE_URL + item.imagePath}
                  alt={item.title}
                  className="w-[60px] h-[80px] object-cover rounded-md border border-cyan-400/40"
                />
                <div className="flex-grow">
                  <h4 className="text-cyan-300 font-semibold">{item.title}</h4>
                  <p className="text-gray-400 text-sm">₹{item.price.toFixed(2)}</p>
                </div>
                <button
                  onClick={() => onRemove(item.id)}
                  className="text-pink-500 text-2xl hover:text-red-400 transition-colors"
                >
                  &times;
                </button>
              </div>
            ))
          )}
        </div>

        {/* --- Footer Section --- */}
        <div className="absolute bottom-0 w-full px-6 py-5 border-t border-cyan-800/40 bg-black/40 backdrop-blur-md">
          <h3 className="text-xl text-cyan-300 font-semibold mb-3">
            Total: <span className="text-fuchsia-400">₹{total.toFixed(2)}</span>
          </h3>
          <button
            onClick={handleCheckout}
            disabled={isLoading || items.length === 0}
            className={`w-full py-3 rounded-lg font-semibold text-lg transition-all ${
              isLoading || items.length === 0
                ? 'bg-gray-700 cursor-not-allowed text-gray-400'
                : 'bg-gradient-to-r from-cyan-500 to-fuchsia-600 hover:from-cyan-400 hover:to-fuchsia-500 text-white shadow-[0_0_20px_#0ff]'
            }`}
          >
            {isLoading ? 'Saving Order...' : 'Proceed to Checkout 🚀'}
          </button>
        </div>
      </div>
    </>
  );
};

export default CartSidebar;
