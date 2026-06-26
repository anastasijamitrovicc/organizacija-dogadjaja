import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        // Povlacenje sigurnog linka iz .env fajla
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDb is connected successfully");
    } catch (error) {
        console.error("Error connecting to MongoDb:", error);
        process.exit(1);
    }
};
export default connectDB;