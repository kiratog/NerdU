const Video = require("../models/Video");

async function getRandomBatch(region, size = 10, excludedVideoIds = []) {
    return Video.aggregate([
        {
            $match: {
                region,
                videoId: { $nin: excludedVideoIds }
            }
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

async function getNextVideo(excludedVideoIds = []) {
    const region = chooseRegion();

    let candidates = await getRandomBatch(
        region,
        10,
        excludedVideoIds
    );
    let reset = false;
    if (!candidates.length) {
        reset = true;
        candidates = await getRandomBatch(
            region,
            10,
            []
        );
    }
    if (!candidates.length) {
        return null;
    }

    const selectedVideo = candidates.reduce((best, video) => {
        return video.nerdUScore > best.nerdUScore
            ? video
            : best;
    });
    console.log("SELECTED SCORE:", selectedVideo.nerdUScore);
    return {
        video: selectedVideo,
        region,
    };
}

module.exports = {
    getNextVideo,
};