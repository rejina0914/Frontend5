import { useState, useEffect } from "react";
import axios from "axios";

import Header from "../components/Header";
import Form from "../components/Form";
import HabitList from "../components/HabitList";
import Footer from "../components/Footer";

function HabitPage() {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);

  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");
  const [coaching, setCoaching] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchHabits();
  }, []);

  const fetchHabits = async () => {
    try {
      const response = await axios.get(
        "https://habit-tracker-api-5iud.onrender.com/api/habits",
        {
          headers: {
            Authorization: token,
          },
        }
      );

      setHabits(response.data);
    } catch (error) {
      console.log("Fetch habits error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Calculate current streak
  const calculateStreak = (habit) => {
    if (!habit.completions || habit.completions.length === 0) {
      return 0;
    }

    let streak = 0;
    let currentDate = new Date();

    while (true) {
      const today = currentDate.toISOString().split("T")[0];

      const found = habit.completions.some(
        (completion) =>
          new Date(completion).toISOString().split("T")[0] === today
      );

      if (found) {
        streak++;
        currentDate.setDate(currentDate.getDate() - 1);
      } else {
        break;
      }
    }

    return streak;
  };

  // Get AI coaching
  const getAICoaching = async () => {
    setAiLoading(true);
    setAiError("");
    setCoaching("");

    try {
      const habitData = habits.map((habit) => ({
        name: habit.name,
        streak: calculateStreak(habit),
      }));

      console.log("Sending habits to AI:", habitData);
      console.log("Token exists:", !!token);

      const response = await axios.post(
        "https://habit-tracker-api-5iud.onrender.com/api/ai/coach",
        {
          habits: habitData,
        },
        {
          headers: {
            Authorization: token,
          },
        }
      );

      console.log("AI response:", response.data);

      setCoaching(response.data.coaching);
    } catch (error) {
      console.error("AI coaching error:", error);
      console.error("Server response:", error.response?.data);

      setAiError(
        error.response?.data?.error ||
          error.response?.data?.message ||
          "Unable to get AI coaching. Please try again."
      );
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">

      <Header />

      <main className="flex-1 w-full max-w-6xl mx-auto p-6">

        {loading ? (
          <div className="flex justify-center items-center min-h-[400px]">
            <h2 className="text-2xl font-semibold text-gray-600">
              Loading Habits...
            </h2>
          </div>
        ) : (
          <>
            <Form
              habits={habits}
              setHabits={setHabits}
            />

            {/* AI Habit Coach */}
            <div className="mt-8 bg-white rounded-2xl shadow-lg p-6 border border-cyan-100">

              <div className="text-center">

                <h2 className="text-2xl font-bold text-cyan-700">
                  AI Habit Coach
                </h2>

                <p className="text-gray-600 mt-2">
                  Get personalised motivation based on your current habits
                  and streaks.
                </p>

                <button
                  onClick={getAICoaching}
                  disabled={aiLoading || habits.length === 0}
                  className="mt-5 bg-cyan-700 hover:bg-cyan-800 disabled:bg-gray-400 text-white font-semibold px-6 py-3 rounded-xl transition duration-300"
                >
                  {aiLoading
                    ? "Getting Coaching..."
                    : "Get AI Coaching"}
                </button>

              </div>

              {aiLoading && (
                <div className="mt-6 text-center">

                  <p className="text-gray-600">
                    Your AI habit coach is reviewing your progress...
                  </p>

                </div>
              )}

              {aiError && !aiLoading && (
                <div className="mt-6 bg-red-50 border border-red-200 rounded-xl p-4">

                  <p className="text-red-600 font-medium text-center">
                    {aiError}
                  </p>

                </div>
              )}

              {coaching && !aiLoading && (
                <div className="mt-6 bg-cyan-50 border border-cyan-200 rounded-xl p-6">

                  <h3 className="text-xl font-bold text-cyan-800 mb-3">
                    Your Personalised Coaching
                  </h3>

                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {coaching}
                  </p>

                </div>
              )}

              {/* No habits */}
              {habits.length === 0 && (
                <p className="text-center text-gray-500 mt-5">
                  Add a habit first to receive personalised coaching.
                </p>
              )}

            </div>

            {/* Habit List */}
            <HabitList
              habits={habits}
              setHabits={setHabits}
            />

          </>
        )}

      </main>

      <Footer />

    </div>
  );
}

export default HabitPage;