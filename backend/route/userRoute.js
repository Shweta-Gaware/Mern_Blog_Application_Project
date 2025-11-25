const express = require("express")

const userRouter = express.Router()

const { userRegistration, userLogin, GetAllUser,  removeUser, userLogout, userProfile, UpdateUserProfile, DeleteAccount, sendOTP, verifyOTP, resetPassword, UpdateDefaultProfilePic} = require("../controller/userController")
const { auth } = require("../middleware/auth")
const {OTPAuth} = require("../middleware/OTPAuth")
const multer = require("multer")

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/"); // Save images in "uploads/" directory
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`); // Unique filename
    }
});
const upload = multer({ storage });

userRouter.post("/register", userRegistration )

userRouter.post("/login", userLogin)

userRouter.get("/allUser", auth, GetAllUser)

userRouter.put("/updateUser" , auth ,  UpdateUserProfile)   // editing user profile

userRouter.delete("/deleteUser/:id", auth,  removeUser)

userRouter.post("/logout", auth, userLogout)

// userRouter.get("/getAllBlogsByUser", auth, getAllBlogsOfLogedInUser)  // get all blogs of only loged in user

userRouter.get("/userProfile", auth, userProfile )  //acessing specific means login user

userRouter.delete("/DeleteAccount", auth,  DeleteAccount)

userRouter.post("/forgot-Password", sendOTP)

userRouter.post("/verify-otp", verifyOTP)

userRouter.post("/reset-password", OTPAuth, resetPassword)

userRouter.put("/update-profile-pic", auth , upload.single('profilePic'), UpdateDefaultProfilePic )

module.exports = userRouter