const Task = require('../../model/task.model');

class TaskController {
    // CREATE TASK 
    async createTask(req, res, next) {
        try {
            const { title,
                description,
                priority,
                status,
                assignedTo,
                dueDate
            } = req.body;

            // CREATE TASK 
            const task = await Task.create({
                title,
                description,
                priority,
                status,
                assignedTo,
                dueDate,
                createdBy: req.user.id
            });

            return res.status(201).json({
                success: true,
                message: 'Task created successfully',
                data: task
            });

        } catch (error) {
            next(error);
        }
    }

    // GET ALL TASKS
    async getAllTasks(req, res, next) {
        try {
            const tasks = await Task.find()
                .populate('assignedTo', 'name email')
                .populate('createdBy', 'name email');
            return res.status(200).json({
                success: true,
                message: 'Tasks fetched successfully',
                data: tasks
            });
        } catch (error) {
            next(error);
        }
    }


    // GET SINGLE TASK
    async getTaskById(req, res, next) {
        try {
            const task = await Task.findById(req.params.id)
                .populate('assignedTo', 'name email')
                .populate('createdBy', 'name email');

            // CHECK TASK 
            if (!task) {
                return res.status(404).json({
                    success: false,
                    message: 'Task not found',
                    data: task
                });
            }
            return res.status(200).json({
                success: true,
                message: 'Task fetched successfully',
                data: task
            });
        } catch (error) {
            next(error);
        }
    }


    // GET SINGLE TASK 
    async getTaskById(req, res, next) {
        try {
            const task = await Task.findById(req.params.id)
                .populate('assignedTo', 'name email')
                .populate('createdBy', 'name email');

            // CHECK TASK
            if (!task) {
                return res.status(404).json({
                    success: false,
                    message: 'Task not found'
                });
            }

            return res.status(200).json({
                success: true,
                message: 'Task fetched successfully',
                data: task
            });
        } catch (error) {
            next(error);
        }
    }


    // UPDATE TASK
    async updateTask(req, res, next) {
        try {
            const {
                title,
                description,
                priority,
                status,
                assignedTo,
                dueDate
            } = req.body;

            // UPDATE TASK
            const task = await Task.findByIdAndUpdate(
                req.params.id,
                {
                    title,
                    description,
                    priority,
                    status,
                    assignedTo,
                    dueDate
                },
                {
                    new: true,
                    runValidators: true
                }
            );


            // CHECK TASK
            if (!task) {
                return res.status(404).json({
                    success: false,
                    message: 'Task not found'
                });
            }

            return res.status(200).json({
                success: true,
                message: 'Task updated successfully',
                data: task
            });
        } catch (error) {
            next(error);
        }
    }


    // DELETE TASK
    async deleteTask(req, res, next) {
        try {
            const task = await Task.findByIdAndDelete(req.params.id);

            // CHECK TASK 
            if (!task) {
                return res.status(404).json({
                    success: false,
                    message: 'Task not found'
                });
            }

            return res.status(200).json({
                success: true,
                message: 'Task deleted successfully'
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new TaskController()