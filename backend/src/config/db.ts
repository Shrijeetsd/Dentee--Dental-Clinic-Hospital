import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

const connectDB = async () => {
    try {
        const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/dentee';

        try {
            // Try connecting to local MongoDB first
            const conn = await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 2000 });
            console.log(`MongoDB Connected: ${conn.connection.host}`);
        } catch (err) {
            console.log('Local MongoDB not found, starting in-memory MongoDB...');
            // Fallback to in-memory MongoDB
            const mongod = await MongoMemoryServer.create();
            const uri = mongod.getUri();
            const conn = await mongoose.connect(uri);
            console.log(`In-Memory MongoDB Connected: ${conn.connection.host}`);
        }
    } catch (error: any) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

export default connectDB;
