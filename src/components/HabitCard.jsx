import MiniCalendar from "./MiniCalendar";

function HabitCard({ habit, habits, setHabits }) {
  const today = new Date().toISOString().split("T")[0];

  const completedToday = habit.completions.includes(today);

  const calculateStreak = () => {
    if (habit.completions.length === 0) return 0;

    let streak = 0;
    let currentDate = new Date();

    while (true) {
      const date = currentDate.toISOString().split("T")[0];

      if (habit.completions.includes(date)) {
        streak++;
        currentDate.setDate(currentDate.getDate() - 1);
      } else {
        break;
      }
    }

    return streak;
  };

  const streak = calculateStreak();

  const toggleCompletion = () => {
    const updatedHabits = habits.map((h) => {
      if (h.id !== habit.id) return h;

      return {
        ...h,
        completions: completedToday
          ? h.completions.filter((date) => date !== today)
          : [...h.completions, today],
      };
    });

    setHabits(updatedHabits);
  };

  const deleteHabit = () => {
    const updatedHabits = habits.filter((h) => h.id !== habit.id);
    setHabits(updatedHabits);
  };

  return (
    <div className="border border-gray-300 rounded-lg shadow-md p-6 mb-6 bg-white">
      <h2 className="text-xl font-bold">{habit.name}</h2>

      <p className="text-gray-500">{habit.frequency}</p>

      <p className="mt-2 font-semibold">
        {streak} day streak
      </p>

      <button
        onClick={toggleCompletion}
        className={`mt-3 px-4 py-2 rounded-lg text-white ${
          completedToday
            ? "bg-green-600"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
      >{completedToday ? "Completed Today" : "Mark Complete"}
      </button>

      <button onClick={deleteHabit}className="mt-3 ml-3 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg">
        Delete
      </button>

      <MiniCalendar completions={habit.completions} />
    </div>
  );
}

export default HabitCard;