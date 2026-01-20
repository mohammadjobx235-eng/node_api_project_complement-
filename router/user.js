const express = require('express');
const router = express.Router();
const {verifyTokenAndAuthorization,verifyTokenAndAdmin} = require('../middleware/verifyToken');
const {updateUser,getAllUsers,getUserById,deleteUser} = require('../controller/userController');


// /api/users
router.get('/',verifyTokenAndAdmin,getAllUsers)

// /api/users/:id
router.route('/:id')
               .put(verifyTokenAndAuthorization,updateUser)
               .get(verifyTokenAndAuthorization , getUserById)
               .delete(verifyTokenAndAuthorization,deleteUser)
module.exports = router;