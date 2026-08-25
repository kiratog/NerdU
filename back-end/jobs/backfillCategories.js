require("dotenv").config();

const connectDB = require("../config/db");
const Video = require("../models/Video");
const { classifyVideo } = require("../services/categoryService");

async function backfillCategories() {
    const videos = await Video.find(
        {},
        {
            _id: 1,
            videoId: 1,
            title: 1,
            description: 1,
            tags: 1
        }
    ).lean();

    console.log(`Found ${videos.length} videos.`);

    const operations = videos.map(video => ({
        updateOne: {
            filter: {
                _id: video._id
            },
            update: {
                $set: {
                    categories: classifyVideo(video)
                }
            }
        }
    }));

    if (operations.length === 0) {
        console.log("No videos to update.");
        return;
    }

    const result = await Video.bulkWrite(operations);

    console.log(`Matched: ${result.matchedCount}`);
    console.log(`Modified: ${result.modifiedCount}`);
}

async function main() {
    try {
        await connectDB();

        await backfillCategories();

        console.log("✅ Category backfill complete.");
        process.exit(0);
    } catch (error) {
        console.error("❌ Category backfill failed:", error);
        process.exit(1);
    }
}

main();