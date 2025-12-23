import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import { verifyToken } from "./auth.js";
import rateLimiter from "./rateLimiter.js";
import { fetchSectorNews } from "./services/dataCollector.js";
import { analyzeSector } from "./services/geminiAnalyzer.js";
import { generateMarkdown } from "./services/reportGenerator.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use(rateLimiter);

app.get("/analyze/:sector", verifyToken, async (req, res) => {
  try {
    const { sector } = req.params;

    // Input validation
    if (!/^[a-zA-Z ]{3,30}$/.test(sector)) {
      return res.status(400).json({ error: "Invalid sector name" });
    }

    const marketData = await fetchSectorNews(sector);
    const aiAnalysis = await analyzeSector(sector, marketData);
    const report = generateMarkdown(sector, aiAnalysis, marketData);

    res.json({ report });

  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Server running at http://localhost:${process.env.PORT}`);
});
