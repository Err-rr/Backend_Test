import express from "express"

const app = express(); // Create an Express application

app.use(express.json()); // Middleware to parse JSON request bodies

// Import routes
import userRoutes from "./routes/user.routes.js";       

// routes declaration
app.use("/api/v1/users", userRoutes); // Use user routes for /api/users endpoint

// example route: https://localhost:4000/api/v1/register

export default app;

