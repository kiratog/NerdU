const Video = require("../models/Video");
const channels = require("../data/channels");

const {
    getPlaylistPage,
    getAllVideoDetails,
    getVideoStatistics,
    filterEligibleVideos,
    normalisedVideo
} = require("./youtubeService");

const { classifyVideo } = require("./categoryService");
const { calculateAllScores } = require("../utils/scoring");


// How many channels to sync at once. YouTube's API has a per-second/per-day
// quota, so this is a bounded pool rather than firing every channel at once —
// raise it if you have quota headroom and aren't seeing 429s, lower it if
// you start hitting rate limits.
const CHANNEL_SYNC_CONCURRENCY = 6;

async function mapWithConcurrency(items, limit, worker) {
    const results = new Array(items.length);
    let nextIndex = 0;

    async function runNext() {
        while (nextIndex < items.length) {
            const currentIndex = nextIndex++;
            results[currentIndex] = await worker(items[currentIndex], currentIndex);
        }
    }

    const poolSize = Math.min(limit, items.length) || 1;
    const workers = Array.from({ length: poolSize }, runNext);

    await Promise.all(workers);

    return results;
}


async function syncChannel(channel, existingVideoIds) {

    const newVideos = [];

    let pageToken = null;
    let foundKnownVideo = false;

    do {
        const page = await getPlaylistPage(
            channel.uploadsPlaylistId,
            pageToken
        );

        for (const item of page.items || []) {

            const videoId = item.contentDetails?.videoId;

            if (!videoId) {
                continue;
            }

            if (existingVideoIds.has(videoId)) {
                foundKnownVideo = true;
                break;
            }

            newVideos.push(item);

            // Remember it immediately so another channel/page
            // can't accidentally treat it as new again.
            existingVideoIds.add(videoId);
        }

        if (foundKnownVideo) {
            break;
        }

        pageToken = page.nextPageToken || null;

    } while (pageToken);


    if (!newVideos.length) {
        return [];
    }


    const newVideoIds = newVideos
        .map(item => item.contentDetails?.videoId)
        .filter(Boolean);


    const detailedVideos =
        await getAllVideoDetails(newVideoIds);


    const eligibleVideos =
        filterEligibleVideos(detailedVideos);


    return eligibleVideos.map(normalisedVideo);
}


async function syncAllChannels() {

    console.log(
        `Starting sync for ${channels.length} channels...`
    );


    // --------------------------------------------------
    // 1. Read existing catalog ONCE
    // --------------------------------------------------

    const existingVideos = await Video.find({}).lean();

    const existingVideoIds = new Set(
        existingVideos.map(video => video.videoId)
    );


    console.log(
        `Existing NerdU videos: ${existingVideos.length}`
    );


    // --------------------------------------------------
    // 2. Sync channels — up to CHANNEL_SYNC_CONCURRENCY at once instead of
    //    one at a time. existingVideoIds is a plain Set mutated inside
    //    syncChannel(); that stays safe under concurrency because Node
    //    only ever runs one piece of JS at a time, so each .add() still
    //    completes atomically between await points — no race condition.
    // --------------------------------------------------

    const channelResults = await mapWithConcurrency(
        channels,
        CHANNEL_SYNC_CONCURRENCY,
        async (channel) => {
            try {

                console.log(`Syncing ${channel.name}...`);

                const channelNewVideos =
                    await syncChannel(
                        channel,
                        existingVideoIds
                    );

                console.log(
                    `${channel.name}: ${channelNewVideos.length} new videos`
                );

                return channelNewVideos;

            } catch (error) {

                console.error(
                    `Failed to sync ${channel.name}:`,
                    error.stack || error
                );

                return [];
            }
        }
    );

    const newVideos = channelResults.flat();


    console.log(
        `Total new videos: ${newVideos.length}`
    );


    // --------------------------------------------------
    // 3. Combine existing + new videos IN MEMORY
    // --------------------------------------------------

    const videoMap = new Map();

    for (const video of existingVideos) {
        videoMap.set(video.videoId, video);
    }

    for (const video of newVideos) {
        videoMap.set(video.videoId, video);
    }


    let allVideos = [...videoMap.values()];


    // --------------------------------------------------
    // 4. Refresh statistics ONCE for existing videos
    // --------------------------------------------------

    const existingIds = existingVideos.map(
        video => video.videoId
    );


    if (existingIds.length) {

        console.log(
            `Refreshing statistics for ${existingIds.length} videos...`
        );


        const statistics =
            await getVideoStatistics(existingIds);


        const statisticsMap = new Map(
            statistics.map(video => [
                video.id,
                video.statistics
            ])
        );


        allVideos = allVideos.map(video => {

            const stats =
                statisticsMap.get(video.videoId);

            if (!stats) {
                return video;
            }


            return {
                ...video,

                views: Number(
                    stats.viewCount || 0
                ),

                likes: Number(
                    stats.likeCount || 0
                ),

                comments: Number(
                    stats.commentCount || 0
                ),

                statsUpdatedAt: new Date()
            };
        });
    }


    // --------------------------------------------------
    // 5. Give EVERY video its categories
    // --------------------------------------------------

    allVideos = allVideos.map(video => ({
        ...video,
        categories: classifyVideo(video)
    }));


    // --------------------------------------------------
    // 6. Calculate NerdU scores ONCE
    // --------------------------------------------------

    console.log(
        `Calculating scores for ${allVideos.length} videos...`
    );


    const scoredVideos =
        calculateAllScores(allVideos);


    // --------------------------------------------------
    // 7. Write final state ONCE
    // --------------------------------------------------

    const operations = scoredVideos.map(video => ({

        updateOne: {

            filter: {
                videoId: video.videoId
            },

            update: {
                $set: {

                    views: video.views,
                    likes: video.likes,
                    comments: video.comments,

                    title: video.title,
                    description: video.description,
                    tags: video.tags,

                    thumbnail: video.thumbnail,

                    channelId: video.channelId,
                    channelName: video.channelName,

                    duration: video.duration,
                    durationSeconds:
                        video.durationSeconds,

                    publishedAt:
                        video.publishedAt,

                    categoryId:
                        video.categoryId,

                    categories:
                        video.categories,
                    nerdUScore:
                        video.nerdUScore,

                    region:
                        video.region,

                    statsUpdatedAt:
                        video.statsUpdatedAt || new Date(),

                    scoreUpdatedAt:
                        new Date()
                }
                
            },

            upsert: true
        }
    }));


    if (operations.length) {

        const result =
            await Video.bulkWrite(operations);

        console.log(
            `MongoDB updated: ${result.modifiedCount} modified, ${result.upsertedCount} inserted`
        );
    }


    console.log("All channel syncs complete.");

    return {
        existingVideos: existingVideos.length,
        newVideos: newVideos.length,
        totalVideos: scoredVideos.length
    };
}


module.exports = {
    syncChannel,
    syncAllChannels
};