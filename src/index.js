import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';
import connectDB from './db/index.js'; 

connectDB()
.then(()=>{
    const PORT = process.env.PORT ?? 8000;
    app.listen(PORT,()=>{
        console.log(`Started started on ${PORT}`);
    });
}).catch((error)=>{
    console.log("Error Caught : ",error);
});