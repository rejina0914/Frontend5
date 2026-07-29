import Header from "../components/Header";
import Footer from "../components/Footer";
import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    try {
      await axios.post("https://habit-tracker-api-5iud.onrender.com/api/auth/register", {
        username: formData.username,
        email: formData.email,
        password: formData.password,
      });

      alert("Registration Successful");

      navigate("/");

    } catch (err) {
      console.log(err.response?.data);

      alert(
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Registration Failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-cyan-600">

      <Header showUser={false} />

      <main className="flex-1 flex items-center justify-center px-4 py-10">

        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-10">

          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-cyan-700">
              Habit Tracker
            </h1>

            <h2 className="text-2xl font-semibold text-gray-800 mt-3">
              Register
            </h2>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="mb-5">
              <label className="block text-gray-700 font-semibold mb-2">
                Username
              </label>

              <input
                type="text"
                name="username"
                placeholder="Enter your username"
                value={formData.username}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                required
              />
            </div>

            <div className="mb-5">
              <label className="block text-gray-700 font-semibold mb-2">
                Email
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                required
              />
            </div>

            <div className="mb-5">
              <label className="block text-gray-700 font-semibold mb-2">
                Password
              </label>

              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                required
              />
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                Confirm Password
              </label>

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-cyan-700 hover:bg-cyan-800 text-white font-semibold py-3 rounded-xl transition duration-300"
            >
              Register
            </button>

          </form>

          <p className="text-center mt-6 text-gray-600">
            Already have an account?

            <Link
              to="/"
              className="text-cyan-700 font-semibold hover:underline ml-2"
            >
              Login
            </Link>

          </p>

        </div>

      </main>

      <Footer />

    </div>
  );
}

export default Register;