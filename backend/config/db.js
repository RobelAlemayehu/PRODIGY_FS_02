const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const MONGO_URL = process.env.MONGO_URL

const connectDB = async () => {
    try{
        const conn = await mongoose.connect(MONGO_URL)
        console.log("Connected to MongoDB")
    }catch (e) {
        console.error(e);
        process.exit(1);
    }
}


module.exports = connectDB;
