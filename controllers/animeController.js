// controllers/animeController.js
import fetch from "node-fetch";
import Anime from "../models/Anime.js";

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export const fetchAndSaveAnime = async (req, res) => {
    let page = 1;
    let hasNextPage = true;

    try {
        while (hasNextPage) {
            const query = `
        query ($page: Int, $perPage: Int) {
          Page(page: $page, perPage: $perPage) {
            pageInfo { hasNextPage }
            media(type: ANIME) {
              id
              title { romaji english native userPreferred }
              description
              genres
              tags { name rank category }
              episodes
              duration
              season
              seasonYear
              status
              format
              source
              averageScore
              popularity
              favourites
              coverImage { extraLarge large medium color }
              bannerImage
              studios { nodes { id name } }
              characters {
                edges {
                  role
                  voiceActors {
                    id
                    name { full native }
                    language
                    image { large medium }
                  }
                  node {
                    id
                    name { full native alternative }
                    image { large medium }
                  }
                }
              }
              rankings { rank type }
              trailer { id site thumbnail }
              externalLinks { site url }
              recommendations {
                edges {
                  node {
                    id
                    rating
                    mediaRecommendation {
                      id
                      title { romaji english native }
                    }
                  }
                }
              }
            }
          }
        }
      `;

            const variables = { page, perPage: 50 };
            const response = await fetch("https://graphql.anilist.co", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ query, variables }),
            });

            if (!response.ok) {
                const errText = await response.text();
                console.error(`AniList API error: ${response.status} ${response.statusText}`, errText);
                break;
            }

            const data = await response.json();

            if (!data.data?.Page?.media) {
                console.error("AniList returned no data or invalid structure:", JSON.stringify(data, null, 2));
                break;
            }

            const media = data.data.Page.media;

            const animeList = media.map((a) => {
                const trailerUrl = a.trailer?.site === "youtube" && a.trailer?.id
                    ? `https://www.youtube.com/watch?v=${a.trailer.id.trim()}`
                    : null;

                const characters = a.characters?.edges?.map((c) => ({
                    id: c.node.id,
                    name: c.node.name,
                    role: c.role,
                    image: c.node.image,
                    voiceActors: c.voiceActors?.map((va) => ({
                        id: va.id,
                        name: va.name,
                        language: va.language,
                        image: va.image,
                    })) || [],
                })) || [];

                return {
                    id: a.id,
                    title: a.title,
                    description: a.description || "",
                    genres: a.genres || [],
                    tags: a.tags || [],
                    episodes: a.episodes || 0,
                    duration: a.duration || 0,
                    season: a.season || null,
                    seasonYear: a.seasonYear || null,
                    status: a.status || null,
                    format: a.format || null,
                    source: a.source || null,
                    averageScore: a.averageScore || 0,
                    popularity: a.popularity || 0,
                    favourites: a.favourites || 0,
                    images: {
                        cover: a.coverImage || {},
                        banner: { large: a.bannerImage || null },
                        other: [],
                    },
                    studios: a.studios?.nodes || [],
                    characters,
                    rankings: a.rankings || [],
                    trailer: {
                        id: a.trailer?.id || null,
                        site: a.trailer?.site || null,
                        thumbnail: a.trailer?.thumbnail || null,
                        url: trailerUrl,
                    },
                    externalLinks: a.externalLinks || [],
                    recommendations: a.recommendations?.edges?.map((r) => ({
                        id: r.node.id,
                        rating: r.node.rating,
                        recommendation: r.node.mediaRecommendation
                            ? {
                                id: r.node.mediaRecommendation.id,
                                title: r.node.mediaRecommendation.title || {},
                            }
                            : null,
                    })) || [],
                };
            });

            for (const anime of animeList) {
                try {
                    await Anime.updateOne({ id: anime.id }, { $set: anime }, { upsert: true });
                } catch (dbErr) {
                    console.error(`Failed to save anime ID ${anime.id}:`, dbErr.message);
                }
            }

            console.log(`Page ${page} saved with ${animeList.length} anime`);
            hasNextPage = data.data.Page.pageInfo.hasNextPage;
            page++;
            await delay(700); // AniList rate-limit
        }

        console.log(`All data fetched successfully!`);
        if (res) res.status(200).json({ message: "All anime saved successfully!" });
    } catch (err) {
        console.error("Unexpected Error:", err);
        if (res) res.status(500).json({ error: "Failed to fetch/save anime" });
    }
};
