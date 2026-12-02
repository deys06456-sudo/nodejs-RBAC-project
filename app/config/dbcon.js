const mongoose = require("mongoose");
const DBConnection = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URL);
        console.log("Database connected:", conn.connection.name);
    } catch (error) {
        console.log("Database Connection Failed:", error.message);
    }
};
module.exports = DBConnection;
