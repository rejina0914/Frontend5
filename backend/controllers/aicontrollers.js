const axios = require("axios");

const getAICoaching = async (req, res) => {
  try {
    const { habits } = req.body;

    if (!habits || !Array.isArray(habits)) {
      return res.status(400).json({
        message: "Habits data is required",
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        message: "Gemini API key is not configured",
      });
    }

    const habitSummary = habits
      .map(
        (habit) =>
          `Habit: ${habit.name}, Current streak: ${habit.streak} days`
      )
      .join("\n");

    const prompt = `
You are a friendly and motivating habit coach.

Review the user's habits and current streaks below:

${habitSummary}

Give personalised motivational advice.

Your response should:

1. Celebrate the user's progress.
2. Mention their strongest streak.
3. Give practical advice for habits with lower streaks.
4. Encourage consistency.
5. Be positive and easy to understand.
6. Keep the response concise.

Do not mention that you are an AI.
`;

    const response = await axios.post(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
      },
      {
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY,
        },
      }
    );

    const coaching =
      response.data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!coaching) {
      return res.status(500).json({
        message: "No coaching response received from Gemini",
      });
    }

    return res.status(200).json({
      message: "AI coaching generated successfully",
      coaching,
    });
  } catch (error) {
    console.error(
      "Gemini Error:",
      error.response?.data || error.message
    );

    return res.status(500).json({
      message: "Failed to generate AI coaching",
      error:
        error.response?.data?.error?.message ||
        error.message,
    });
  }
};

module.exports = {
  getAICoaching,
};