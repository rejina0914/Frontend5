import HabitCard from "./HabitCard";

function HabitList({ habits, setHabits }) {
  return (
    <div className="max-w-5xl mx-auto mt-8">
      {habits.map((habit) => (
        <HabitCard
          key={habit._id}
          habit={habit}
          habits={habits}
          setHabits={setHabits}
        />
      ))}
    </div>
  );
}

export default HabitList;