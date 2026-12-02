const mongoose  = require ('mongoose');

// ASSIGNMENT HISTORY SCHEMA
const assignmentHistorySchema = new mongoose.Schema(
    {
        taskId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Task',
            required: [true, 'Task ID is required']
        },

        assignedTo: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            default: null
        },

        previousAssignedTo: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            default: null
        },

        assignedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            default: ''
        },
    },
    {
        timestamps: true
    }
);

// ASSIGNMENT HISTORY MODEL
const AssignmentHistory = mongoose.model(
    'AssignmentHistory',
    assignmentHistorySchema
);

module.exports = AssignmentHistory;
























