const express = require('express');
const Router = express.Router();

// USER CONTROLLER
const userController = require('../../controller/api/user.controller');

// AUTHENTICATION MIDDLEWARE
const authMiddleware = require('../../middleware/auth.middleware');

// ROLE MIDDLEWARE
const roleMiddleware = require('../../middleware/role.middleware');

// CREATE USER
Router.post(
    '/',
    authMiddleware.apiAuth,
    roleMiddleware.allowRoles('admin'),
    userController.createUser
);

// GET ALL USERS
Router.get(
    '/',
    authMiddleware.apiAuth,
    roleMiddleware.allowRoles('admin'),
    userController.getAllUsers
);

// GET SINGLE USER
Router.get(
    '/:id',
    authMiddleware.apiAuth,
    roleMiddleware.allowRoles('admin'),
    userController.getUserById
);

// UPDATE USER
Router.put(
    '/:id',
    authMiddleware.apiAuth,
    roleMiddleware.allowRoles('admin'),
    userController.updateUser
);

// DELETE USER
Router.delete(
    '/:id',
    authMiddleware.apiAuth,
    roleMiddleware.allowRoles('admin'),
    userController.deleteUser
);

// UPDATE USER STATUS
Router.patch(
    '/:id/status',
    authMiddleware.apiAuth,
    roleMiddleware.allowRoles('admin'),
    userController.updateUserStatus
);

module.exports = Router;