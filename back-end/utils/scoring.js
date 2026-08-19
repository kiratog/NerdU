const Video = require('../models/Video');

function getLikesRate(video) {
    if(!video.views || video.views === 0){
        return 0;
    }

    return video.likes / video.views;
}

function normalise(value, min, max){
    if(min === max) return 0.5;

    return (value-min)/(max-min);
}

function calculateLikeScore(videos){
    const rates = videos.map(getLikesRate);

    const min = Math.min(...rates);
    const max = Math.max(...rates);

    return videos.map(video => {
        const likeRate = getLikesRate(video);

        return {
            ...video,
            likeRate,
            likeScore: normalise(likeRate, min, max),
        };
    });
}

function getViewScore(video){
    return Math.log10(video.views+1);
}

function calculateViewScore(videos){
    const viewValues = videos.map(getViewScore);

    const min = Math.min(...viewValues);
    const max = Math.max(...viewValues);

    return videos.map(video => {
        const viewScore = getViewScore(video);

        return {
            ...video,
            viewScore: normalise(viewScore, min, max)
        };
    });
}

function getFreshnessScore(video){
    const ageInDay = (Date.now() - new Date(video.publishedAt).getTime()) / (1000 * 60 * 60 * 24);
    return 1/(1+ageInDay/365);
}

function calculateFreshnessScore(videos){
    const freshnessValues = videos.map(getFreshnessScore);

    const min = Math.min(...freshnessValues);
    const max = Math.max(...freshnessValues);

    return videos.map(video => {
        const freshness = getFreshnessScore(video);

        return {
            ...video,
            freshness,
            freshnessScore: normalise(freshness, min, max),
        };
    });
}

function getCommentRate(video){
    if(!video.views || video.views === 0){
        return 0;
    }

    return video.comments / video.views;
}

function calculateCommentScore(videos){
    const commentRates = videos.map(getCommentRate);

    const min = Math.min(...commentRates);
    const max = Math.max(...commentRates);

    return videos.map(video => {
        const commentRate = getCommentRate(video);

        return {
            ...video,
            commentRate,
            commentScore: normalise(commentRate, min, max),
        };
    });
}

function calculateNerdUScore(videos){
    return videos.map(video => {
        const nerdUScore = video.likeScore*0.50 + video.viewScore*0.20 + video.commentScore*0.10 + video.freshnessScore*0.20

        return {
            ...video,
            nerdUScore,
        }
    });
}
function assignRegions(videos) {
    const sortedVideos = [...videos].sort(
        (a, b) => b.nerdUScore - a.nerdUScore
    );

    const total = sortedVideos.length;

    const highEnd = Math.ceil(total * 0.33);
    const midEnd = Math.ceil(total * 0.66);

    return sortedVideos.map((video, index) => {
        let region;

        if (index < highEnd) {
            region = "high";
        } else if (index < midEnd) {
            region = "mid";
        } else {
            region = "low";
        }

        return {
            ...video,
            region
        };
    });
}

function calculateAllScores(videos) {
    let scoredVideos = videos;

    scoredVideos = calculateLikeScore(scoredVideos);
    scoredVideos = calculateViewScore(scoredVideos);
    scoredVideos = calculateFreshnessScore(scoredVideos);
    scoredVideos = calculateCommentScore(scoredVideos);
    scoredVideos = calculateNerdUScore(scoredVideos);
    scoredVideos = assignRegions(scoredVideos);

    return scoredVideos;
}
async function scoreAllVideos() {
    const videos = await Video.find({}).lean();

    const scoredVideos = calculateAllScores(videos);
    return scoredVideos;
}

module.exports = {
    calculateAllScores,
    scoreAllVideos,
}