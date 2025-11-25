const mongoose = require("mongoose")

const connect = () =>{ mongoose.connect("mongodb+srv://gawareshweta71:Shweta12345@cluster0.8g0gpb1.mongodb.net/Blog_App_Database")
    .then(()=>{console.log("Databse is connected")})
    .catch((error)=>{console.log({message:error})})
}

module.exports = connect