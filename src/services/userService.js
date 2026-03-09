// Mocking a database of users
const users = [
    { id: 1, username: 'admin', email: 'admin@example.com' },
    { id: 2, username: 'user1', email: 'user1@example.com' }
];

async function getAllUsers() {
    return users;
}

async function getUserById(id) {
    return users.find(u => u.id === parseInt(id));
}

module.exports = {
    getAllUsers,
    getUserById
};