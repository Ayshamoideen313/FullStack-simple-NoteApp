import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.js";
import cors from "cors";
import notesRoutes from "./routes/notes.js";


dotenv.config();

const app = express();
app.use(cors());

// Parse JSON body
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/notes", notesRoutes);


// Test route
app.get("/", (req, res) => {
  res.send("API running 🚀");
});

// Connect DB + Start server
connectDB();
const PORT = process.env.PORT || 5111;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
