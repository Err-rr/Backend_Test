import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/database.js";

const app = express();

dotenv.config();

const startServer = async () => {
    try {
        await connectDB();

        app.on("error", (error) => {
            console.error("Error starting the server:", error);
            throw error;
        });

        app.listen(process.env.PORT || 8000, () => {
            console.log(`Server is running on port ${process.env.PORT || 8000}`);
        });

    } catch (error) {
        console.error("Failed to start the server:", error);
    }
};

startServer();