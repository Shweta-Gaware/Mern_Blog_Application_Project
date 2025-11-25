
const bcrypt = require("bcrypt")
const User = require("../model/userSchema");
const jwt = require("jsonwebtoken");
const Blog = require("../model/blogSchema");
const { default: mongoose } = require("mongoose");
const nodemailer = require("nodemailer");
const multer = require('multer');

exports.userRegistration = async(req, res)=>{
    try{

        const {username, email, password} = req.body

        const emailRegex = /^[a-z0-9._-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

        if(!emailRegex.test(email)) return res.status(400).json({message:"Please enter valid email address"})

            const existingUser = await User.findOne({email:email})

            console.log("existingUser", existingUser)


        if(existingUser){

         return res.status(400).json({message:"User already exist"})
            // console.log("email already exist")
        }

        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/

       if(!passwordRegex.test(password)) return res.status(400).json({message:"Pssword must be 8 digit long contains of uppercase and lowercase letters, digits, and the special characters !@#$%^&*"})
        
        const hashPassword = await bcrypt.hash(password, 10)

        const user = await User.create({username:username, password:hashPassword, email:email})

        console.log(user)

        res.status(200).json({message:"Registartion done successfully"})

    }catch(error){
        res.status(400).json({message:error.message})
    }
}


exports.userLogin = async(req, res)=>{

   try{

    const {email, password} = req.body

    const user = await User.findOne({email})

    if(!user) return res.status(400).json("user not found")

    const compare = await bcrypt.compare(password, user.password)

    if(!compare) return res.status(400).json("Please check password")

    const token = jwt.sign({id:user._id}, process.env.SECRET_KEY)

    console.log(token)
    
    res.cookie('token', token, {
        httpOnly: false, // Protect against XSS attacks
        secure: false,
      sameSite: 'Lax', // Helps mitigate CSRF attacks
      expires: new Date(Date.now() + 3600000), 
        path: '/'
      // Token expiration time (1 hour)// 1 hour expiry
      });
      res.send({ message: 'Logged in successfully' });

   }catch(error){
    res.status(400).json({message:error.message})
   }
}



exports.GetAllUser = async(req, res) =>{

    try{

        const user = await User.find()

        console.log("user", user)

        res.status(200).json(user)

    }catch(error){
        res.status(400).json({message:error.message})
    }
}

exports.userProfile = async (req, res) => {
    try {
        // const { id } = req.params; // Get the user ID from the URL parameters params means we passing id in the Api request instead we took id from decoded api as below
        const id = req.user.id   //here we getting user id by decoding token  (in auth middleware we have stored decoded token in the (req.user = decode) )
        // here we have used req.user.id because decoded token stored in req.user contains object as req.user { id: '678a7a7939548137c48376a6', iat: 1738130991 } so to access object we used here req.user.id instead req.user
        

         const user = await User.findById(id);

           console.log("req.user", req.user)    // login person cha id milto ethe

            //console.log("user.id", user)

            res.status(200).json(user)

    } catch (error) {
        // Handle any errors
        res.status(500).json({ message: error.message }); // 500 for "internal server error"
    }
};


exports.UpdateUserProfile = async(req, res) =>{

    try{

        const id = req.user.id

        console.log("id" , id)

    const {username, email} = req.body

    const user = await User.findByIdAndUpdate(id, {username, email})

    console.log(user)

    res.status(200).json("User updated successfully")

    }catch(error){

        res.status(400).json({message:error.message})

    }
}



exports.removeUser = async(req, res) =>{

    try{

        const {id} = req.params

        const user = await User.findByIdAndDelete(id)

        res.status(200).json("user deleted successfully")

    }catch(error){

        res.status(400).json({message:error.message})
    }


}



exports.userLogout = (req, res) =>{

    try{

        res.clearCookie("token")

        res.status(200).json("user logout successfully")

    }catch(error){

        res.status(400).json({message:error.message})
    }
}

 //this will delete user account with theire all blogs and redirect to the registration page
 exports.DeleteAccount = async(req, res) =>{
    try{

        const userId = req.user.id; // 
        console.log("userId", userId)

        const blog = await Blog.find({ author: userId });  // Find blogs by the logged-in user

        console.log("length of blog", blog.length); 
        
        if(blog.length === 0){
            return res.status(400).json({message:"No blogs created yet"})
        }
      
       const deletedBlogs = await Blog.deleteMany({ author: userId });
       console.log("deletedBlogs", deletedBlogs)

        const userDeleted = await User.deleteOne({ _id:userId })

        console.log("userDeleted", userDeleted)

        res.status(200).json("User and theire blogs are deleted successfully")

    }catch(error){
        res.status(400).json({message:error.message})
    }
}


//transporter
const transporter = nodemailer.createTransport({
    service:"gmail",
    auth:{
        user:"gawareshweta71@gmail.com",
        pass: "nfdg kzcg tahw ovmf"
    }
})

//generate otp
const generateOTP = () =>Math.floor(100000 + Math.random() * 900000) .toString();

//store opt temporarily
const otpStore = {}


exports.sendOTP = async(req, res)=>{

   const {email} = req.body;

   try{

    const user = await User.findOne({email})

    if(!user) return res.status(400).json("User not found")

        const otp  = generateOTP()   //randomely generated otp stored in the otp variable

        otpStore[email] = otp;   //otp storred randomely in the email

        //send otp via email
      await transporter.sendMail({

        from : process.env.EMAIL_USER,
        to:email,
        subject:"Password reset OTP",
        text: `Your otp for password reset is ${otp}`

      })

      res.status(200).json({message: " OTP sent successfullly!"})
   }catch(error){

    res.status(500).json({message:"Error while sending OTP", error})

   }


}

exports.verifyOTP = async(req, res) =>{

    const {email, otp} = req.body

    if(otpStore[email] && otpStore[email] === otp){

        const otpToken = jwt.sign({email}, process.env.JWT_SECRET,  { expiresIn: "15m" })
        delete otpStore[email] //after use delete otp

        res.cookie('otpToken', otpToken, {
            httpOnly: false, // Protect against XSS attacks
            secure: false,
          sameSite: 'Lax', // Helps mitigate CSRF attacks
          expires: new Date(Date.now() + 3600000), 
            path: '/'
          // Token expiration time (1 hour)// 1 hour expiry
          });

        res.status(200).json({message:"OTP verified!", otpToken })
    }else{
        res.status(400).json({ message: "Invalid or expired OTP" });
    }
}


exports.resetPassword = async(req, res) =>{

    const {newPassword} = req.body

    try{

        const emailFromOTP = req.OTP.email
        console.log("emailFromOTP",emailFromOTP)
    
        const user = await User.findOne({email:emailFromOTP})

        if(!user) return res.status(400).json("user not found")

            const hashNewPassword = await bcrypt.hash(newPassword, 10)

            console.log("hashNewPassword", hashNewPassword)

            user.password = hashNewPassword

            await user.save()

            res.status(200).json({ message: "Password reset successfully!" });

    }catch(error){
        res.status(400).json({ message:error.message });
    }
}

//multer
exports.UpdateDefaultProfilePic = async(req, res) =>{

    try{

        if(!req.file){
           return res.status(400).json({message:"no file uploaded"})
        }

        const userId = req.user.id;

        console.log(userId, "userId")

        if(!userId){
            return res.status(400).json({message:"No user id found !"})
        }

        const imageUrl = `/uploads/${req.file.filename}`

        const updatedUser = await User.findByIdAndUpdate(userId, {profilePic: imageUrl} , {new:true})

        if(!updatedUser){
            return resstatus(404).json({ message: "User not found" });
        }

        res.status(200).json({ 
            message: "Profile picture updated successfully", 
            profilePic: updatedUser.profilePic  // Send updated image URL
        });

    }catch(error){

        res.status(400).json({message:"Error updating profile picture", error: error.message })
    }
}