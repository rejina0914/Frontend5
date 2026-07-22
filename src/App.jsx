import { useState, useEffect } from "react";
import axios from "axios";
import Header from "./components/Header";
import HabitList from "./components/HabitList";
import Form from "./components/Form";
import Footer from "./components/Footer";

function App() {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/habits")
      .then((response) => {
        setHabits(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <main className="max-w-6xl mx-auto p-6">

        {loading ? (
          <h2 className="text-center text-xl">Loading Habits...</h2>
        ) : (
          <>
            <Form habits={habits} setHabits={setHabits} />

            <HabitList
              habits={habits}
              setHabits={setHabits}
            />
          </>
        )}

      </main>

      <Footer />
    </div>
  );
}

export default App;