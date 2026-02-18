const mongoose = require("mongoose");
const author = require("./author");

const bookSchema = new mongoose.Schema(
    {
        isbn:{
            type:String,
            required:true,
            unique:true
        },
        title:{
            type:String,
            required:true
        },
        published_date:{
            type:Date
        },
        author_id:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Author",
            requied:true
        },
        status:{
            type:String,
            enum:["Available","Borrow"],
            required:true,
            default:"Available"
        }
    },
    {timestamps:true}
);

module.exports = mongoose.model("Books",bookSchema);