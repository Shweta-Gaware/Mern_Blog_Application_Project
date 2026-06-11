const mongoose = require("mongoose")

const connect = () =>{ mongoose.connect(process.env.MONGO_URI)
    .then(()=>{console.log("Databse is connected")})
    .catch((error)=>{console.log({message:error})})
}

module.exports = connect