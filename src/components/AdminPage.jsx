import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars, Float } from "@react-three/drei";

function AdminPage() {
  const [statusMessage, setStatusMessage] = useState("");
  const [file, setFile] = useState(null);
  const navigate = useNavigate();
  const token = localStorage.getItem("jwtToken");
  const role = localStorage.getItem("userRole");

  // Security Check
  if (!token || role !== "ROLE_ADMIN") {
    navigate("/login");
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage("Uploading...");

    const formData = new FormData();
    formData.append("title", e.target.title.value);
    formData.append("author", e.target.author.value);
    formData.append("description", e.target.description.value);
    formData.append("price", e.target.price.value);
    formData.append("image", file);
    formData.append("category", e.target.category.value);

    try {
      const response = await fetch("http://localhost:8080/api/books", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      if (response.ok) {
        setStatusMessage("✅ Book added successfully!");
        e.target.reset();
        setFile(null);
      } else if (response.status === 401 || response.status === 403) {
        alert("Access Denied. Logging out.");
        localStorage.clear();
        navigate("/login");
      } else {
        throw new Error("Failed to add book.");
      }
    } catch (error) {
      setStatusMessage(error.message);
    }
  };

  return (
    <div className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#000] flex items-center justify-center">
      {/* 3D Animated Background */}
      <Canvas className="absolute inset-0 z-0">
        <ambientLight intensity={1.5} />
        <Stars radius={80} depth={60} count={7000} factor={4} fade />
        <OrbitControls enableZoom={false} />
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
          <mesh rotation={[0.3, 0.5, 0]}>
            <boxGeometry args={[1.5, 2, 0.3]} />
            <meshStandardMaterial
              color="#6366f1"
              emissive="#a78bfa"
              emissiveIntensity={0.6}
              roughness={0.3}
              metalness={0.8}
            />
          </mesh>
        </Float>
      </Canvas>

      {/* Form Container */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 backdrop-blur-2xl bg-white/10 border border-white/30 shadow-2xl rounded-3xl p-10 w-[90%] max-w-lg text-white"
      >
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-5xl font-extrabold text-center mb-8 bg-gradient-to-r from-pink-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-lg"
        >
          📚 Add New Book
        </motion.h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {["title", "author", "description", "price"].map((field, i) => (
            <motion.div key={field} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 + i * 0.1 }}>
              <label htmlFor={field} className="block text-sm font-semibold capitalize">
                {field}
              </label>
              {field === "description" ? (
                <textarea
                  id={field}
                  required
                  placeholder={`Enter book ${field}...`}
                  className="w-full mt-1 px-4 py-2 rounded-lg bg-white/10 border border-white/30 focus:ring-2 focus:ring-pink-400 outline-none text-white placeholder-gray-300"
                />
              ) : (
                <input
                  type={field === "price" ? "number" : "text"}
                  step="0.01"
                  id={field}
                  required
                  placeholder={`Book ${field}`}
                  className="w-full mt-1 px-4 py-2 rounded-lg bg-white/10 border border-white/30 focus:ring-2 focus:ring-indigo-400 outline-none text-white placeholder-gray-300"
                />
              )}
            </motion.div>
          ))}

          {/* Category Dropdown */}
          <div>
            <label htmlFor="category" className="block text-sm font-semibold">
              Category
            </label>
            <select
              id="category"
              required
              className="w-full mt-1 px-4 py-2 rounded-lg bg-white/10 border border-white/30 focus:ring-2 focus:ring-indigo-400 outline-none text-white"
            >
              <option value="">Select Category</option>
              <option value="Fiction">Fiction</option>
              <option value="Non-Fiction">Non-Fiction</option>
              <option value="Science">Science</option>
              <option value="History">History</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* File Upload */}
          <div>
            <label htmlFor="image" className="block text-sm font-semibold">
              Book Image
            </label>
            <input
              type="file"
              id="image"
              required
              onChange={(e) => setFile(e.target.files[0])}
              className="w-full mt-1 px-3 py-2 rounded-lg bg-white/10 border border-white/30 cursor-pointer text-sm text-gray-200 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:font-semibold file:bg-gradient-to-r file:from-indigo-500 file:to-pink-500 file:text-white hover:file:from-pink-600 hover:file:to-indigo-600"
            />
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(147,51,234,0.8)" }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full mt-5 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-indigo-500 font-semibold text-lg shadow-lg transition"
          >
            🚀 Save Book
          </motion.button>
        </form>

        <p
          className={`mt-4 text-center text-sm ${
            statusMessage.includes("✅") ? "text-green-400" : "text-red-400"
          }`}
        >
          {statusMessage}
        </p>

        <div className="text-center mt-4">
          <Link to="/home" className="text-indigo-400 hover:text-pink-400 transition">
            ⬅ Go Back to Store
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

export default AdminPage; 