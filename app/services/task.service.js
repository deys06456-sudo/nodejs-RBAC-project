const Task = require('../model/task.model');

const AppError = require('../utils/app.error');

const pagination = require('../utils/pagination');

class TaskService {

    // CREATE TASK
    async createTask(data, userId) {

        return Task.create({
            ...data,
            createdBy: userId
        });
    }


    // GET ALL TASKS
    async getAllTasks(req) {

        const { page, limit, skip } = pagination(req);

        const [tasks, total] = await Promise.all([

            Task.find()
                .populate('assignedTo', 'name email')
                .populate('createdBy', 'name email')
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit),

            Task.countDocuments()
        ]);

        return {
            tasks,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        };
    }


    // GET SINGLE TASK
    async getTaskById(id) {

        const task = await Task.findById(id)
            .populate('assignedTo', 'name email')
            .populate('createdBy', 'name email');

        if (!task) {
            throw new AppError('Task not found', 404);
        }

        return task;
    }


    // UPDATE TASK
    async updateTask(id, data) {

        const task = await Task.findByIdAndUpdate(
            id,
            data,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            throw new AppError('Task not found', 404);
        }

        return task;
    }


    // DELETE TASK
    async deleteTask(id) {

        const task = await Task.findByIdAndDelete(id);

        if (!task) {
            throw new AppError('Task not found', 404);
        }

        return task;
    }
}

module.exports = new TaskService();