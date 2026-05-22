import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";

function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage("Logging in...");

    try {
      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        const data = await response.json();
       const token = data.jwt || data.token;
        localStorage.setItem("jwtToken", data.token);
        localStorage.setItem("userRole", data.roles[0]);
        localStorage.setItem("username", data.username);

        if (data.roles[0] === "ROLE_ADMIN") navigate("/admin");
        else navigate("/home");
      } else throw new Error("Invalid username or password");
    } catch (error) {
      setStatusMessage(error.message);
    }
  };

  return (
    <div className="relative flex justify-center items-center h-screen w-screen overflow-hidden">
      {/* 🌈 Smooth Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 animate-gradient" />

      {/* 💠 Centered Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 w-[90%] max-w-md bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 p-10 text-white text-center"
      >
        <h2 className="text-4xl font-bold text-white mb-8 drop-shadow-md">
          Welcome Back 👋
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="text-left">
            <label
              htmlFor="username"
              className="block mb-2 text-sm font-semibold text-gray-200"
            >
              Username
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              placeholder="Enter your username"
              className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:bg-white/30 transition-all"
            />
          </div>

          <div className="text-left">
            <label
              htmlFor="password"
              className="block mb-2 text-sm font-semibold text-gray-200"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:bg-white/30 transition-all"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full py-3 mt-3 rounded-lg bg-gradient-to-r from-pink-500 to-purple-500 font-semibold text-lg shadow-lg hover:shadow-pink-500/50 transition-all"
          >
            Log In
          </motion.button>
        </form>

        <p
          className={`mt-4 text-sm font-medium ${
            statusMessage.includes("Invalid") ? "text-red-300" : "text-green-300"
          }`}
        >
          {statusMessage}
        </p>

        <div className="mt-6 text-sm text-gray-200">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-pink-400 font-semibold hover:underline"
          >
            Register here
          </Link>
        </div>
      </motion.div>

      {/* 🌟 Floating circles for subtle background animation */}
      <div className="absolute w-full h-full overflow-hidden">
        <div className="floating bg-white/10 blur-3xl absolute w-32 h-32 rounded-full top-10 left-20 animate-float-slow"></div>
        <div className="floating bg-white/20 blur-3xl absolute w-48 h-48 rounded-full bottom-20 right-10 animate-float"></div>
        <div className="floating bg-white/10 blur-3xl absolute w-24 h-24 rounded-full bottom-10 left-1/2 animate-float-fast"></div>
      </div>

      {/* 🌀 Custom CSS Animations */}
      <style>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 10s ease infinite;
        }
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-30px); }
          100% { transform: translateY(0px); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-slow { animation: float 10s ease-in-out infinite; }
        .animate-float-fast { animation: float 4s ease-in-out infinite; }
      `}</style>
    </div>
  );
}

export default LoginPage;
