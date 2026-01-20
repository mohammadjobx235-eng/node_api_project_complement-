
const asyncHandler  = require('express-async-handler');
const {User,validateUserForUpdate} = require('../modle/User');
const bcrypt = require('bcryptjs');

/**
 * @description Update user details
 * @router /api/users/:id
 * @method PUT
 * @access Private
 */

module.exports.updateUser = asyncHandler(async (req, res) => {
    

    if(req.user.id !== req.params.id){
        return res.status(403).json({message:"You are not allowed , you can only update your own account"});
    }

    
    
    const { error } = validateUserForUpdate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    if(req.body.password){
        const salt = await bcrypt.genSalt(10);
        req.body.password = await bcrypt.hash(req.body.password,salt);
    }


    const user = await User.findByIdAndUpdate(req.params.id,{
        $set:{
            username:req.body.username,
            email:req.body.email,
            password:req.body.password, }
         },{new:true}).select('-password');
         res.status(200).json(user);
})

/**
 * @description  get all user
 * @router /api/users
 * @method GET
 * @access Private (only admin)
 */
module.exports.getAllUsers = asyncHandler (async (req, res) => {
    const user = await User.find()
    res.status(200).json(user);
})

/**
 * @description  get user by id
 * @router /api/users/:id       
 * @method GET
 * @access Private 
 */

module.exports.getUserById = asyncHandler(async(req,res)=>{

            const user = await User.findById(req.params.id).select("username email -_id");
        if(user){
            res.status(200).json(user);
        }
        else{
            res.status(404).json("user not found" )
        }   
})


/**
 * @description  delete user by id
 * @router /api/users/:id       
 * @method DELETE
 * @access Private 
 */
module.exports.deleteUser = asyncHandler(async(req,res)=>{

    const user = await User.findById(req.params.id);
    if(user){
        await User.findByIdAndDelete(req.params.id);
        res.status(200).json("user deleted successfully");
    }
    else{
        res.status(404).json("user not found")
    }

})
