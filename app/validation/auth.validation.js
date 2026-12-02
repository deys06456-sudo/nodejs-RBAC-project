const Joi = require('joi');

class AuthValidation {
    // Static Validation
    static signup = Joi.object({

        name: Joi.string().trim().required().messages({
            'string.empty': 'Name is required',
            'any.required': 'Name is required'
        }),

        email: Joi.string().trim().email().required().messages({
            'string.email': 'please provied a valid email address',
            'string.empty': 'Email is required',
            'any.required': 'Email is required'
        }),

        mobile: Joi.string()
            .trim()
            .pattern(/^[6-9]\d{9}$/)
            .required()
            .messages({
                'string.pattern.base': 'please provide a valid 10-digit mobile number',
                'string.empty': 'mobile number is required',
                'any.required': 'mobile number is required'
            }),

        address: Joi.string()
            .trim()
            .allow('')
            .optional(),

        password: Joi.string().min(8).required().messages({
            'string.min': 'Password must be at least 8 characters',
            'string.empty': 'password is required',
            'any.required': 'password is required'
        })
    });


    // Signin Validation
    static signin = Joi.object({

        email: Joi.string().trim().email().required().messages({
            'string.email': 'Please provide a valid email address',
            'string.empty': 'Email is required',
            'any.required': 'Email is required'
        }),

        password: Joi.string()
            .required()
            .messages({
                'string.empty': 'Password is required',
                'any.required': 'Password is required'
            })

    });
}

module.exports = AuthValidation;