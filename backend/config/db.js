
const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully!");

    } 
    catch (error) {
    console.error("MongoDB Connection Failed:");

    if (error.reason?.servers) {
        for (const [address, server] of error.reason.servers) {
            console.log("\nServer:", address);
            console.log("Server Error:", server.error?.message);
            console.log("Error Name:", server.error?.name);
        }
    }

    throw error;
}
};

module.exports = connectDB;
