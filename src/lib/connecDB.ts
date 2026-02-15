import { MONGODB_URI } from "@/constants/constants";
import mongoose from "mongoose";

const mongoDBUrl = MONGODB_URI;

if (!mongoDBUrl) {
    throw new Error("URl in not configured");
}

let cached = global.mongoose

if (!cached) {
    cached = global.mongoose = { conn: null, promise: null }
}
const connectDB= async () => {
    try {
        if (cached.conn) {
            return cached.conn;
        }
        if(!cached.promise){
            cached.promise = mongoose.connect(mongoDBUrl).then((conn)=>conn.connection)
        }
        const conn = await cached.promise
        return conn;
    }
    catch (error) {
        console.error("mongoDB connection error", error);
    }

}

export default connectDB