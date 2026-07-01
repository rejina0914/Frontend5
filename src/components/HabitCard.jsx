import MiniCalendar from "./MiniCalendar";

function HabitCard({ habit }) {
  return (
    <div className="border border-gray-300 rounded-lg shadow-md p-6 mb-6 bg-white">
      <h2 className="text-xl font-bold">{habit.name}</h2>

      <p className="text-gray-500">{habit.frequency}</p>

      <p className="mt-2">{habit.streak} day streak</p>

      <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg">
        {habit.completed ? "Completed Today" : "Mark Complete"}
      </button>

      <MiniCalendar days={habit.days} />
    </div>
  );
}

export default HabitCard;