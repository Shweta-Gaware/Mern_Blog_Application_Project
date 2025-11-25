
const jwt = require("jsonwebtoken")


exports.adminMiddleware = async(req, res, next) => {
    try {
        const admintoken = req.cookies.admintoken;
        console.log("adminAuth", admintoken);

        if (!admintoken) {
            console.log("Token not provided");
            return res.status(401).json({ message: "No token provided" });
        }

        const decoded = jwt.verify(admintoken, process.env.ADMIN);
        req.admin = decoded;

        console.log("decoded:", decoded);
         next(); // Add this to proceed to the next middleware

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
