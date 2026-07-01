import HabitCard from "./HabitCard";

function HabitList({ habits }) {
  return (
    <div className="max-w-5xl mx-auto mt-8">
      {habits.map((habit) => (
        <HabitCard key={habit.id} habit={habit} />
      ))}
    </div>
  );
}

export default HabitList;