const orderService = require('../services/orderService');

const getOrders = async (req, res, next) => {
    try {
        const orders = await orderService.getAllOrders();
        res.status(200).json(orders);
    } catch (error) {
        next(error);
    }
};

const createOrder = async (req, res, next) => {
    try {
        const order = await orderService.createNewOrder(req.body);
        res.status(201).json(order);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getOrders,
    createOrder
};
