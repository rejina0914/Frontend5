import Header from "./components/Header";
import HabitList from "./components/HabitList";
import Form from "./components/Form";
import Footer from "./components/Footer";
import habits from "./data/habits";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <main className="max-w-6xl mx-auto p-6">
        <Form />
        <HabitList habits={habits} />
      </main>

      <Footer />
    </div>
  );
}

export default App;