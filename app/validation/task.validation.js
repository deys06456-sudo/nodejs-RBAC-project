const joi = require('joi');

class TaskValidation {
    // MONGODB OBJECT ID VALIDATION 
    static objectId = joi.string().hex().length(24);

    // CREATE TASK VALIDATION 
    static createTask = joi.object({
        title: joi.string().trim().min(2).max(150).required().messages({
            'string.empty': 'Task title is required',
            'any.required': 'Task title is required',
            'string.min': 'Task title must be at least 2 characters',
            'string.max': 'Task title cannot exceed 150 characters'
        }),

        description: joi.string().trim().min(2).max(2000).required().messages({
            'string.empty': 'Task description is required',
            'any.required': 'Task description is required',
            'string.min': 'Task description must be at least 2 characters',
            'string.max': 'Description cannot exceed 2000 characters'
        }),

        priority: joi.string()
            .valid('low', 'medium', 'high')
            .default('medium')
            .messages({
                'any.only': 'Priority must be low, medium or high'
            }),

        status: joi.string()
            .valid('pending', 'in-progress', 'completed')
            .default('pending')
            .messages({
                'any.only': 'Status must be pending, in-progress or completed'
            }),

        assignedTo: TaskValidation.objectId
            .allow(null, '')
            .messages({
                'string.hex': 'Assigned user ID must be a valid MongoDB ObjectId',
                'string.length': 'Assigned user ID must be 24 characters'
            }),

        dueDate: joi.date()
            .iso()
            .allow(null, '')
            .messages({
                'date.format': 'Due date must be a valid ISO date'
            })
    });


    // UPDATE TASK VALIDATION
    static updateTask = joi.object({
        title: joi.string().trim().min(2).max(150).messages({
            'string.min': 'Task title must be at least 2 characters',
            'string.max': 'Task title cannot exceed 150 characters'
        }),

        description: joi.string()
            .trim()
            .min(2)
            .max(2000)
            .messages({
                'string.min': 'Description must be at least 2 characters',
                'string.max': 'Description cannot exceed 2000 characters'
            }),

        priority: joi.string()
            .valid('low', 'medium', 'high')
            .messages({
                'any.only': 'Priority must be low, medium or high'
            }),

        status: joi.string()
            .valid('pending', 'in-progress', 'completed')
            .messages({
                'any.only': 'Status must be pending, in-progress or completed'
            }),

        assignedTo: TaskValidation.objectId
            .allow(null, '')
            .messages({
                'string.hex': 'Assigned user ID must be a valid MongoDB ObjectId',
                'string.length': 'Assigned user ID must be 24 characters'
            }),

        dueDate: joi.date()
            .iso()
            .allow(null, '')
            .messages({
                'date.format': 'Due date must be a valid ISO date'
            })

    }).min(1).messages({
        'object.min': 'At least one field is required to update the task'
    });
}

module.exports = TaskValidation;