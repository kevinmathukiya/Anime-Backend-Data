import express from "express";
import dotenv from "dotenv";
import connectDB from "./db.js";
import animeRoutes from "./routes/animeRoutes.js";

dotenv.config();
const app = express();
app.use(express.json());

app.use("/api/anime", animeRoutes);

const PORT = process.env.PORT || 8000;

connectDB().then(() => {
    app.listen(PORT, () =>
        console.log(`Server running on port ${PORT}`)
    );
}).catch(err => {
    console.error("Failed to connect to the database", err);
    process.exit(1);
});
