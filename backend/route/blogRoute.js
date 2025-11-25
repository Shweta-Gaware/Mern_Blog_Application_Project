const express = require("express")
const { blogCreation, blogList, blogUpdation, commentOnBlog, LikesOnBlog ,deleteComment, viewComments, getAllBlogsOfLogedInUser, deleteBlog, updateDefaultPostPic} = require("../controller/blogController")
const { auth } = require("../middleware/auth")
const multer = require("multer")


const blogRouter = express.Router()

const storage = multer.diskStorage({
    destination:(req, file, cb) =>{
        cb(null, "uploads/");
    },
    filename:(req, file, cb)=>{
        cb(null, `${Date.now()}-${file.originalname}`)
    }
})
const upload = multer({storage})

blogRouter.post("/createBlog", auth,  blogCreation)

blogRouter.get("/getAllBlogs", auth, blogList)   // here we get all blog present in blog database

blogRouter.put("/blogUpdate/:id", auth,  blogUpdation)

blogRouter.post("/blogComment/:id", auth,  commentOnBlog)

blogRouter.delete("/deleteComment/:commentId", auth,  deleteComment)

blogRouter.post("/blogLike/:id", auth, LikesOnBlog)

blogRouter.get("/viewblogComments/:id",   auth,  viewComments )

blogRouter.get("/getOwnPosts", auth, getAllBlogsOfLogedInUser)

blogRouter.delete("/deleteBlog/:id", auth, deleteBlog)

blogRouter.put("/update-post-img/:blogId", auth, upload.single("postImg"), updateDefaultPostPic)

module.exports = blogRouter