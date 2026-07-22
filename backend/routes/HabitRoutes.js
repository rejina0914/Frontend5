const express = require("express");
const router = express.Router();

const Habit = require("../models/Habit");

router.get("/", async (req, res) => {
  try {
    const habits = await Habit.find();
    res.json(habits);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


router.post("/", async (req, res) => {
  try {
    const newHabit = new Habit({
      name: req.body.name,
      frequency: req.body.frequency,
    });

    const savedHabit = await newHabit.save();

    res.json(savedHabit);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/:id/complete", async (req, res) => {
  try {
    const habit = await Habit.findById(req.params.id);

    if (!habit) {
      return res.status(404).json({
        message: "Habit Not Found",
      });
    }

    const today = new Date().toDateString();

    const alreadyCompleted = habit.completions.some(
      (date) => new Date(date).toDateString() === today
    );

    if (alreadyCompleted) {
      return res.json({
        message: "Already Completed Today",
      });
    }

    habit.completions.push(new Date());

    await habit.save();

    res.json({
      message: "Habit Completed",
      completions: habit.completions,
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deletedHabit = await Habit.findByIdAndDelete(req.params.id);

    if (!deletedHabit) {
      return res.status(404).json({
        message: "Habit Not Found",
      });
    }

    res.json({
      message: "Habit Deleted",
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/:id/history", async (req, res) => {
  try {
    const habit = await Habit.findById(req.params.id);

    if (!habit) {
      return res.status(404).json({
        message: "Habit Not Found",
      });
    }

    res.json(habit.completions);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;