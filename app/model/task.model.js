const mongoose = require ('mongoose');

// TASK SCHEMA
const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Task title is required'],
            trim: true
        },

        description: {
            type: String,
            required: [true, 'Task description is required'],
            trim: true
        },

        priority: {
            type: String,
            enum: ['low' , 'medium' , 'high'],
            default: 'medium'
        },

        status: {
            type: String,
            enum: ['pending', 'in-progress', 'completed'],
            default: 'pending'
        },

        assignedTo: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            default: null
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'Task creator is required']
        },

        dueDate: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true
    }
);

// TASK MODEL
const Task = mongoose.model('Task', taskSchema);

module.exports = Task;