const express = require('express');
const router = express.Router();


// password/forgot-password

const {getForgotPasswordView,sendForgotPasswordLink,getResetPasswordView,ResetPassword} = require('../controller/passwordControler');
router.route('/forgot-password')
            .get(getForgotPasswordView)
            .post(sendForgotPasswordLink)


            
 router.route('/reset-password/:userId/:token')
       .get(getResetPasswordView)
       .post(ResetPassword)


module.exports = router;