import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "25mb" }));

// Server-side Gemini AI Philatelic Vision API route
app.post("/api/identify-stamp", async (req, res) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(400).json({ error: "GEMINI_API_KEY environment variable is not configured." });
    }

    const { imageBase64, mimeType = "image/jpeg", prompt } = req.body;
    if (!imageBase64) {
      return res.status(400).json({ error: "Missing imageBase64 parameter." });
    }

    const ai = new GoogleGenAI({ apiKey });
    
    // Clean base64 string
    const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, "");

    const defaultPrompt = `You are an expert philatelist and stamp appraisal specialist. Analyze the provided image of a postage stamp or stamp collection page:
1. Identify country of origin, denomination, year/era of issue, and topic (e.g., Space, Olympics, Royalty, Posthorn, Flora/Fauna, History).
2. Note key inscriptions, postmarks/cancellations, perforation quality, and condition.
3. Provide an estimated collector market value range (in USD) for used and mint conditions, and explain factors affecting rarity or value.
4. Format your response cleanly with clear markdown sections for Overview, Key Stamp Details, Philatelic Category, Condition & Postmark Assessment, and Estimated Market Value.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [
            { text: prompt || defaultPrompt },
            {
              inlineData: {
                data: cleanBase64,
                mimeType: mimeType,
              },
            },
          ],
        },
      ],
    });

    res.json({ result: response.text });
  } catch (err: any) {
    console.error("Gemini API Error:", err);
    res.status(500).json({ error: err.message || "Failed to analyze stamp image." });
  }
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", app: "Stamp Analyzer & Collection Valuer" });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Philately Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
