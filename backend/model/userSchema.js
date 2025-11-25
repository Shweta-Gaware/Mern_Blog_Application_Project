const mongoose = require("mongoose")

const userSchema = mongoose.Schema({

    username:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true
    },

    password:{
        type:String,
        reqired:true
    },
    
    profilePic:{
        type:String,
        default:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaUGNDEgRYtPbvlTqLnj4AdAWZjs1Z8-Ho-i9WUmqJcPMCb5H4KfLA0BerBpPS84dQtls&usqp=CAU"
    },

    otp:{
        type:String,
    },
    otpExpiry:{
        type:Date,
    }

  })
const User = mongoose.model("User", userSchema)

module.exports = User