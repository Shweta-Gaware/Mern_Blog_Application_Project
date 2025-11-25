const jwt = require("jsonwebtoken")

exports.OTPAuth = (req, res, next)=>{

try{
    const otpToken = req.cookies.otpToken

console.log("otpToken", otpToken)

    if(!otpToken) {
        return res.status(400).json({message:"OTPtoken not fount"})
    }

         const OTPdecodedToken = jwt.verify(otpToken, process.env.JWT_SECRET) 

         console.log("OTPdecodedToken",OTPdecodedToken)

         req.OTP = OTPdecodedToken
         
         console.log("req.OTP", req.OTP)

          next()

}catch(error){

    res.status(400).json({message:error.messag})
}
}