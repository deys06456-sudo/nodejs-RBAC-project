const User = require('../model/user.model');

const bcrypt = require ('bcrypt');

const AppError = require ('../utils/app.error');
const {
    generateAccessToken,
    generateRefreshToken
} = require ('../utils/generate.token');

class AuthService {
    // REGISTER USER
    async register (userData) {

        const  {
            name,
            email, 
            mobile,
            password,
        } = userData;

        // CHECK EXISTING USER
        const existingUser = await User.findOne({
            email: email.toLowerCase().trim()
        });

         if (existingUser) {
            throw new AppError('Email already exists', 409);
        }

        // HASH PASSWORD
        const hashPassword = await bcrypt.hash(password, 12);

        // CREATE USER
        const user = await User.create({
            name,
            email: email.toLowerCase().trim(),
            mobile,
            password: hashPassword,
            role: 'user'
        });

        return user;
    }


    //LOGIN USER 
    async login(email, password) {
        const user = await User.findOne({
            email: email.toLowerCase().trim()
        })

        .select('+password')

        if(!user) {
            throw new AppError('Invalid email or password', 401);
        }

        if (!user.isActive) {
            throw new AppError('Your account is inactive', 403);
        }

        // COMPARE PASSWORD 
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if(!isMatch) {
            throw new AppError('Invalid email or password', 401);
        }

        // GENERATE ACCESS TOKENS
        const accessToken = generateAccessToken(user);

        // GENERATE REFRESH TOKEN
        const refreshToken = generateRefreshToken(user);

        // REMOVE PASSWORD FROM RESPONSE
        const safeUser = user.toObject();
        delete safeUser.password;

        return {
            user: safeUser,
            accessToken,
            refreshToken
        };
    }
}

module.exports = new AuthService();