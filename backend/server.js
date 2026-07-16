const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let habits = [
  {
    id: 1,
    name: "Drink Water",
    frequency: "Daily",
    completions: [],
  },
];

app.get("/api/habits", (req, res) => {
  res.json(habits);
});

app.post("/api/habits", (req, res) => {
  const { name, frequency } = req.body;

  const newHabit = {
    id: habits.length + 1,
    name,
    frequency,
    completions: [],
  };

  habits.push(newHabit);

  res.json({
    message: "Habit Added",
    habit: newHabit,
  });
});

app.post("/api/habits/:id/complete", (req, res) => {
  const id = Number(req.params.id);

  const habit = habits.find((h) => h.id === id);

  if (!habit) {
    return res.json({
      message: "Habit Not Found",
    });
  }

  const today = new Date().toLocaleDateString();

  if (habit.completions.includes(today)) {
    return res.json({
      message: "Already Completed Today",
    });
  }

  habit.completions.push(today);

  res.json({
    message: "Habit Completed",
    completions: habit.completions,
  });
});

app.delete("/api/habits/:id", (req, res) => {
  const id = Number(req.params.id);

  habits = habits.filter((habit) => habit.id !== id);

  res.json({
    message: "Habit Deleted",
  });
});

app.get("/api/habits/:id/history", (req, res) => {
  const id = Number(req.params.id);

  const habit = habits.find((h) => h.id === id);

  if (!habit) {
    return res.json({
      message: "Habit Not Found",
    });
  }

  res.json(habit.completions);
});

app.listen(PORT, () => {
  console.log(`Server Running at http://localhost:${PORT}`);
});