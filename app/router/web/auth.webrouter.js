const express = require('express');
const Router = express.Router();

const authController = require('../../controller/web/auth.webcontroller');

// REGISTER PAGE
Router.get('/register', authController.registerPage);

// REGISTER USER
Router.post('/register', authController.register);

// LOGIN PAGE
Router.get('/login', authController.loginPage);

// LOGIN USER
Router.post('/login', authController.login);

// LOGOUT
Router.post('/logout', authController.logout);

module.exports = Router;