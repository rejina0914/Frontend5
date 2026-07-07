import HabitCard from "./HabitCard";

function HabitList({ habits, setHabits }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
      {habits.map((habit) => (
        <HabitCard
          key={habit.id}
          habit={habit}
          habits={habits}
          setHabits={setHabits}
        />
      ))}
    </div>
  );
}

export default HabitList;