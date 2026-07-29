import { useState, useEffect } from "react";
import axios from "axios";

import Header from "../components/Header";
import Form from "../components/Form";
import HabitList from "../components/HabitList";
import Footer from "../components/Footer";

function HabitPage() {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchHabits();
  }, []);

  const fetchHabits = async () => {
    try {
      const response = await axios.get("https://habit-tracker-api-5iud.onrender.com/api/habits", 
        {
          headers: {
            Authorization: token,
          },
        }
      );

      setHabits(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      
      <Header />

      <main className="flex-1 w-full max-w-6xl mx-auto p-6">
        {loading ? (
          <div className="flex justify-center items-center h-full">
            <h2 className="text-2xl font-semibold text-gray-600">
              Loading Habits..
            </h2>
          </div>
        ) : (
          <>
            <Form habits={habits} setHabits={setHabits}
            />

            <HabitList habits={habits} setHabits={setHabits}
            />
          </>
        )}
      </main>

      <Footer />

    </div>
  );
}

export default HabitPage;