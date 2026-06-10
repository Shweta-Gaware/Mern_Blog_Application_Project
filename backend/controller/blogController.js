const Blog = require("../model/blogSchema");
const User = require("../model/userSchema");

exports.blogCreation = async(req, res) =>{

        try{

            const { title, description} = req.body

            // const blog = await Blog.create({title:title, description:description})

            const userId = req.user.id;   // through the req.user.id login user cha id userId variable madhe store hot ahe and to new blog create karta na author mahdhye store hot ahe
            //  const userId = req.user?.id;

            const newBlog = new Blog({

                title,
                description,
                author: userId

            })

            await newBlog.save()

            res.status(200).json({message:"Blog created successfully", blog:newBlog})

        }catch(error){
            res.status(400).json({message:error.message})
        }
    }

    exports.blogList = async(req, res) =>{

        try{

            const blog = await Blog.find()

            console.log(blog)

            res.status(200).json(blog)

        }catch(error){
            res.status(400).json({message:error.message})
        }
    }

    exports.blogUpdation = async(req, res) =>{
        try{

            const userId = req.user.id
            console.log("userId", userId)
            const {id} = req.params   //we provide blog id in the API

             const {title, description} = req.body

            const blog = await Blog.findById(id).populate("author")   //When you use populate("author"), the author field will be replaced with the author data means userId which is stored in the author

            if(!blog) return res.status(400).json("blog not found")

            if(!blog.author) return res.status(400).json("blog does not have author")

                console.log("blog.author.id", blog.author._id)

            if(blog.author._id.toString() !== req.user.id){

                return res.status(400).json(" you are not authorized user")
            }

            blog.title = title;
            blog.description = description;

            await blog.save();

            res.status(200).json({message:"Blog updated successfully", title, description, id })

        }catch(error){

            res.status(400).json({message:error.message})
        }
    }


    exports.commentOnBlog = async(req, res) =>{

        try{
            
            const {id} = req.params  // we r sending blog id through params
            console.log("id", id)


            const userId = req.user.id;
            console.log("userId", userId)
           

            const blog = await Blog.findById(id) // here its finding in the blog database that passed id of blog through params is present in the blog database
            console.log("blog", blog)

          
            if(!blog)  return res.status(400).json("Blog not found")

             const {comment} = req.body

             const newComment =  blog.userComments.push({
                userId:req.user.id,  // accessing user id which we getting through the token or whoe has logged
                comment:comment
             })

             console.log("newCommentCount", newComment)
             console.log("comment", comment)

             await blog.save()

          res.status(200).json({message:"Comment sent successfully", newComment})
        
        }catch(error){

            res.status(400).json({message:error.message})

        }
    }

    // here in comment deletion we have checked comment id present in the userComments and the comment id we have passed if that get matched then and then only 1 comment at time get deleted
    exports.deleteComment = async (req, res) => {
        try {
         const { commentId } = req.params; // Get comment ID from route parameters // for postman check were passing comment id in the api
          const userId = req.user.id; // User making the request (from token)
      
          // Find the blog containing the comment
          const blog = await Blog.findOne({ 'userComments._id': commentId });  //  matching commentId passed by params through user with the blog>> userComments._id
      
          if (!blog) {
            return res.status(400).json({ message: 'Blog not found' });
          }

          console.log("Comment ID:", commentId);
    console.log("User ID:", userId);
      
          // Find the index of the comment
          const indexOfComment = blog.userComments.findIndex(
            (comment) => comment._id.toString() === commentId );   // here is the logic filtering userComments array and maching comment id with params through passed comment id 

            console.log("indexOfComment", indexOfComment)   // here if comment match then we getting index of that comment here and if not matched then its providing -1
      
          if (indexOfComment === -1) {
            return res.status(400).json({ message: 'Comment not found or unauthorized to delete' });
          }

          const comment = blog.userComments[indexOfComment];
      
          if (comment.userId.toString() !== userId) {
            return res.status(403).json({ message: "You are not authorized to delete this comment" });
        }
          // Remove the comment
          blog.userComments.splice(indexOfComment, 1);
          await blog.save();
      
          res.status(200).json({ message: 'Comment deleted successfully', commentId });
        } catch (error) {
          console.error('Error deleting comment:', error.message);
          res.status(400).json({ message: error.message });
        }
      };
      

    //this comment deletion method using splice method

//     exports.deleteComment = async(req, res)=>{

// try{
    
//     const {id} = req.params  // we r sending blog id through params
//     console.log("id", id)


//     const userId = req.user.id;
//     console.log("userId", userId)


//     const blog = await Blog.findById(id)

//    if(!blog) return res.status(400).json("Blog not found")

//     if(!blog.userComments) return res.status(400).json("comments not found")

//     const commentId = blog.userComments[0].userId
//     console.log("commentId", commentId)

//     if(!commentId) return res.status(400).json("comment created by userId not found")

//    console.log("blog", blog)
      
// const indexOfComment =  blog.userComments.findIndex(item=>item.userId && item.userId.toString() == commentId)//here its matching the userId of the login person with userId of the user who added the comment and return the index of that comment 

// // console.log("blog.userComments", blog.userComments)
// console.log("commentId",commentId)
// console.log("indexOfComment", indexOfComment)//example here we getting index 0
// //check condition like (0 !== -1) here condistion is true then splice the item else retun -1

// if(indexOfComment!==-1){  // findIndex returns the -1 when the condition is not satisfiend 

// const deletedComment = blog.userComments.splice(indexOfComment, 1)  //here we have provided number of item need to delete at the time indexOf comment means the index of item we found and 1 is the only one item ata time need to delete

// await blog.save()

