const express = require ('express');

const Router = express.Router();

// TASK CONTROLLER
const roleController = require('../../controller/api/role.controller');

// AUTHENTICATION MIDDLEWARE
const authMiddleware = require ('../../middleware/auth.middleware');

// ROLE MIDDLEWARE
const roleMiddleware = require('../../middleware/role.middleware');

// CREATE ROLE
Router.post(
   '/',
   authMiddleware.apiAuth,
   roleMiddleware.allowRoles('admin'),
   roleController.createRole
);

// GET SINGLE ROLE
Router.get(
    '/:id',
    authMiddleware.apiAuth,
    roleMiddleware.allowRoles('admin'),
    roleController.getRoleById
);

// UPDATE ROLE
Router.put(
    '/:id',
    authMiddleware.apiAuth,
    roleMiddleware.allowRoles('admin'),
    roleController.updateRole
);

// DELETE ROLE
Router.delete(
    '/:id',
    authMiddleware.apiAuth,
    roleMiddleware.allowRoles('admin'),
    roleController.deleteRole
);

module.exports = Router;





