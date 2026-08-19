const express = require("express");
const cors = require("cors");
require('dotenv').config();

const channels = require('./data/channels')
const { getAllEligibleVideos } = require('./services/youtubeService')
const connectDB = require('./config/db')
const {saveVideos} = require('./services/videoService');
const {getNextVideo} = require("./services/recommendationService");
const { scoreAllVideos } = require("./utils/scoring");
const Video = require("./models/Video");
const { syncChannel } = require("./services/syncService");

connectDB();
const app = express()

app.use(cors());
console.log("CORS middleware registered");
app.use(express.json());

app.get('/', (req, res) => {
    res.send("NerdU server is running!")
});

app.get('/api/next-video', async (req, res) => {
    try {
        const excluded = req.query.exclude ? req.query.exclude.split(',') : [];
        const result = await getNextVideo(excluded);

        if(!result){
            return res.status(404).json({
                message: "No videos available!"
            })
        }
        res.json(result);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to load Next video"
        });
    }
});

app.listen(5006 , () => {
    console.log("Server running on http://localhost:5006")
})