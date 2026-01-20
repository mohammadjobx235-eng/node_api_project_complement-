const jwt = require('jsonwebtoken');


// verify token 
function verifyToken(req,res,next){
    const token = req.headers.token;
      if(token){
          try{
            const decoded = jwt.verify(token,process.env.JWT_SECRET_KEY);
            req.user = decoded;
            next();
        }
        catch(err){
            res.status(401).json({message:"Invalid Token"});
        }
    }
    else {
        return res.status(401).json({message: "You are not authenticated"}); 
    }
}

// verify token & authorize the user 

function verifyTokenAndAuthorization(req,res,next){
    verifyToken(req,res, ()=>{
        if(req.user.id === req.params.id || req.user.isAdmin){ 
            next()
        }
        else {
            return res.status(403).json("You are not allowed to do that"); // أضيفت return
        }
    })
}



// verify admin
function verifyTokenAndAdmin(req,res,next){
    verifyToken(req,res, ()=>{
        if(req.user.isAdmin){
            next()
        }
        else {
           return res.status(403).json("You are not allowed to do that"); // أضيفت return
        }
    })
}
module.exports = {
     verifyToken,
     verifyTokenAndAuthorization,
     verifyTokenAndAdmin
};