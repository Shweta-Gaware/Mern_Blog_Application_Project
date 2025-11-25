const mongoose = require("mongoose")

const blogSchema = mongoose.Schema({

    title:{
        type:String,
        required:true
    },

    description:{
        type:String,
        required:true
    },

    author: {
        type: mongoose.Schema.Types.ObjectId,  // It should be an ObjectId
        ref: 'User',  // Referencing the User model
        required: true
    },

    userComments:[{
            userId:{
                type:mongoose.Schema.Types.ObjectId,
                ref:"User"
            },
            comment:{
                type:String
            }
        }],

    UserLikes:[{

        userId:{
          type:mongoose.Schema.Types.ObjectId,
          ref:"User"
        }
    }],

    image:{
        type:String,
        default:"https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTA4L2ZyZWVpbWFnZXNjb21wYW55XzNkX2lsbHVzdHJhdGlvbl9vZl9ncmFzc19kYWlzeV9mbG93ZXJfem9vbV9pbl9jODNjMjRkZi00NDU2LTQ2YTYtYWRmNS03YjE4MGJhNTE4MWJfMS5qcGc.jpg"
    }
    



})

const Blog = mongoose.model("Blog", blogSchema)

module.exports = Blog