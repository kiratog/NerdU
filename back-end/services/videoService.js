const Video = require('../models/Video');

async function saveVideos(videos) {
    const uniqueVideos = [
        ...new Map(
            videos.map(video => [video.videoId, video])
        ).values()
    ];

    console.log(
        `Saving ${uniqueVideos.length} unique videos`
    );

    const operations = uniqueVideos.map(video => ({
        updateOne: {
            filter: {
                videoId: video.videoId
            },

            update: {
                $set: video
            },

            upsert: true
        }
    }));

    return await Video.bulkWrite(operations);
}

module.exports = {
    saveVideos
};