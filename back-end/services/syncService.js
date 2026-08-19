const Video = require("../models/Video");
const channels = require("../data/channels");

const {
    getPlaylistPage,
    getAllVideoDetails,
    getVideoStatistics,
    filterEligibleVideos,
    normalisedVideo
} = require("./youtubeService");


async function syncChannel(channel) {

    // --------------------------------------------------
    // 1. Get IDs of videos we already have in MongoDB
    // --------------------------------------------------

    const existingVideoIds = new Set(
        await Video.find(
            { channelId: channel.channelId },
            { videoId: 1, _id: 0 }
        ).distinct("videoId")
    );


    // --------------------------------------------------
    // 2. Find NEW uploads
    // --------------------------------------------------

    const newVideos = [];

    let pageToken = null;
    let foundKnownVideo = false;

    do {
        const page = await getPlaylistPage(
            channel.uploadsPlaylistId,
            pageToken
        );

        for (const item of page.items || []) {

            const videoId = item.contentDetails.videoId;

            if (existingVideoIds.has(videoId)) {
                foundKnownVideo = true;
                break;
            }

            newVideos.push(item);
        }

        if (foundKnownVideo) {
            break;
        }

        pageToken = page.nextPageToken || null;

    } while (pageToken);


    // --------------------------------------------------
    // 3. Process NEW videos
    // --------------------------------------------------

    let normalizedNewVideos = [];

    if (newVideos.length > 0) {

        const newVideoIds = newVideos.map(
            item => item.contentDetails.videoId
        );

        const detailedVideos =
            await getAllVideoDetails(newVideoIds);

        const eligibleVideos =
            filterEligibleVideos(detailedVideos);

        normalizedNewVideos =
            eligibleVideos.map(normalisedVideo);
    }


    // --------------------------------------------------
    // 4. Refresh statistics for EXISTING videos
    // --------------------------------------------------

    const existingVideos = await Video.find(
        { channelId: channel.channelId },
        { videoId: 1, _id: 0 }
    ).lean();

    const allExistingVideoIds = existingVideos.map(
        video => video.videoId
    );

    let updatedStatistics = [];

    if (allExistingVideoIds.length > 0) {

        updatedStatistics =
            await getVideoStatistics(allExistingVideoIds);

        const updateOperations = updatedStatistics.map(video => ({
            updateOne: {
                filter: {
                    videoId: video.id
                },

                update: {
                    $set: {
                        views: Number(
                            video.statistics?.viewCount || 0
                        ),

                        likes: Number(
                            video.statistics?.likeCount || 0
                        ),

                        comments: Number(
                            video.statistics?.commentCount || 0
                        ),

                        statsUpdatedAt: new Date()
                    }
                }
            }
        }));

        if (updateOperations.length > 0) {
            await Video.bulkWrite(updateOperations);
        }
    }


    // --------------------------------------------------
    // 5. Save NEW videos
    // --------------------------------------------------

    if (normalizedNewVideos.length > 0) {

        const newOperations = normalizedNewVideos.map(video => ({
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

        await Video.bulkWrite(newOperations);
    }


    // --------------------------------------------------
    // 6. Return sync summary
    // --------------------------------------------------

    return {
        channel: channel.name,

        newVideos: normalizedNewVideos.length,

        statisticsUpdated: updatedStatistics.length
    };
}

async function syncAllChannels() {
    console.log(`Starting sync for ${channels.length} channels...`);

    for (const channel of channels) {
        try {
            console.log(`Syncing ${channel.name}...`);

            const result = await syncChannel(channel);

            console.log(
                `${channel.name}:`,
                result
            );
        } catch (error) {
            console.error(
                `Failed to sync ${channel.name}:`,
                error.message
            );
        }
    }

    console.log("All channel syncs complete.");
}


module.exports = {
    syncChannel,
    syncAllChannels,
};