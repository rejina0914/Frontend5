function MiniCalendar({ days }) {
  const weekDays = ["M", "T", "W", "T", "F", "S", "S"];

  return (
    <div className="mt-4">
      <h3 className="text-sm font-semibold mb-2">Last 7 Days</h3>

      <div className="flex gap-2">
        {weekDays.map((day, index) => (
          <div
            key={index}
            className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-medium
              ${
                days[index]
                  ? "bg-green-500"
                  : "bg-gray-300 text-gray-700"
              }`}
          >
            {day}
          </div>
        ))}
      </div>
    </div>
  );
}

export default MiniCalendar;