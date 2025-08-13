import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import userRoutes from "./routes/userRoutes";
import todoRoutes from "./routes/todoRoutes";
import { authenticateToken } from "./middlewares/auth";

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Public routes
app.use("/users", userRoutes);

// Protected TODO routes (require JWT)
app.use("/todos", authenticateToken, todoRoutes);

export default app;
