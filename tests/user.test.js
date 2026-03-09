const request = require('supertest');
const app = require('../src/app');

describe('User API', () => {
    let token;

    beforeAll(async () => {
        const res = await request(app)
            .post('/login')
            .send({ username: 'admin', password: 'password' });
        token = res.body.token;
    });

    it('should get all users when authorized', async () => {
        const res = await request(app)
            .get('/users')
            .set('Authorization', `Bearer ${token}`);
        expect(res.statusCode).toEqual(200);
        expect(Array.isArray(res.body)).toBeTruthy();
    });

    it('should fail to get users without token', async () => {
        const res = await request(app).get('/users');
        expect(res.statusCode).toEqual(401);
    });
});