const User = require('../../model/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const MailService = require('../../services/mail.service');
const crypto = require('crypto');

class AuthController {
    async register(req, res) {
        try {
            // GET USER DATA
            const { name, email, mobile, password } = req.body;

            // VALIDATION
            if (!name || !email || !mobile || !password) {
                return res.status(400).json({
                    success: false,
                    message: 'Name, email, mobile and password are required'
                });
            }

            // PASSWORD VALIDATION
            if (password.length < 8) {
                return res.status(400).json({
                    success: false,
                    message: 'Password must be at least 8 characters'
                });
            }

            // CHECK EXISTING USER
            const normalizedEmail = email.toLowerCase().trim();

            const existingUser = await User.findOne({
                email: normalizedEmail
            });

            if (existingUser) {
                return res.status(409).json({
                    success: false,
                    message: 'Email already registered'
                });
            }

            // HASH PASSWORD
            const hashpassword = await bcrypt.hash(password, 12);

            // CREATE NEW USER
            const user = new User({
                name: name.trim(),
                email: normalizedEmail,
                mobile: mobile.trim(),
                password: hashpassword
            });

            // SAVE USER
            await user.save();

            // SEND RESPONSE
            return res.status(201).json({
                success: true,
                message: 'User registered successfully',
                data: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    mobile: user.mobile,
                    role: user.role
                }
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }


    // LOGIN USER
    async login(req, res) {
        try {
            // GET LOGIN DATA
            const { email, password } = req.body;

            // VALIDATION
            if (
                typeof email !== 'string' ||
                !email.trim() ||
                typeof password !== 'string' ||
                !password
            ) {
                return res.status(400).json({
                    success: false,
                    message: 'Email and password are required'
                });
            }

            // NORMALIZE EMAIL
            const normalizedEmail = email.toLowerCase().trim();

            // FIND USER
            const user = await User.findOne({
                email: normalizedEmail
            }).select('+password');

            // CHECK USER EXISTS
            if (!user) {
                return res.status(401).json({
                    success: false,
                    message: 'Invalid email or password'
                });
            }

            // CHECK USER ACCOUNT STATUS
            if (!user.isActive) {
                return res.status(403).json({
                    success: false,
                    message: 'Your account is inactive'
                });
            }

            // COMPARE PASSWORD
            const isMatch = await bcrypt.compare(
                password,
                user.password
            );

            if (!isMatch) {
                return res.status(401).json({
                    success: false,
                    message: 'Invalid email or password'
                });
            }

            // GENERATE ACCESS TOKEN
            const accessToken = jwt.sign(
                {
                    id: user._id,
                    role: user.role
                },
                process.env.JWT_ACCESS_SECRET,
                {
                    expiresIn: '15m'
                }
            );

            // GENERATE REFRESH TOKEN
            const refreshToken = jwt.sign(
                {
                    id: user._id
                },
                process.env.JWT_REFRESH_SECRET,
                {
                    expiresIn: '7d'
                }
            );

            // STORE REFRESH TOKEN IN DATABASE
            user.refreshToken = refreshToken;
            await user.save();

            // STORE REFRESH TOKEN IN HTTP-ONLY COOKIE
            res.cookie('refreshToken', refreshToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                maxAge: 7 * 24 * 60 * 60 * 1000,
                path: '/'
            });

            // SEND RESPONSE
            return res.status(200).json({
                success: true,
                message: 'Login successful',
                accessToken,
                data: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            });

        } catch (error) {
            console.log('Login Error:', error);

            return res.status(500).json({
                success: false,
                message: 'Internal server error'
            });
        }
    }

    // FORGOT PASSWORD
    async forgotPassword(req, res) {
        try {

            // GET EMAIL
            const { email } = req.body;

            // VALIDATION
            if (typeof email !== 'string' || !email.trim()) {
                return res.status(400).json({
                    success: false,
                    message: 'Valid email is required'
                });
            }

            // NORMALIZE EMAIL
            const normalizedEmail = email.toLowerCase().trim();

            // FIND USER
            const user = await User.findOne({
                email: normalizedEmail
            });

            // USER NOT FOUND
            if (!user) {
                console.log('Forgot password: User not found');

                return res.status(200).json({
                    success: true,
                    message: 'If the email is registered, a reset link will be sent'
                });
            }

            // GENERATE RESET TOKEN
            const resetToken = crypto.randomBytes(32).toString('hex');

            // HASH RESET TOKEN
            const hashedToken = crypto
                .createHash('sha256')
                .update(resetToken)
                .digest('hex');

            // SAVE RESET TOKEN
            user.resetPasswordToken = hashedToken;

            // TOKEN EXPIRY (10 MINUTES)
            user.resetPasswordExpires = Date.now() + 10 * 60 * 1000;

            await user.save();

            // CREATE RESET LINK
            const resetLink =
                `${process.env.FRONTEND_HOST}/reset-password/${resetToken}`;
            // SEND EMAIL
            const emailInfo = await MailService.sendResetPasswordEmail(
                user.email,
                resetLink
            );

            console.log('Reset email sent:', emailInfo.messageId);

            // RESPONSE
            return res.status(200).json({
                success: true,
                message: 'If the email is registered, a reset link will be sent'
            });

        } catch (error) {

            console.log('Forgot Password Error:', error);

            return res.status(500).json({
                success: false,
                message: 'Unable to send password reset email'
            });
        }
    }


    // RESET PASSWORD
    async resetPassword(req, res) {
        try {

            // GET TOKEN FROM URL
            const { token } = req.params;

            // GET PASSWORD FROM BODY
            const { password } = req.body;


            // PASSWORD VALIDATION
            if (
                typeof token !== 'string' ||
                !/^[a-f0-9]{64}$/i.test(token) ||
                typeof password !== 'string' ||
                password.length < 8
            ) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid token or password'
                });
            }

            // HASH RECEIVED TOKEN
            const hashedToken = crypto
                .createHash('sha256')
                .update(token)
                .digest('hex');

            // FIND USER
            const user = await User.findOne({
                resetPasswordToken: hashedToken,
                resetPasswordExpires: { $gt: Date.now() }
            });

            // INVALID TOKEN
            if (!user) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid or expired reset token'
                });
            }

            // HASH NEW PASSWORD
            user.password = await bcrypt.hash(password, 12);

            // REMOVE RESET TOKEN
            user.resetPasswordToken = undefined;
            user.resetPasswordExpires = undefined;

            // REMOVE OLD REFRESH TOKEN
            user.refreshToken = undefined;

            // SAVE USER
            await user.save();

            // RESPONSE
            return res.status(200).json({
                success: true,
                message: 'Password reset successfully'
            });

        } catch (error) {

            console.log('Reset Password Error:', error);

            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }



    // LOGOUT USER
    async logout(req, res) {
        try {

            // GET USER ID FROM AUTH MIDDLEWARE
            const userId = req.user.id;

            // // FIND USER
            const user = await User.findById(userId);

            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: 'User not found'
                });
            }

            // REMOVE REFRESH TOKEN
            user.refreshToken = undefined;
            await user.save();

            // CLEAR REFRESH TOKEN COOKIE
            res.clearCookie('refreshToken', {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                path: '/'
            });

            // SEND RESPONSE
            return res.status(200).json({
                success: true,
                message: 'Logout successful'
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
}

module.exports = new AuthController();