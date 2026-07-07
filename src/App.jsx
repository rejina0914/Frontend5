import { useState, useEffect } from "react";
import Header from "./components/Header";
import HabitList from "./components/HabitList";
import Form from "./components/Form";
import Footer from "./components/Footer";
import habitsData from "./data/habits";

function App() {
  const [habits, setHabits] = useState(habitsData);

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];

    const updatedHabits = habits.map((habit) => ({
      habit,
      completions: habit.completions.filter(
        (date) => date <= today
      ),
    }));

    setHabits(updatedHabits);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <main className="max-w-6xl mx-auto p-6">
        <Form habits={habits} setHabits={setHabits} />

        <HabitList
          habits={habits}
          setHabits={setHabits}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;