const mongoose = require('mongoose');

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGOOSE_URI);
        console.log("DataBase connected!");
        console.log("Database:", mongoose.connection.name);
    } catch (error) {
        console.error("DataBase connection failed:", error.message);
        process.exit(1);
    }
}

module.exports = connectDB;