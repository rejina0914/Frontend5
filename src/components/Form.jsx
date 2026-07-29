import { useState } from "react";
import axios from "axios";

function Form({ habits, setHabits }) {
  const [habitName, setHabitName] = useState("");
  const [frequency, setFrequency] = useState("Daily");

  const token = localStorage.getItem("token");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (habitName.trim() === "") return;

    try {
      const response = await axios.post("https://habit-tracker-api-5iud.onrender.com/api/habits",
        {
          name: habitName,
          frequency: frequency,
        },
        {
          headers: {
            Authorization: token,
          },
        }
      );

      setHabits([...habits, response.data]);

      alert("Habit Added!");

      setHabitName("");
      setFrequency("Daily");

    } catch (error) {
      console.log(error);
      alert("Unable to add habit");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-lg mt-8">
      <form onSubmit={handleSubmit}>
        <div className="mb-5">
          <label className="block text-gray-700 font-semibold mb-2">
            Habit Name
          </label>

          <input
            type="text"
            placeholder="e.g. Drink Water"
            value={habitName}
            onChange={(e) => setHabitName(e.target.value)}
            className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 font-semibold mb-2">
            Frequency
          </label>

          <select
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-green-800"
          >
            <option value="Daily">Daily</option>
            <option value="Weekly">Weekly</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-green-800 hover:bg-green-700 text-white font-semibold py-3 rounded-md transition duration-300"
        >
          Add Habit
        </button>
      </form>
    </div>
  );
}

export default Form;