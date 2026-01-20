const mongoose = require('mongoose');
const Joi = require('joi');
const jwt = require('jsonwebtoken');

const userSchema = new mongoose.Schema({

    email:{
        type:String,
        required:true,
        tirm:true,
        minlength:5,
        maxlength:50,
        unique:true
    },
    username:{
        type:String,
        required:true,
        tirm:true,
        minlength:3,
        maxlength:30,
    },
    password:{
        type:String,
        required:true,
        tirm:true,
        minlength:8,
    },
    isAdmin:{
        type:Boolean,
        default:false
    }

} , {timestamps:true});

//generate token for the user 
userSchema.methods.generateAuthToken = function(){
    return jwt.sign({id:this.id , isAdmin : this.isAdmin},process.env.JWT_SECRET_KEY);
}

const User = mongoose.model('User', userSchema);    
function validateRegisterUser(user){
    const schema = Joi.object({
        email: Joi.string().min(5).max(50).required().email(),
        username: Joi.string().min(3).max(30).required(),
        password: Joi.string().min(8).required(),
    });
    return schema.validate(user);
}
function validateLoginUser(user){
    const schema = Joi.object({
        email: Joi.string().min(5).max(50).required().email(),
        password: Joi.string().min(8).required(),
    }
    )
    return schema.validate(user);
};
function validateUserForUpdate(user){
    const schema = Joi.object({
        email: Joi.string().min(5).max(50).email(),
        username: Joi.string().min(3).max(30),
        password: Joi.string().min(8),
    });
    return schema.validate(user);
}
    

module.exports={
    User,
    validateRegisterUser,
    validateUserForUpdate,
    validateLoginUser
}