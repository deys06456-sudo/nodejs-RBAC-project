
require('dotenv').config();

const express = require('express');
const path = require('path');

const DBConnection = require('./app/config/dbcon');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');

// LOGGER
const logger = require('./app/utils/logger');

// DATABASE CONNECTION
DBConnection();

const app = express();

// COOKIE PARSER
app.use(cookieParser());

// CORS
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// SECURITY
app.use(helmet());

// HTTP REQUEST LOGGER
app.use(morgan('dev'));

// EJS CONFIGURATION
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'app', 'views'));
app.set('view cache', false);

// BODY PARSER
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// STATIC FOLDERS
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


// ================= API ROUTERS =================

// ROLE ROUTER
const roleRouter = require('./app/router/api/role.router');
app.use('/api/roles', roleRouter);

// API AUTH ROUTER
const apiAuthRouter = require('./app/router/api/auth.router');
app.use('/api/auth', apiAuthRouter);

// USER ROUTER
const userRouter = require('./app/router/api/user.router');
app.use('/api/users', userRouter);

// API TASK ROUTER
const apiTaskRouter = require('./app/router/api/task.router');
app.use('/api/tasks', apiTaskRouter);


// ================= WEB ROUTERS =================

// WEB AUTH ROUTER
const webAuthRouter = require('./app/router/web/auth.webrouter');
app.use('/', webAuthRouter);

// WEB TASK ROUTER
const webTaskRouter = require('./app/router/web/task.webrouter');
app.use('/tasks', webTaskRouter);

// DASHBOARD ROUTER
const dashboardRouter = require('./app/router/web/dashboard.router');
app.use('/dashboard', dashboardRouter);

// ROOT ROUTE
app.get('/', (req, res) => {
    res.redirect('/register');
});


// 404 ROUTE
app.use((req, res) => {
    res.status(404).send('Page Not Found');
});


// SERVER
const PORT = process.env.PORT || 3006;

app.listen(PORT, () => {
    logger.info(`Server is running on http://localhost:${PORT}`);
});
