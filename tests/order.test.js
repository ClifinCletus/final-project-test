const request = require('supertest');
const app = require('../src/app');

describe('Order API', () => {
    let token;

    beforeAll(async () => {
        const res = await request(app)
            .post('/login')
            .send({ username: 'admin', password: 'password' });
        token = res.body.token;
    });

    it('should get all orders when authorized', async () => {
        const res = await request(app)
            .get('/orders')
            .set('Authorization', `Bearer ${token}`);
        expect(res.statusCode).toEqual(200);
        expect(Array.isArray(res.body)).toBeTruthy();
    });

    it('should create a new order', async () => {
        const res = await request(app)
            .post('/orders')
            .set('Authorization', `Bearer ${token}`)
            .send({
                userId: 1,
                product: 'Monitor',
                amount: 250
            });
        expect(res.statusCode).toEqual(201);
        expect(res.body).toHaveProperty('product', 'Monitor');
    });
});