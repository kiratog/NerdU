const channels = require("../data/channels");
const { classifyVideo } = require("./categoryService");
const Video = require("../models/Video")

const API_BASE = "https://www.googleapis.com/youtube/v3";

function getApiKey() {
    const apiKey = process.env.API_KEY;

    if (!apiKey) {
        throw new Error("API_KEY is missing from .env");
    }

    return apiKey;
}

/*
 * Get the uploads playlist belonging to a YouTube channel.
 *
 * This is useful while your channels.js only stores channelId.
 * Later, we can store uploadsPlaylistId there and remove this API call.
 */
async function getUploadsPlaylistId(channelId) {
    const url = new URL(`${API_BASE}/channels`);

    url.searchParams.set("part", "contentDetails");
    url.searchParams.set("id", channelId);
    url.searchParams.set("key", getApiKey());

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`YouTube API error: ${response.status}`);
    }

    const data = await response.json();

    if (!data.items?.length) {
        throw new Error(`Channel not found: ${channelId}`);
    }

    return data.items[0].contentDetails.relatedPlaylists.uploads;
}


/*
 * Get EVERY item from an uploads playlist.
 *
 * YouTube gives us at most 50 per request.
 * nextPageToken tells us whether another page exists.
 */
async function getAllVideosFromPlaylist(playlistId) {
    const allVideos = [];
    let pageToken = null;

    do {
        const url = new URL(`${API_BASE}/playlistItems`);

        url.searchParams.set("part", "snippet,contentDetails");
        url.searchParams.set("playlistId", playlistId);
        url.searchParams.set("maxResults", "50");
        url.searchParams.set("key", getApiKey());

        if (pageToken) {
            url.searchParams.set("pageToken", pageToken);
        }

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`YouTube API error: ${response.status}`);
        }

        const data = await response.json();

        allVideos.push(...(data.items || []));

        pageToken = data.nextPageToken || null;
    } while (pageToken);

    return allVideos;
}


/*
 * Get detailed information for many videos.
 *
 * videos.list accepts up to 50 IDs per request,
 * so we batch large channel catalogs.
 */
async function getAllVideoDetails(videoIds) {
    const allDetails = [];

    for (let i = 0; i < videoIds.length; i += 50) {
        const batch = videoIds.slice(i, i + 50);

        const url = new URL(`${API_BASE}/videos`);

        url.searchParams.set(
            "part",
            "snippet,statistics,contentDetails"
        );

        url.searchParams.set("id", batch.join(","));
        url.searchParams.set("key", getApiKey());

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`YouTube API error: ${response.status}`);
        }

        const data = await response.json();

        allDetails.push(...(data.items || []));
    }

    return allDetails;
}


/*
 * Convert YouTube's ISO 8601 duration into seconds.
 *
 * Examples:
 * PT4M32S    -> 272
 * PT12M41S   -> 761
 * PT1H8M20S  -> 4100
 */
function parseDuration(duration) {
    const match = duration.match(
        /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/
    );

    if (!match) {
        return 0;
    }

    const hours = Number(match[1] || 0);
    const minutes = Number(match[2] || 0);
    const seconds = Number(match[3] || 0);

    return hours * 3600 + minutes * 60 + seconds;
}


/*
 * Kill videos shorter than 5 minutes BEFORE normalization
 * and BEFORE they reach MongoDB.
 */
function filterEligibleVideos(videos) {
    return videos.filter((video) => {
        const durationSeconds = parseDuration(
            video.contentDetails?.duration || ""
        );

        return durationSeconds >= 300;
    });
}


/*
 * Convert the YouTube object into NerdU's own video format.
 */
function normalisedVideo(video) {
    const duration = video.contentDetails.duration;

    const normalised = {
        videoId: video.id,

        channelId: video.snippet.channelId,
        channelName: video.snippet.channelTitle,

        title: video.snippet.title,
        description: video.snippet.description || "",
        tags: video.snippet.tags || [],

        thumbnail:
            video.snippet.thumbnails?.maxres?.url ||
            video.snippet.thumbnails?.high?.url ||
            video.snippet.thumbnails?.medium?.url ||
            video.snippet.thumbnails?.default?.url ||
            null,
        
        categories: [],

        views: Number(video.statistics?.viewCount || 0),
        likes: Number(video.statistics?.likeCount || 0),
        comments: Number(video.statistics?.commentCount || 0),

        duration,
        durationSeconds: parseDuration(duration),

        publishedAt: video.snippet.publishedAt,
        categoryId: video.snippet.categoryId
    };

    normalised.categories = classifyVideo(normalised)

    return normalised;
}


/*
 * COMPLETE INGESTION PIPELINE FOR ONE CHANNEL
 *
 * 1. Find uploads playlist
 * 2. Fetch every upload
 * 3. Extract video IDs
 * 4. Fetch details in batches
 * 5. Remove <5 minute videos
 * 6. Normalize survivors
 */
async function getAllEligibleVideos(channel) {
    const playlistVideos =
        await getAllVideosFromPlaylist(channel.uploadsPlaylistId);

    console.log(
        `Found ${playlistVideos.length} playlist items`
    );

    const videoIds = playlistVideos
        .map((video) => video.contentDetails?.videoId)
        .filter(Boolean);

    console.log(
        `Found ${videoIds.length} video IDs`
    );

    const detailedVideos =
        await getAllVideoDetails(videoIds);

    console.log(
        `Fetched details for ${detailedVideos.length} videos`
    );

    const eligibleVideos =
        filterEligibleVideos(detailedVideos);

    console.log(
        `${eligibleVideos.length} videos survived the 5-minute filter`
    );

    return eligibleVideos.map(normalisedVideo);
}

async function getPlaylistPage(playlistId, pageToken = null) {
    const url = new URL(`${API_BASE}/playlistItems`);

    url.searchParams.set("part", "snippet,contentDetails");
    url.searchParams.set("playlistId", playlistId);
    url.searchParams.set("maxResults", "50");
    url.searchParams.set("key", getApiKey());

    if (pageToken) {
        url.searchParams.set("pageToken", pageToken);
    }

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`YouTube API error: ${response.status}`);
    }

    return response.json();
}

async function getVideoStatistics(videoIds) {
    const allStatistics = [];

    for (let i = 0; i < videoIds.length; i += 50) {
        const batch = videoIds.slice(i, i + 50);

        const url = new URL(`${API_BASE}/videos`);

        url.searchParams.set("part", "statistics");
        url.searchParams.set("id", batch.join(","));
        url.searchParams.set("key", getApiKey());

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`YouTube API error: ${response.status}`);
        }

        const data = await response.json();

        allStatistics.push(...(data.items || []));
    }

    return allStatistics;
}

async function getVideoStatistics(videoIds) {
    const allStatistics = [];

    for (let i = 0; i < videoIds.length; i += 50) {
        const batch = videoIds.slice(i, i + 50);

        const url = new URL(`${API_BASE}/videos`);

        url.searchParams.set("part", "statistics");
        url.searchParams.set("id", batch.join(","));
        url.searchParams.set("key", getApiKey());

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`YouTube API error: ${response.status}`);
        }

        const data = await response.json();

        allStatistics.push(...(data.items || []));
    }

    return allStatistics;
}

module.exports = {
    getPlaylistPage,
    getUploadsPlaylistId,
    getAllVideosFromPlaylist,
    getAllVideoDetails,
    parseDuration,
    filterEligibleVideos,
    normalisedVideo,
    getAllEligibleVideos,
    getVideoStatistics,
};