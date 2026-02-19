const mongoose = require("mongoose");

const connectDB = async()=>{
    try{
        await mongoose.connect("");
        console.log("mongoDB is Connected...");
    }
    catch(error){
        console.log("MongooseDB connection failed...",error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
