const mongoose = require ('mongoose');

// ROLE SCHEMA 
const roleSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [ true, 'Role name is required'],
            unique: true,
            trim : true,
            lowercase: true
        },

        permissions: {
            type: [String],
            default: []

        },

        description: {
            type: String,
            default: ''
        }
    },

    {
        timestamps: true
    }
);

// ROLE MODEL
const Role = mongoose.model('Role', roleSchema);
module.exports = Role;