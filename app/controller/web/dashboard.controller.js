const User = require('../../model/user.model');
const Task = require('../../model/task.model');

class dashboardController {

    async index(req, res) {
        try {
            const role = req.user.role;

            let stats = {};

            // ADMIN DASHBOARD
            if (role === 'admin') {

                const [
                    totalUsers,
                    totalTasks,
                    completedTasks,
                    pendingTasks
                ] = await Promise.all([

                    User.countDocuments(),

                    Task.countDocuments(),

                    Task.countDocuments({
                        status: 'completed'
                    }),

                    Task.countDocuments({
                        status: 'pending'
                    })

                ]);

                stats = {
                    totalUsers,
                    totalTasks,
                    completedTasks,
                    pendingTasks
                };
            }

            // MANAGER DASHBOARD
            else if (role === 'manager') {

                const filter = {
                    createdBy: req.user._id
                };

                const [
                    totalTasks,
                    completedTasks,
                    pendingTasks
                ] = await Promise.all([

                    Task.countDocuments(filter),

                    Task.countDocuments({
                        ...filter,
                        status: 'completed'
                    }),

                    Task.countDocuments({
                        ...filter,
                        status: 'pending'
                    })

                ]);

                stats = {
                    totalTasks,
                    completedTasks,
                    pendingTasks
                };
            }

            // EMPLOYEE DASHBOARD
            else {

                const filter = {
                    assignedTo: req.user._id
                };

                const [
                    totalTasks,
                    completedTasks,
                    pendingTasks
                ] = await Promise.all([

                    Task.countDocuments(filter),

                    Task.countDocuments({
                        ...filter,
                        status: 'completed'
                    }),

                    Task.countDocuments({
                        ...filter,
                        status: 'pending'
                    })

                ]);

                stats = {
                    totalTasks,
                    completedTasks,
                    pendingTasks
                };
            }

            return res.render('dashboard', {
                title: 'Dashboard',
                user: req.user,
                stats
            });

        } catch (error) {
            console.error('Dashboard Error:', error);
            return res.status(500).send('Unable to load dashboard');
        }
    }
}

module.exports = new dashboardController();