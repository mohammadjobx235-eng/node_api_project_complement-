const asyncHandler = require("express-async-handler");
const {User} = require('../modle/User');
const jwt = require('jsonwebtoken');
const bcryptjs = require('bcryptjs');
const nodemailer = require('nodemailer');
/**
 * @description Get Forgot Password 
 * @router /password/forgot-password
 * @method GET
 * @access public
 */

module.exports.getForgotPasswordView = asyncHandler((req, res) => {
  res.render("forgot-password");
});

/**
 * @description Send Forgot Password 
 * @router /password/forgot-password
 * @method POST
 * @access public
 */

module.exports.sendForgotPasswordLink = asyncHandler( async (req, res) => {
    
      const user = await User.findOne({ email: req.body.email})
      if(!user){
        return res.status(404).json({message:"Email Not Found"})
      }

      const secret = process.env.JWT_SECRET + user.password;
      const token = jwt.sign({email:user.email , id:user.id }, secret , {expiresIn:'10m'})

      const link = `http://localhost:3000/password/reset-password/${user.id}/${token}}`;

      const transporter = nodemailer.createTransport({
          service : 'gmail',
          auth:{
              user :process.env.USER_EMAIL,
              pass : process.env.USER_PASS
          }
      })

      const mailOptions = {
          from : process.env.USER_EMAIL,
          to : user.email ,
          subject :'Reset Password Link',
          html:`<p>You requested for Reset Password</p>
                <h5>Click Here To <a href=${link}>Reset Your Password</a></h5>`
      };
  
      transporter.sendMail(mailOptions,(err , success)=>{
          if(err){console.log(err);}
          else{
            console.log('Email Sent Successfully' + success.response);
          }
      });

      res.render('link-send');
    });

/**
 * @description Get reset Password link 
 * @router /password/reset-password/:userId/:token
 * @method GET
 * @access public
 */

module.exports.getResetPasswordView = asyncHandler( async (req, res) => {
    
      const user = await User.findById(req.params.userId)
      if(!user){
        return res.status(404).json({message:"Email Not Found"})
      }

      const secret = process.env.JWT_SECRET + user.password;
      
      try{
        jwt.verify(req.params.token , secret);
        res.render("reset-password" ,{email:user.email});
      }
      catch(err){
        res.json({message:'Token Error'});
      }

});


/**
 * @description  reset Password 
 * @router /password/reset-password/:userId/:token
 * @method POST
 * @access public
 */

module.exports.ResetPassword = asyncHandler( async (req, res) => {
    
      const user = await User.findById(req.params.userId)
      if(!user){
        return res.status(404).json({message:"Email Not Found"})
      }

      const secret = process.env.JWT_SECRET + user.password;
      
      try{
        jwt.verify(req.params.token , secret);
        const salt = await bcryptjs.genSalt(10);
        req.body.password = await bcryptjs.hash(req.body.password,salt);
        user.password = req.body.password;
        await user.save();
        res.render('success-password')
      }
      catch(err){
        res.json({message:'Token Error'});
      }

});