import mongoose from "mongoose";

const rankingSchema = new mongoose.Schema({
    rank: Number,
    type: String,
}, { _id: false });

const studioSchema = new mongoose.Schema({
    id: Number,
    name: String,
    isAnimationStudio: Boolean
}, { _id: false });

const characterSchema = new mongoose.Schema({
    id: Number,
    name: {
        full: String,
        native: String,
        alternative: [String]
    },
    role: String,
    image: { large: String, medium: String },
    voiceActors: [{
        id: Number,
        name: { full: String, native: String },
        language: String,
        image: { large: String, medium: String }
    }]
}, { _id: false });

const imageSchema = new mongoose.Schema({
    large: String,
    medium: String,
    small: String,
    color: String
}, { _id: false });

const animeSchema = new mongoose.Schema({
    id: { type: Number, required: true, unique: true },
    title: { romaji: String, english: String, native: String, userPreferred: String },
    description: String,
    genres: [String],
    tags: [{ name: String, rank: Number, category: String }],
    episodes: Number,
    duration: Number,
    season: String,
    seasonYear: Number,
    status: String,
    format: String,
    source: String,
    score: Number,
    averageScore: Number,
    popularity: Number,
    favourites: Number,
    images: { cover: imageSchema, banner: imageSchema, other: [imageSchema] },
    studios: [studioSchema],
    characters: [characterSchema],
    rankings: [rankingSchema],
    trailer: { id: String, site: String, thumbnail: String, url: String },
    externalLinks: [{ site: String, url: String }],
    recommendations: [{ id: Number, rating: Number, title: String }],
}, { timestamps: true });

const Anime = mongoose.model("Anime", animeSchema, "anime");

export default Anime;
