import express from "express";
import dotenv from "dotenv";
import {connectDB} from "./config/db.js";
import instructorRoutes from "./routes/instructorRoutes.js";
import n from "node:dns/promises";
import cors from "cors";
n.setServers(["1.1.1.1","8.8.8.8"])

dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cors(
    {
       // origin: 'http://localhost:5173'
    }
))
app.use("/instructors", instructorRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`http://localhost:${PORT}/instructors`);
});

