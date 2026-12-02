const jwt = require('jsonwebtoken');
const User = require('../model/user.model');

const authMiddleware = {

    // API AUTHENTICATION 
    async apiAuth(req, res, next) {
        try {
            // GET TOKEN FROM AUTHENTICATION HEADER
            const authHeader = req.headers.authorization;

            if (!authHeader || !authHeader.startsWith('Bearer ')) {
                return res.status(401).json({
                    success: false,
                    message: 'Authentication token is required'
                });
            }

            const token = authHeader.split(' ')[1];

            // VERIFY TOKEN 
            const decoded = jwt.verify(
                token,
                process.env.JWT_ACCESS_SECRET
            );

            // FIND USER
            const user = await User.findById(decoded.id)

            if (!user) {
                return res.status(401).json({
                    success: false,
                    message: 'User not found'
                });
            }

            // CHECK USER STATUS
            if (!user.isActive) {
                return res.status(403).json({
                    success: false,
                    message: 'Your account is inactive'
                });
            }

            // STORE USER DATA
            req.user = user;
            res.locals.currentUser = user;
            next();

        } catch (error) {
            return res.status(401).json({
                success: false,
                message: 'Invalid or expired token'
            });
        }
    },

    // WEB AUTHENTICATION
    async webAuth(req, res, next) {
        try {

            const token = req.cookies.accessToken;

            if (!token) {
                return res.redirect('/login');
            }

            const decoded = jwt.verify(
                token,
                process.env.JWT_ACCESS_SECRET
            );

            const user = await User.findById(decoded.id);

            if (!user || !user.isActive) {
                return res.redirect('/login');
            }

            req.user = user;
            res.locals.currentUser = user;
            next();

        } catch (error) {
            return res.redirect('/login');
        }
    }
};

module.exports = authMiddleware;