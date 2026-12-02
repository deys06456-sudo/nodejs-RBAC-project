const express = require('express');
const Router = express.Router();

const taskController = require('../../controller/web/task.webcontroller');

const authMiddleware = require('../../middleware/auth.middleware');
const roleMiddleware = require('../../middleware/role.middleware');

// GET ALL TASKS
Router.get(
    '/',
    authMiddleware.webAuth,
    taskController.index
);

// CREATE TASK PAGE
Router.get(
    '/create',
    authMiddleware.webAuth,
    roleMiddleware.allowRoles('admin', 'manager'),
    taskController.createPage
);

// CREATE TASK
Router.post(
    '/create',
    authMiddleware.webAuth,
    roleMiddleware.allowRoles('admin', 'manager'),
    taskController.create
);

// EDIT TASK PAGE
Router.get(
    '/edit/:id',
    authMiddleware.webAuth,
    roleMiddleware.allowRoles('admin', 'manager'),
    taskController.editPage
);

// UPDATE TASK
Router.post(
    '/update/:id',
    authMiddleware.webAuth,
    roleMiddleware.allowRoles('admin', 'manager'),
    taskController.update
);

// DELETE TASK
Router.post(
    '/delete/:id',
    authMiddleware.webAuth,
    roleMiddleware.allowRoles('admin', 'manager'),
    taskController.delete
);

// DELETE TASK PAGE
Router.get(
    '/delete/:id',
    authMiddleware.webAuth,
    roleMiddleware.allowRoles('admin', 'manager'),
    taskController.deletePage
);

// EMPLOYEE UPDATE OWN TASK STATUS
Router.post(
    '/status/:id',
    authMiddleware.webAuth,
    roleMiddleware.allowRoles('user'),
    taskController.updateStatus
);

module.exports = Router;