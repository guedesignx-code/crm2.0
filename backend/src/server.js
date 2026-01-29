import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import leadsRouter from "./routes/leads.js";
import dashboardRouter from "./routes/dashboard.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/leads", leadsRouter);
app.use("/dashboard", dashboardRouter);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Erro interno." });
});

app.listen(port, () => {
  console.log(`ClinicFlow API listening on port ${port}`);
});
