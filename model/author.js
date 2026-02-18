const mongoose = require("mongoose");

const authorSchma = new mongoose.Schema(
    {
        name:{
            type:String,
            required:true,
            trim:true
        },
        bio:{
            type:String
        },
        birthday:{
            type:Date
        },
    },
    {timestamps:true}
);

module.exports = mongoose.model("Author",authorSchma);