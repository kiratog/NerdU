const Video = require("../models/Video");

async function getRandomBatch(
    region,
    category = null,
    size = 10,
    excludedVideoIds = []
) {
    const match = {
        region,
        videoId: { $nin: excludedVideoIds }
    };

    if (category) {
        match.categories = category;
    }

    return Video.aggregate([
        {
            $match: match
        },
        {
            $sample: {
                size
            }
        }
    ]);
}

function chooseRegion() {
    const random = Math.random();

    if (random < 0.50) {
        return "high";
    } else if (random < 0.80) {
        return "mid";
    } else {
        return "low";
    }
}

async function getNextVideo(
    excludedVideoIds = [],
    category = null
) {
    const preferredRegion = chooseRegion();

    const regions = [
        preferredRegion,
        "high",
        "mid",
        "low"
    ];

    // Remove duplicate regions while preserving order.
    const regionOrder = [...new Set(regions)];

    for (const region of regionOrder) {
        let candidates = await getRandomBatch(
            region,
            category,
            10,
            excludedVideoIds
        );

        // If this region has no unseen videos,
        // try the same region without exclusions.
        if (!candidates.length && excludedVideoIds.length > 0) {
            candidates = await getRandomBatch(
                region,
                category,
                10,
                []
            );
        }

        if (!candidates.length) {
            continue;
        }

        const selectedVideo = candidates.reduce(
            (best, video) => {
                return video.nerdUScore > best.nerdUScore
                    ? video
                    : best;
            }
        );

        console.log(
            "SELECTED REGION:",
            region
        );

        console.log(
            "SELECTED CATEGORY:",
            category
        );

        console.log(
            "SELECTED SCORE:",
            selectedVideo.nerdUScore
        );

        return {
            video: selectedVideo,
            region,
            category
        };
    }

    return null;
}

module.exports = {
    getNextVideo,
};