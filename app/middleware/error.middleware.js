const logger = require ('../utils/logger');

// 404 ERROR
const notFound = (req, res, next) => {
    const error = new Error(
        `Router not found: ${req.originalUrl}`
    );

    error.statusCode = 404;

    next(error);
};

//GLOBAL ERROR HANDLER 
const errorHandler = (err, req, res, next) => {
    logger.error(`${req.method} ${req.originalUrl}: ${err.message}`);

    const statusCode = err.statusCode || (err.name === 'ValidationError' ? 400 : 500);

    return res.status(statusCode).json({
        success: false,
        message: statusCode === 500
        ? 'Internal server error'
        : err.message
    });
};

module.exports = {
    notFound,
    errorHandler
};