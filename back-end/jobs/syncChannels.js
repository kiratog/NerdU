require("dotenv").config();

const connectDB = require("../config/db");
const { syncAllChannels } = require("../services/syncService");

async function main() {
    try {
        await connectDB();

        await syncAllChannels();

        console.log("Sync job finished.");
        process.exit(0);
    } catch (error) {
        console.error("Sync job failed:", error);
        process.exit(1);
    }
}

main();