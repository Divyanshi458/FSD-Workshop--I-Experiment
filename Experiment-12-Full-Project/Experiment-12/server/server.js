import express from "express";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
import studentRoutes from "./routes/studentRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());

app.get("/api/health", (req, res) => res.json({ message: "Server is running successfully" }));
app.use("/api/students", studentRoutes);

const frontendPath = path.join(__dirname, "../client/dist");
app.use(express.static(frontendPath));
app.get("*", (req, res) => res.sendFile(path.join(frontendPath, "index.html")));

async function startServer() {
  try {
    if (!MONGO_URI) throw new Error("MONGO_URI environment variable is missing.");
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB Connected Successfully");
    app.listen(PORT, "0.0.0.0", () => console.log(`Server running on port ${PORT}`));
  } catch (error) {
    console.error("Server Error:", error.message);
    process.exit(1);
  }
}
startServer();
