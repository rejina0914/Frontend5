function MiniCalendar({ completions }) {
  const today = new Date();
  const last7Days = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);

    const completed = completions.some((completion) => {
      return (
        new Date(completion).toISOString().split("T")[0] ===
        date.toISOString().split("T")[0]
      );
    });

    last7Days.push({
      day: date.toLocaleDateString("en-US", {
        weekday: "short",
      }),
      completed,
    });
  }

  return (
    <div className="mt-4">
      <h3 className="text-sm font-semibold mb-2">
        Last 7 Days
      </h3>

      <div className="flex gap-2">
        {last7Days.map((day, index) => (
          <div
            key={index}
            className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
              day.completed
                ? "bg-green-600"
                : "bg-gray-300 text-gray-700"
            }`}
          >
            {day.day[0]}
          </div>
        ))}
      </div>
    </div>
  );
}

export default MiniCalendar;