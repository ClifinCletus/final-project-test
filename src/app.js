const express = require("express");
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const connectDB = require('./database/db');
const errorHandler = require('./middleware/errorHandler');
const logger = require('./utils/logger');
const { validateLogin, validateRegister } = require('./utils/validator');
const { protect } = require('./middleware/authMiddleware');

const authController = require("./controllers/authController");
const userController = require("./controllers/userController");
const orderController = require("./controllers/orderController");

require('dotenv').config();

const app = express();

// Connect to Database
// connectDB(); // Commented out for now as it's a test environment

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Routes
app.post("/register", validateRegister, authController.register);
app.post("/login", validateLogin, authController.login);

// Protected Routes
app.get("/users", protect, userController.getUsers);
app.get("/users/:id", protect, userController.getUserById);
app.get("/orders", protect, orderController.getOrders);
app.post("/orders", protect, orderController.createOrder);

// Error Handling
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

if (process.env.NODE_ENV !== 'test') {
    app.listen(PORT, () => {
        logger.info(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
    });
}

module.exports = app; // Export for testing