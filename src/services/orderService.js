const orders = [
    { id: 101, userId: 1, product: 'Laptop', amount: 1200 },
    { id: 102, userId: 2, product: 'Phone', amount: 800 }
];

async function getAllOrders() {
    return orders;
}

async function createNewOrder(orderData) {
    const newOrder = {
        id: orders.length + 101,
        ...orderData,
        createdAt: new Date()
    };
    orders.push(newOrder);
    return newOrder;
}

module.exports = {
    getAllOrders,
    createNewOrder
};