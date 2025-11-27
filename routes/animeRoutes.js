import express from "express";
import { fetchAndSaveAnime } from "../controllers/animeController.js";

const router = express.Router();

// Route to fetch & save all anime
router.get("/fetch-save", fetchAndSaveAnime);

export default router;
