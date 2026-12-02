const express = require('express');
const Router = express.Router();

const dashboardController = require('../../controller/web/dashboard.controller');

const authMiddleware = require('../../middleware/auth.middleware');

// DASHBOARD
Router.get(
    '/',
    authMiddleware.webAuth,
    dashboardController.index
);

module.exports = Router;