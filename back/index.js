require("dotenv").config();
const express = require("express");
const OpenAI = require("openai");

const app = express();
app.use(express.json());

const PORT = 3001;

const openai = new OpenAI({
  apiKey: process.env.AI_KEY,
  baseURL: process.env.AI_URL,
});

const allowedLanguages = {
  spanish: "Spanish",
  japanese: "Japanese",
  french: "French",
  persian: "Persian",
};

app.post("/api/translate", async (req, res) => {
  try {
    const { text, targetLanguage } = req.body;

    if (!text || !targetLanguage) {
      return res.status(400).json({
        error: "Both text and targetLanguage are required.",
      });
    }

    const estimatedMaxOutputTokens = Math.max(100, Math.ceil(text.length / 2));

    const normalizedLanguage = String(targetLanguage).trim().toLowerCase();
    const language = allowedLanguages[normalizedLanguage];

    if (!language) {
      return res.status(400).json({
        error: "Supported target languages are: spanish, japanese, french.",
      });
    }

    const response = await openai.responses.create({
      model: "gpt-5.4-nano",
      input: [
        {
          role: "developer",
          content: `Translate the user's English text into ${language}. Return only the translation.`,
        },
        {
          role: "user",
          content: text,
        },
      ],
      reasoning: {
        effort: "none",
      },
      text: {
        verbosity: "low",
      },
      temperature: 0,
    });

    res.json({
      translateResponse: response.output_text.trim(),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: error.message || "Something went wrong.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`App is listening on port ${PORT}`);
});
