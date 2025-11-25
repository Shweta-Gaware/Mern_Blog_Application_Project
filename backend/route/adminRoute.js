const express = require("express")
const { adminRegistration, adminLogin, ViewAllUsers, ViewAllBlogs, logoutAdmin, viewAllAdminUsers } = require("../controller/adminController")
const { adminMiddleware } = require("../middleware/adminMiddleware")

const adminRouter = express.Router()

adminRouter.post("/registerAdmin", adminRegistration)

adminRouter.post("/loginAdmin", adminLogin )

adminRouter.get("/viewUsers", adminMiddleware, ViewAllUsers)

adminRouter.get("/viewBlogs" , adminMiddleware , ViewAllBlogs)

adminRouter.post("/logoutAdmin", adminMiddleware, logoutAdmin)

adminRouter.get("/viewAllAdminUsers", adminMiddleware, viewAllAdminUsers )

module.exports = adminRouter