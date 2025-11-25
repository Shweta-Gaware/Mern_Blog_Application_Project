const jwt = require("jsonwebtoken")

exports.auth = (req, res, next) =>{
    try{

       // const token = req.headers.authorization.split(" ")[1]
       const token = req.cookies.token;
      
       console.log("auth.js ",token)

        if (!token) {   
            return res.status(401).json({ message: 'No token provided' });
          }

        const decoded  = jwt.verify(token, process.env.SECRET_KEY)

        console.log("decoded token" , decoded)

        req.user = decoded

        next()

    }catch(error){
        res.status(400).json({message:error.message})
    }
}