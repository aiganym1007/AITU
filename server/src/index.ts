import "dotenv/config";
import express from "express";
import rateLimit from "express-rate-limit";
import { authRouter } from "./auth.js";
import { apiRouter } from "./routes.js";

for (const key of ["GEMINI_API_KEY", "JWT_SECRET"]) {
  if (!process.env[key]) {
    console.error(`Не задана переменная окружения ${key}.`);
    process.exit(1);
  }
}

const app = express();
app.use(express.json({ limit: "50kb" }));

const frontendOrigin = process.env.FRONTEND_ORIGIN;
app.use((req, res, next) => {
  const origin = req.get("Origin");
  if (origin && origin === frontendOrigin) {
    res.setHeader("Access-Control-Allow-Origin", frontendOrigin);
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, OPTIONS");
    res.setHeader("Vary", "Origin");
  }
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

app.get("/health", (_req, res) => res.json({ ok: true }));

// Общий лимит и отдельный, более жёсткий лимит на запросы к ИИ (они стоят денег)
app.use("/api", rateLimit({ windowMs: 60_000, limit: 120 }));
app.use("/api/chat", rateLimit({ windowMs: 60_000, limit: 15 }));

app.use("/api", authRouter);
app.use("/api", apiRouter);

const port = Number(process.env.PORT ?? 3001);
app.listen(port, "0.0.0.0", () => console.log(`API listening on port ${port}`));