// console.log(deletedComment)
// res.status(200).json({message:"comment deleted successfully", commentId})
// }else{

// res.status(400).json({message:"You are not authorised to delete comment"})
// }
// }catch(error){
//     console.log({message:error.message})
//     res.status(400).json({message:error.message})
// }
//     }



//this is using filter method
// exports.deleteComment = async(req, res)=>{

//     try{
//         const {id} = req.params  // we r sending blog id through params
//         console.log("id", id)
    
    
//         const userId = req.user.id;
//         console.log("userId", userId)   
    
//         const blog = await Blog.findById(id)
    
//         if(!blog) return res.status(400).json("Blog not found")
    
//         console.log("blog", blog)

//         if(!blog.userComments) return res.status(400).json("comment not found for this blog")


//             const existComment = blog.userComments.filter(i => i.userId && i.userId === comment._id)

//             console.log("existComment", existComment)

//             if(!existComment) return res.status(400).json("comment not found")             

//             if(comment.userId.toString() !== userId)

//                 return res.status(400).json("You are not authorise person")

//              const removeComment = blog.userComments.filter(i=>i.userId && i.userId !== comment._id)

//              console.log("removeComment",removeComment)




//     }catch(error){
//         res.status(400).json({message:error.message})
//     }

// }


exports.viewComments = async(req, res) =>{


    try{

        const {id} = req.params;

        console.log("id", id)
        const blog = await Blog.findById(id)

        //  console.log("blog", blog)

        const userId = req.user.id;
        console.log("userId", userId)

        if(!blog) return res.status(400).json("Blog not found")
        

            if(i=>i.authors._id && i.authors._id.toString() == userId){

                const Comments =   blog.userComments.map((i)=>i)

                res.status(200).json({Comments})
                console.log("Comments", Comments) 
            }  
                   

    }catch(error){

        res.status(400).json({message:error.message})
    }
}


    exports.LikesOnBlog = async (req, res) => {
        try {
            const { id } = req.params; // Blog ID from request params
             const userId = req.user.id; // Get userId from JWT token
    
            console.log("Received blog ID:", id);

            // console.log("User ID from token:", userId);
    
            const blog = await Blog.findById(id);
            if (!blog) return res.status(400).json("Blog not found");

            
             const alreadyLiked = blog.UserLikes.some(item=>item.userId && item.userId.toString() === userId)

             console.log("alreadyLiked", alreadyLiked)

               if(alreadyLiked){    //if user already liked asel tar to dislike msg display karnar

                blog.UserLikes = blog.UserLikes.filter(item=>item.userId && item.userId.toString() !== userId) //jar user already liked asel post and same user jar same post parat like karat asel tar filter method to user id etar user id sobat match hot nahi te sarv eka navin array madhye store karto and to new array display

                console.log("updated db", blog.UserLikes)
                 

                await blog.save()

              res.status(200).json({message:"user disliked" , disLikedCount: blog.UserLikes.length})

               }else{                                           //if user already not liked the post then count , user id save honar DB madhye
                const likeCount = blog.UserLikes.push({ userId });

                const LikedByUser = [...blog.UserLikes]

                console.log("likeCount", likeCount)
                console.log("likeByUser", LikedByUser )
                
                  await blog.save()

                  res.status(200).json({message:"liked successful", likeCount, LikedByUser })
                
            }  
        }catch(error) {
            console.error(error);
            return res.status(500).json({message:error.message});
        }
    };


    
            exports.getAllBlogsOfLogedInUser = async(req, res) =>{

                try{
            
                    const userId = req.user.id;  
            
                    const blog = await Blog.find({ author: userId });  // Find blogs by the logged-in user
            
                    console.log(blog);  
            
            
                    if(blog.length === 0){
                        return res.status(400).json({message:"No blogs found for this user"})
                    }
            
                    res.status(200).json(blog)
            
            
                }catch(error){
            
                    res.status(400).json({message:error.message})
                }
            }
            exports.deleteBlog = async (req, res) => {
                const userId = req.user.id;
                console.log("userId", userId);
            
                const { id } = req.params;  // Extracting blog id from URL params
                console.log("id", id);
            
                try {
                    const blog = await Blog.findById(id);
            
                    if (!blog) {
                        return res.status(400).json("Blog not found");
                    }
            
                    // Check if the user is the author of the blog
                    if (blog.author._id.toString() === userId) {
                        await Blog.deleteOne({ _id: id });
                        return res.status(200).json("Blog deleted successfully");
                    } else {
                        return res.status(403).json("You are not authorized");
                    }
            
                } catch (error) {
                    console.error(error);
                    return res.status(500).json("Failed to delete the blog");
                }
            };
  
            
            
exports.updateDefaultPostPic = async(req, res) =>{

                
   try{

     const userId = req.user.id;

        console.log(userId, "userId")

        const {blogId} = req.params
        console.log("blogId", blogId)

        if(!req.file){
           return res.status(400).json({message:"no file uploaded"})
        }

        const blog = await Blog.findById(blogId);  // Find blogs by the logged-in user
            
                    console.log(blog);
        if(!blog){
            return res.status(400).json({message:"No blog found !"})
        }

        const imageUrl = `/uploads/${req.file.filename}`

        const updatedBlog = await Blog.findByIdAndUpdate(blogId, {image: imageUrl} , {new:true})

        if(!updatedBlog){
            return resstatus(404).json({ message: " Blog not found" });
        }

        res.status(200).json({ 
            message: "Image updated successfully", 
            image: updatedBlog.image  // Send updated image URL
        });

    }catch(error){

        res.status(400).json({message:"Error updating profile picture", error: error.message })
    }

            }