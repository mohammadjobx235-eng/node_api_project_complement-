const asyncHandler  = require('express-async-handler');
const {User, validateRegisterUser, validateLoginUser} = require('../modle/User');
const bcrypt = require('bcryptjs');


/**
 * @description Register a new user
 * @router /api/auth/register
 * @method POST
 * @access public
 */
module.exports.register = asyncHandler(async (req, res) => {
    const { error } = validateRegisterUser(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });
    let user = await User.findOne({ email: req.body.email });
    if (user) return res.status(400).json({ message: 'User already registered.'});

    // Hash the password before saving it to database.
    // Generate salt and hash the password.
    const salt = await bcrypt.genSalt(10);
    req.body.password = await bcrypt.hash(req.body.password, salt);
    

    user = new User({
        email: req.body.email,
        username: req.body.username,
        password: req.body.password
    });
    const result = await user.save();
    // Generate token for authentication
    const token = user.generateAuthToken();
    const { password, ...data } = result._doc;  
    res.status(201).json({ ...data, token });
})

/**
 * @description Login an existing user
 * @router /api/auth/login
 * @method POST
 * @access public
 */

module.exports.login = asyncHandler(async (req, res) => {
    const { error } = validateLoginUser(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });
    const user = await User.findOne({ email: req.body.email })
    if (!user) return res.status(400).json({ message: 'Invalid email or password' });
    // Compare the hashed password with the entered password. 
    const validPassword = await bcrypt.compare(req.body.password, user.password);
    if (!validPassword) return res.status(400).json({ message: 'Invalid email or password' });
    const token = user.generateAuthToken();
    const { password, ...data } = user._doc;  
    res.status(200).json({ ...data, token})}
)
