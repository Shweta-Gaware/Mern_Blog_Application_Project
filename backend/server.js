const express = require("express")
const connect = require("./config/db.js")
const blogRouter = require("./route/blogRoute.js")
const userRouter = require("./route/userRoute.js")
const adminRouter = require("./route/adminRoute.js")
const cors = require("cors")
const cookieParser = require('cookie-parser');
const path = require("path");

require("dotenv").config()

connect()

const app = express()

app.use(cookieParser());
app.use(express.json());

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174', " http://localhost:5175"] , // Your frontend URL
  credentials: true // Allow credentials (cookies)
}));


// app.use(
//   cors({
//     origin: (origin, callback) => {
//       if (!origin || origin.match(/^http:\/\/(localhost|192\.168\.)/)) {
//         callback(null, true);
//       } else {
//         callback(new Error("Not allowed by CORS"));
//       }
//     },
//     credentials: true,
//   })
// );

app.use("/api/user", userRouter)
app.use("/api/blog", blogRouter)
app.use("/api/admin", adminRouter)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const port = process.env.PORT

app.listen(port, ()=>{

    console.log(`Server is running on ${port}`)
})