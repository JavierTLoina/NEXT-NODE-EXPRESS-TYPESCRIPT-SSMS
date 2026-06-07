import express from "express";
import guitarRoutes from "./routes/guitarRoutes.js";

const app = express();
app.use(express.json());

app.use("/api/guitars", guitarRoutes);
export default app;
