const mongoose = require("mongoose");

const videoSchema = new mongoose.Schema(
    {
        videoId: {
            type: String,
            required: true,
            unique: true,
        },
        channelId: {
            type: String,
            required: true,
        },
        channelName: {
            type: String,
            required: true,
        },
        title:String,
        description: String,
        tags: [String],
        thumbnail: String,

        categories: {
            type: [String],
            default: []
        },

        views: Number,
        likes: Number,
        comments: Number,

        duration: String,
        durationSeconds: {
            type: Number,
            required: true
        },
        nerdUScore: {
            type: Number,
        },
        region: {
            type: String,
            enum: ["high", "mid", "low"],
        },

        publishedAt: String,
        categoryId: String
    },
    {
        timestamps: true
    }
)

videoSchema.index({
    categories: 1,
    nerdUScore: -1
})

module.exports = mongoose.model("Video", videoSchema);