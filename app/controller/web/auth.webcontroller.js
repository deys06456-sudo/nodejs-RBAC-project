
const User = require('../../model/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

class authWebController {

    // ================= REGISTER PAGE =================
    async registerPage(req, res) {
        try {
            return res.render('auth/register', {
                title: 'Register'
            });
        } catch (error) {
            console.error('Register Page Error:', error);
            return res.status(500).send(error.message);
        }
    }


    // ================= REGISTER USER =================
    async register(req, res) {
        try {
            const { name, email, password, mobile } = req.body;

            // CHECK REQUIRED FIELDS
            if (!name || !email || !password || !mobile) {
                return res.status(400).render('auth/register', {
                    title: 'Register',
                    error: 'All fields are required'
                });
            }

            // CHECK EXISTING USER
            const existingUser = await User.findOne({ email });

            if (existingUser) {
                return res.status(409).render('auth/register', {
                    title: 'Register',
                    error: 'Email already registered'
                });
            }

            // HASH PASSWORD
            const hashedPassword = await bcrypt.hash(password, 12);

            // CREATE USER
            await User.create({
                name,
                email,
                mobile,
                password: hashedPassword,
                role: 'user'
            });

            return res.redirect('/login');

        } catch (error) {
            console.error('Register Error:', error);

            return res.status(500).render('auth/register', {
                title: 'Register',
                error: 'Registration failed'
            });
        }
    }


    // ================= LOGIN PAGE =================
    async loginPage(req, res) {
        try {
            return res.render('auth/login', {
                title: 'Login'
            });
        } catch (error) {
            console.error('Login Page Error:', error);
            return res.status(500).send(error.message);
        }
    }


    // ================= LOGIN USER =================
    async login(req, res) {
        try {
            const { email, password } = req.body;

            // CHECK REQUIRED FIELDS
            if (!email || !password) {
                return res.status(400).render('auth/login', {
                    title: 'Login',
                    error: 'Email and password are required'
                });
            }

            // FIND USER
            const user = await User.findOne({ email }).select('+password');

            if (!user) {
                return res.status(401).render('auth/login', {
                    title: 'Login',
                    error: 'Invalid email or password'
                });
            }

            // CHECK PASSWORD
            const isMatch = await bcrypt.compare(
                password,
                user.password
            );

            if (!isMatch) {
                return res.status(401).render('auth/login', {
                    title: 'Login',
                    error: 'Invalid email or password'
                });
            }

            // CHECK USER STATUS
            if (user.isActive === false) {
                return res.status(403).render('auth/login', {
                    title: 'Login',
                    error: 'Your account is inactive'
                });
            }

            // GENERATE JWT ACCESS TOKEN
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

            // STORE TOKEN IN HTTP-ONLY COOKIE
            res.cookie('accessToken', accessToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 15 * 60 * 1000
            });

            return res.redirect('/dashboard');

        } catch (error) {
            console.error('Login Error:', error);

            return res.status(500).render('auth/login', {
                title: 'Login',
                error: 'Login failed'
            });
        }
    }


    // ================= LOGOUT =================
    async logout(req, res) {
        try {
            res.clearCookie('accessToken', {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax'
            });

            return res.redirect('/login');

        } catch (error) {
            console.error('Logout Error:', error);
            return res.status(500).send('Logout failed');
        }
    }

}

module.exports = new authWebController();
