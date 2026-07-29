import axios from "axios";
import MiniCalendar from "./MiniCalendar";

function HabitCard({ habit, habits, setHabits }) {
  const token = localStorage.getItem("token");

  const calculateStreak = () => {
    if (habit.completions.length === 0) return 0;

    let streak = 0;
    let currentDate = new Date();

    while (true) {
      const date = currentDate.toISOString().split("T")[0];

      const found = habit.completions.some(
        (d) => new Date(d).toISOString().split("T")[0] === date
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

  const streak = calculateStreak();

  // Week 6 Timezone Fix
  const today = new Date().toISOString().split("T")[0];

  const completedToday = habit.completions.some(
    (date) => new Date(date).toISOString().split("T")[0] === today
  );

  const completeHabit = async () => {
    try {
      const response = await axios.post(
        `https://habit-tracker-api-5iud.onrender.com/api/habits/${habit._id}/complete`,
        {},
        {
          headers: {
            Authorization: token,
          },
        }
      );

      const updatedHabits = habits.map((h) => {
        if (h._id === habit._id) {
          return {
            ...h,
            completions: response.data.completions,
          };
        }

        return h;
      });

      setHabits(updatedHabits);
    } catch (error) {
      console.log(error);
      alert("Unable to complete habit");
    }
  };

  const deleteHabit = async () => {
    try {
      await axios.delete(
        `https://habit-tracker-api-5iud.onrender.com/api/habits/${habit._id}`,
        {
          headers: {
            Authorization: token,
          },
        }
      );

      setHabits(
        habits.filter((h) => h._id !== habit._id)
      );
    } catch (error) {
      console.log(error);
      alert("Unable to delete habit");
    }
  };

  return (
    <div className="border border-gray-300 rounded-lg shadow-md p-6 mb-6 bg-white">

      <h2 className="text-xl font-bold">
        {habit.name}
      </h2>

      <p className="text-gray-500">
        {habit.frequency}
      </p>

      <p className="mt-2 font-semibold">
        {streak} day streak
      </p>

      <button
        onClick={completeHabit}
        className={`mt-3 px-4 py-2 rounded-lg text-white ${
          completedToday
            ? "bg-green-600"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {completedToday ? "Completed Today" : "Mark Complete"}
      </button>

      <button
        onClick={deleteHabit}
        className="mt-3 ml-3 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
      >
        Delete
      </button>

      <MiniCalendar completions={habit.completions} />

    </div>
  );
}

export default HabitCard;