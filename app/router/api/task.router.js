
const express = require('express');
const Router = express.Router();

// TASK CONTROLLER
const taskController = require('../../controller/api/task.controller');

// AUTHENTICATION MIDDLEWARE
const authMiddleware = require('../../middleware/auth.middleware');

// ROLE MIDDLEWARE
const roleMiddleware = require('../../middleware/role.middleware');

// CREATE TASK
Router.post(
    '/',
    authMiddleware.apiAuth,
    roleMiddleware.allowRoles('admin', 'manager'),
    taskController.createTask
);

// GET ALL TASKS
Router.get(
    '/',
    authMiddleware.apiAuth,
    taskController.getAllTasks
);

// GET SINGLE TASK
Router.get(
    '/:id',
    authMiddleware.apiAuth,
    taskController.getTaskById
);

// UPDATE TASK
Router.put(
    '/:id',
    authMiddleware.apiAuth,
    roleMiddleware.allowRoles('admin', 'manager'),
    taskController.updateTask
);

// DELETE TASK
Router.delete(
    '/:id',
    authMiddleware.apiAuth,
    roleMiddleware.allowRoles('admin', 'manager'),
    taskController.deleteTask
);

module.exports = Router;
