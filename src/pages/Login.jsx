import Header from "../components/Header";
import Footer from "../components/Footer";
import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:3000/api/auth/login",
        formData
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("username", res.data.user.username);

      alert("Login Successful");

      navigate("/habits");
    } catch (err) {
      alert(err.response?.data?.message || "Login Failed");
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
              Login
            </h2>

          </div>

          <form onSubmit={handleSubmit}>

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

            <div className="mb-6">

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

            <button
              type="submit"
              className="w-full bg-cyan-700 hover:bg-cyan-800 text-white font-semibold py-3 rounded-xl transition duration-300"
            >
              Login
            </button>

          </form>

          <p className="text-center mt-6 text-gray-600">
            Don't have an account?

            <Link
              to="/register"
              className="text-cyan-700 font-semibold hover:underline ml-2"
            >
              Register
            </Link>

          </p>

        </div>

      </main>

      <Footer />

    </div>
  );
}

export default Login;