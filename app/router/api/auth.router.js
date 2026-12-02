const express = require ('express');
const Router = express.Router();

// AUTH CONTROLLER
const authController = require('../../controller/api/auth.controller');

// VALIDATION
const Validation = require('../../middleware/validation.middleware');
const AuthValidation = require('../../validation/auth.validation');

// AUTHENCTICATION MIDDLEWARE
const authMiddleware = require('../../middleware/auth.middleware');


// REGISTER
Router.post(
    '/register', 
    Validation.validate(AuthValidation.signup),
    authController.register
);


// LOGIN 
Router.post(
    '/login', 
    Validation.validate(AuthValidation.signin),
    authController.login
);


// FORGOT PASSWARD
Router.post(
    '/forgot-password', 
    authController.forgotPassword
);


// RESET PASSWORD
Router.post(
    '/reset-password/:token', 
    authController.resetPassword
);


// LOGOUT (PROTECTED)
Router.post(
    '/logout', 
    authMiddleware.apiAuth, 
    authController.logout
);

module.exports = Router;