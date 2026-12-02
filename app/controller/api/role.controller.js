const Role = require('../../model/role.model');

class roleController {
    // CREATE ROLE
    async createRole(req, res, next) {
        try {
            const { name, permissions, description } = req.body;

            // CHECK EXISTING ROLE
            const existingRole = await Role.findOne({ name });

            if (existingRole) {
                return res.status(409).json({
                    success: false,
                    message: 'Role already exists'
                });
            }

            // CREATE ROLE
            const role = await Role.create({
                name,
                permissions,
                description
            });

            return res.status(201).json({
                success: true,
                message: 'Role created successfully',
                data: role
            });
        } catch (error) {
            next(error);
        }
    }


    // GET SINGLE ROLE
    async getRoleById(req, res, next) {
        try {
            const role = await Role.findById(req.params.id);

            if (!role) {
                return res.status(404).json({
                    success: false,
                    message: 'Role not found'
                });
            }

            return res.status(200).json({
                success: true,
                data: role
            });
        } catch (error) {
            next(error);
        }
    }


    // UPDATE ROLE
    async updateRole (req, res, next) {
        try {
            const { name , permissions , description } = req.body;

            const role = await Role.findByIdAndUpdate (
                req.params.id,
                {
                    name,
                    permissions,
                    description
                },
                {
                    new: true,
                    runValidators: true
                }
            );

            if(!role) {
                return res.status(404).json({
                    success: false,
                    message: 'Role not found',
                });
            }

            return res.status(200).json({
                success: true,
                message: 'Role updated successfully',
                data: role
            });
        } catch (error) {
            next (error);
        }
    }


    
    // DELETE ROLE
    async deleteRole(req, res, next) {
        try {
            const role = await Role.findByIdAndDelete(req.params.id);

            if (!role) {
                return res.status(404).json({
                    success: false,
                    message: 'Role not found'
                });
            }

            return res.status(200).json({
                success: true,
                message: 'Role deleted successfully'
            });
        } catch (error) {
            next (error);
        }
    }
}

module.exports = new roleController();