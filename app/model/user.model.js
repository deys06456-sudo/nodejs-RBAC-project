const mongoose = require('mongoose');

// USER SCHEMA
const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Name is required'],
            trim: true
        },

        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            lowercase: true,
            trim: true
        },

        mobile: {
            type: String,
            required: [true, 'Mobile is required'],
            trim: true
        },

        password: {
            type: String,
            required: [true, 'Password is required'],
            minlength: 8,
            select: false
        },

        role: {
            type: String,
            enum: ['admin', 'manager', 'user'],
            default: 'user'
        },

        profilePicture: {
            type: String,
            default: ''
        },

        refreshToken: {
            type: String,
            default: undefined
        },

        resetPasswordToken: {
            type: String,
            default: undefined
        },

        resetPasswordExpires: {
            type: Date,
            default: undefined
        },

        isActive: {
            type: Boolean,
            default: true
        },
    },
    {
        timestamps: true
    }
);

// USER MODEL
const User = mongoose.model('User', userSchema);
module.exports = User;