require("dotenv").config();

const connectDB = require("../config/db");
const Video = require("../models/Video");
const {
    scoreCategory,
    normalizeText
} = require("../services/categoryService");
const CATEGORY_RULES = require("../data/categories");

async function main() {
    await connectDB();

    const videos = await Video.aggregate([
        { $sample: { size: 20 } }
    ]);

    for (const video of videos) {
        const text = normalizeText([
            video.title,
            video.description,
            ...(video.tags || [])
        ].filter(Boolean).join(" "));

        console.log("\n-----------------------------------");
        console.log("TITLE:", video.title);

        for (const [category, rules] of Object.entries(CATEGORY_RULES)) {
            const result = scoreCategory(video, rules);

            if (result.score !== 0) {
                console.log(
    `${category}:`,
    JSON.stringify(result, null, 2)
);
            }
        }
    }

    process.exit(0);
}

main().catch(error => {
    console.error("Category test failed:", error);
    process.exit(1);
});