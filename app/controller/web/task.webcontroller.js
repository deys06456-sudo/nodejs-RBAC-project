const Task = require('../../model/task.model');
const User = require('../../model/user.model');

class taskWebController {


    // GET ALL TASKS
    async index(req, res) {
        try {
            let filter = {};

            // ADMIN CAN VIEW ALL TASKS
            if (req.user.role === 'admin') {
                filter = {};
            }

            // MANAGER CAN VIEW CREATED TASKS
            else if (req.user.role === 'manager') {
                filter = {
                    createdBy: req.user._id
                };
            }

            // EMPLOYEE CAN VIEW ASSIGNED TASKS
            else {
                filter = {
                    assignedTo: req.user._id
                };
            }

            // PAGINATION
            const page = Math.max(
                parseInt(req.query.page) || 1,
                1
            );

            const limit = Math.min(
                Math.max(parseInt(req.query.limit) || 10, 1),
                100
            );

            // TOTAL TASKS
            const totalTasks = await Task.countDocuments(filter);

            const totalPages = Math.ceil(totalTasks / limit);

            // FETCH TASKS
            const tasks = await Task.find(filter)
                .populate('assignedTo', 'name email')
                .populate('createdBy', 'name email')
                .sort({ createdAt: -1 })
                .skip((page - 1) * limit)
                .limit(limit);

            return res.render('tasks/all-data', {
                title: 'All Tasks',
                tasks,
                currentUser: req.user,

                // PAGINATION DATA
                pagination: {
                    page,
                    limit,
                    totalPages
                }
            });

        } catch (error) {
            console.error('Get Tasks Error:', error);
            return res.status(500).send('Unable to fetch tasks');
        }
    }


    // CREATE TASK PAGE
    async createPage(req, res) {
        try {
            const employees = await User.find({
                role: 'user',
                isActive: true
            }).select('name email');

            return res.render('tasks/create', {
                title: 'Create Task',
                employees
            });

        } catch (error) {
            console.error('Create Page Error:', error);
            return res.status(500).send('Unable to open create page');
        }
    }

    // CREATE TASK
    async create(req, res) {
        try {
            const {
                title,
                description,
                priority,
                assignedTo,
                dueDate
            } = req.body;

            // CHECK EMPLOYEE
            const employee = await User.findOne({
                _id: assignedTo,
                role: 'user',
                isActive: true
            });

            if (!employee) {
                return res.status(400).send('Invalid employee');
            }

            // CREATE TASK
            await Task.create({
                title,
                description,
                priority: priority || 'medium',
                status: 'pending',
                assignedTo: employee._id,
                createdBy: req.user._id,
                dueDate: dueDate || null
            });

            return res.redirect('/tasks');

        } catch (error) {
            console.error('Create Task Error:', error);
            return res.status(500).send('Unable to create task');
        }
    }

    // EDIT TASK PAGE
    async editPage(req, res) {
        try {
            const task = await Task.findById(req.params.id)
                .populate('assignedTo', 'name email');

            if (!task) {
                return res.status(404).send('Task not found');
            }

            // MANAGER CAN EDIT ONLY OWN CREATED TASKS
            if (
                req.user.role === 'manager' &&
                task.createdBy.toString() !== req.user._id.toString()
            ) {
                return res.status(403).send('You cannot edit this task');
            }

            const employees = await User.find({
                role: 'user',
                isActive: true
            }).select('name email');

            return res.render('tasks/edit', {
                title: 'Edit Task',
                task,
                employees
            });

        } catch (error) {
            console.error('Edit Page Error:', error);
            return res.status(500).send('Unable to open edit page');
        }
    }

    // UPDATE TASK
    async update(req, res) {
        try {
            const {
                title,
                description,
                priority,
                assignedTo,
                dueDate
            } = req.body;

            const task = await Task.findById(req.params.id);

            if (!task) {
                return res.status(404).send('Task not found');
            }

            if (
                req.user.role === 'manager' &&
                task.createdBy.toString() !== req.user._id.toString()
            ) {
                return res.status(403).send('You cannot update this task');
            }

            const employee = await User.findOne({
                _id: assignedTo,
                role: 'user',
                isActive: true
            });

            if (!employee) {
                return res.status(400).send('Invalid employee');
            }

            task.title = title;
            task.description = description;
            task.priority = priority;
            task.assignedTo = employee._id;
            task.dueDate = dueDate || null;

            await task.save();

            return res.redirect('/tasks');

        } catch (error) {
            console.error('Update Task Error:', error);
            return res.status(500).send('Unable to update task');
        }
    }

    // DELETE TASK PAGE
    async deletePage(req, res) {
        try {
            const task = await Task.findById(req.params.id);

            if (!task) {
                return res.status(404).send('Task not found');
            }

            if (
                req.user.role === 'manager' &&
                task.createdBy.toString() !== req.user._id.toString()
            ) {
                return res.status(403).send('You cannot delete this task');
            }

            return res.render('tasks/delete', {
                title: 'Delete Task',
                task
            });

        } catch (error) {
            console.error('Delete Page Error:', error);
            return res.status(500).send('Unable to open delete page');
        }
    }

    // EMPLOYEE UPDATE STATUS PAGE
    async updateStatusPage(req, res) {
        try {
            const task = await Task.findOne({
                _id: req.params.id,
                assignedTo: req.user._id
            });

            if (!task) {
                return res.status(404).send('Assigned task not found');
            }

            return res.render('tasks/update-status', {
                title: 'Update Task Status',
                task
            });

        } catch (error) {
            console.error('Update Status Page Error:', error);
            return res.status(500).send('Unable to open status page');
        }
    }


    // DELETE TASK
    async delete(req, res) {
        try {
            const task = await Task.findById(req.params.id);

            if (!task) {
                return res.status(404).send('Task not found');
            }

            // MANAGER CAN DELETE OWN TASKS ONLY
            if (
                req.user.role === 'manager' &&
                task.createdBy.toString() !== req.user._id.toString()
            ) {
                return res.status(403).send('You cannot delete this task');
            }

            await Task.findByIdAndDelete(req.params.id);

            return res.redirect('/tasks');

        } catch (error) {
            console.error('Delete Task Error:', error);
            return res.status(500).send('Unable to delete task');
        }
    }


    // EMPLOYEE UPDATE OWN TASK STATUS
    async updateStatus(req, res) {
        try {
            const { status } = req.body;

            const allowedStatus = [
                'pending',
                'in-progress',
                'completed'
            ];

            if (!allowedStatus.includes(status)) {
                return res.status(400).send('Invalid task status');
            }

            const task = await Task.findOne({
                _id: req.params.id,
                assignedTo: req.user._id
            });

            if (!task) {
                return res.status(404).send('Assigned task not found');
            }

            task.status = status;

            await task.save();

            return res.redirect('/tasks');

        } catch (error) {
            console.error('Update Status Error:', error);
            return res.status(500).send('Unable to update status');
        }
    }
}

module.exports = new taskWebController();