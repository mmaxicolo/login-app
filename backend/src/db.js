import mongoose from "mongoose";
import { DATABASE_URL } from "./config.js";

export const db = async () => {
    try {
        if(!DATABASE_URL) throw new Error("Base de datos sin configurar");
        await mongoose.connect(DATABASE_URL);
        console.log("db is connnected");
    } catch (error) {
        console.log(error);
    }
} 