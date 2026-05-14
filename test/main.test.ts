import app from '../src/app'
import request from 'supertest'

describe('Main', () => {
    test('login', async () => {
        const response = await request(app)
            .post('/api/auth/login')
            .send({
                email: 'user@mail.com',
                password: 'user'
            })
            .set('Accept', 'application/json')

        expect(response.status).toEqual(200)
        expect(typeof response.body.data.token).toBe('string')
        process.env.JWT_TOKEN = response.body.data.token
    })
})
