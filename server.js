import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import geminiHandler from "./api/gemini.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: "2mb" }));
app.use(express.static(__dirname));

app.all("/api/gemini", (req, res) => geminiHandler(req, res));

app.listen(port, () => {
  console.log(`DigitalMediaHub running at http://localhost:${port}`);
});
