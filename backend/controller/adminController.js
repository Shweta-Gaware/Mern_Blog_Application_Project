const bcrypt = require("bcrypt")
const Admin = require("../model/adminSchema");
const jwt = require("jsonwebtoken");
const User = require("../model/userSchema");
const Blog = require("../model/blogSchema");

exports.adminRegistration = async(req, res) =>{

    try{

        const {username, email, password} = req.body

        const emailRegex = /^[a-z0-9._-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

        if(!emailRegex.test(email)) return res.status(400).json("Please enter valid email address")

        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/

       if(!passwordRegex.test(password)) return res.status(400).json("Pssword must be 8 digit long contains of uppercase and lowercase letters, digits, and the special characters !@#$%^&*")
        
        const existingAdmin = await Admin.findOne({ email });
        if (existingAdmin) return res.status(400).json("Admin with this email already exists");

        
        const hashPassword = await bcrypt.hash(password, 10)

        const admin = await Admin.create({username:username, password:hashPassword, email:email})

        console.log(admin)

        res.status(200).json("Admin created successfully")

    }catch(error){
        res.status(400).json({message:error.message})
    }
}


exports.adminLogin =  async(req, res) =>{  
    
    try{

    const {email, password} = req.body

    const admin = await Admin.findOne({email})

    if(!admin) return res.status(400).json("user not found")

    const compare = await bcrypt.compare(password, admin.password)

    if(!compare) return res.status(400).json("Please check password")

    const admintoken = await jwt.sign({id:admin._id}, process.env.ADMIN, { expiresIn: "1h" })

    
    console.log("admintoken from backend :", admintoken)

    res.cookie("admintoken", admintoken, {
        httpOnly: false,  // Keep this true for security   
        secure: true, // Use secure only in production
        sameSite: 'Lax',
        expires: new Date(Date.now() + 3600000)
    });
    

    res.status(200).json("admin login successfully")
   }catch(error){
    res.status(400).json({message:error.message})
   }
}

exports.ViewAllUsers = async(req, res) =>{

    try{

        const user = await User.find()

         res.status(200).json(user)

    }catch(error){

        res.status(400).json({message:error.message})
    }
}

exports.ViewAllBlogs = async(req, res)=> {

    try{

        const blog = await Blog.find().populate("author")
        const blogsWithUsernames = blog.map(b => ({
                username: b.author.username  // Adding the 'username' from the populated 'author'
          }));

          console.log("blogsWithUsernames", blogsWithUsernames)

          res.status(200).json({ blog, blogsWithUsernames });
        

    }catch(error){

        res.status(400).json({message:error.message})
    }
}


exports.logoutAdmin = async(req, res) =>{

    try{

        res.clearCookie("adminMiddleware")

        res.status(200).json("Admin logout successfully")

    }catch(error){

        res.status(400).json({message:error.message})
    }

}

exports.viewAllAdminUsers = async(req, res) =>{

    try{

        const admin = await Admin.find()

        res.status(200).json(admin)

    }catch(error){

        res.status(400).json({message:error.message})
    }
}