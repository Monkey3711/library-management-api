const express = require("express");

const app = express()

const port = 3000

require("dotenv").config();


const user = require("./routes/userRoutes");
const books = require("./routes/bookRoutes");
const author = require("./routes/authorRoutes");
const borrow = require("./routes/borrowRoutes")
const auth = require("./routes/authRoutes");

const mongodb = require("./config/db");

mongodb();

app.use(express.json());

app.use("/api",borrow);
app.use("/api/auth",auth);
app.use("/api/users",user);
app.use("/api/authors",author);
app.use("/api/books",books);




app.listen(port,()=>{
  console.log(`app is listening on ${port}`)
})
