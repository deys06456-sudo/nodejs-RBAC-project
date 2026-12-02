const User = require('../../model/user.model');
const logger = require('../../utils/logger');

class userController {
    // GET CREATE USER
    async createUser(req, res, next) {
        try {
            const {
                name,
                email,
                mobile,
                password,
                role
            } = req.body;

            //CHECK EXISTING USER
            const existingUser = await User.findOne({ email });

            if (existingUser) {
                logger.warn(`User creation failed: ${email} already exists`);

                return res.status(409).json({
                    success: false,
                    message: 'User already exists'
                });
            }

            // CREATE USER
            const user = await User.create({
                name,
                email,
                mobile,
                password,
                role
            });

            // REMOVE PASSWORD FROM RESPONSE
            const userData = user.toObject();
            delete userData.password;

            logger.info(`User created successfully: ${user._id}`);

            return res.status(201).json({
                success: true,
                message: 'User create successfully',
                data: userData
            });
        } catch (error) {
            logger.error('Create user failed: %s', error.message);
            next(error);
        }
    }



    // GET ALL USERS
    async getAllUsers(req, res, next) {
        try {
            // GET ALL USERS
            const users = await User.find()
                .populate('role', 'name permissions');

            logger.info('All users fetched successfully');

            return res.status(200).json({
                success: true,
                message: 'Users fetched successfully',
                data: users
            });

        } catch (error) {
            logger.error('Get all users failed: %s', error.message);
            next(error);
        }
    }



    // GET SINGLE USER
    async getUserById(req, res, next) {
        try {
            // FIND USER BY ID
            const user = await User.findById(req.params.id)
                .populate('role', 'name permissions');

            // CHECK USER
            if (!user) {
                logger.warn(`User not found: ${req.params.id}`);

                return res.status(404).json({
                    success: false,
                    message: 'User not found',
                });
            }

            return res.status(200).json({
                success: true,
                message: 'User fetched successfully',
                data: user
            });
        } catch (error) {
            logger.error('Get user by ID failed: %s', error.message);
            next(error);
        }
    }



    // UPDATE USER
    async updateUser(req, res, next) {
        try {
            const { name, email, mobile, role } = req.body;

            // UPDATE USER
            const user = await User.findByIdAndUpdate(
                req.params.id,
                {
                    name,
                    email,
                    mobile,
                    role
                },
                {
                    new: true,
                    runValidators: true
                }
            ).populate('role', 'name permissions');

            // CHECK USER
            if (!user) {
                logger.warn(`User update failed: ${req.params.id} not found`);
                return res.status(404).json({
                    success: false,
                    message: 'User not found'
                });
            }

            logger.info(`User updated successfully: ${user._id}`);

            return res.status(200).json({
                success: true,
                message: 'User update successfully',
                data: user
            });
        } catch (error) {
            logger.error('Update user failed: %s', error.message);
            next(error);
        }
    }




    // DELETE USER
    async deleteUser(req, res, next) {
        try {
            // DELETE USER
            const user = await User.findByIdAndDelete(req.params.id);

            // CHECK USER
            if (!user) {
                logger.warn(`User deletion failed: ${req.params.id} not found`);
                return res.status(404).json({
                    success: false,
                    message: 'User not found'
                });
            }

            logger.info(`User deleted successfully: ${user._id}`);

            return res.status(200).json({
                success: true,
                message: 'User delete successfully'
            });
        } catch (error) {
            logger.error('Delete user failed: %s', error.message);
            next(error);
        }
    }



    // UPDATE USER STATUS
    async updateUserStatus(req, res, next) {
        try {
            const { isActive } = req.body;

             // VALIDATE STATUS
            if (typeof isActive !== 'boolean') {
                return res.status(400).json({
                    success: false,
                    message: 'isActive must be a boolean'
                });
            }

            // UPADATE USER STATUS
            const user = await User.findByIdAndUpdate(
                req.params.id,
                {
                    isActive
                },
                {
                    new: true,
                    runValidators: true
                }
            );

            // CHECK USER
            if (!user) {

                logger.warn(`User status update failed: ${req.params.id} not found`);

                return res.status(404).json({
                    success: false,
                    message: 'User not foud'
                });
            }

            logger.info(`User status updated successfully: ${user._id}`);

            return res.status(200).json({
                success: true,
                message: 'User status updated successfully',
                data: user
            });
        } catch (error) {
            logger.error('Update user status failed: %s', error.message);
            next(error);
        }
    }
}

module.exports = new userController();