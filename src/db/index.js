import mongoose from "mongoose";
import { dbName } from "../constants.js";
const connectDB = async() => {
    try{
        console.log("URI =", process.env.MONGODB_URI);
console.log("DB Name =", dbName);
        await mongoose.connect(`${process.env.MONGODB_URI}/${dbName}`)
    }
    catch(error){
        console.log("Mongodb Error", error)
        throw error
    }
}

export default connectDB