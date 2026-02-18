const mongoose = require("mongoose");

const BorrowSchema = mongoose.Schema(
    {
        user_id:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true
        },
        book_id:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Books",
            require:true
        },
        borrow_at:{
            type:Date,
            required:true,
            default:Date.now
        },
        due_at:{
            type:Date,
            required:true
        },
        return_at:{
            type:Date
        }
    },
    {timestamps:true}
)

module.exports = mongoose.model("Borrow",BorrowSchema);