import mongoose from "mongoose";
import {DB_NAME} from "../constants.js";

const connectDB = async () => {
    try{
        const connectionObj = await mongoose.connect(`${process.env.URI}/${DB_NAME}`);
        console.log(`DB Connected || DB Host : ${connectionObj.connection.host}`);
    }catch(error){
        console.log("DB Connection error : ",error);
        process.exit(1);
    }
}

export default connectDB;