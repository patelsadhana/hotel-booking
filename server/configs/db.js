import mongoose from "mongoose";
const connectDB = async () => {
    try {
        console.log("Attempting to connect to MongoDB...");
        mongoose.connection.on('connected', () => console.log("Database Connected"));
        mongoose.connection.on('error', (err) => console.log("Database connection error:", err));
        const uri = process.env.MONGODB_URI.includes('?')
            ? process.env.MONGODB_URI.replace('?', 'hotel-booking?')
            : `${process.env.MONGODB_URI}/hotel-booking`;
        console.log("URI:", uri);
        await mongoose.connect(uri);
        console.log("Mongoose connect promise resolved.");
    } catch (error) {
        console.log("Catch block error:", error.message);
    }
}

export default connectDB;