const request = require('supertest');
const express = require('express');

// Import the server code
const app = express();
app.use(express.json());

// Mock the endpoint
app.post('/reverse', (req, res) => {
    const { string } = req.body;

    if (typeof string !== 'string') {
        return res.status(400).json({ error: 'Invalid input. "string" must be a string.' });
    }

    const reversedString = string.split('').reverse().join('');
    res.json({ reversedString });
});

describe('POST /reverse', () => {
    test('should reverse a valid string', async () => {
        const response = await request(app)
            .post('/reverse')
            .send({ string: 'hello' });

        expect(response.status).toBe(200);
        expect(response.body).toEqual({ reversedString: 'olleh' });
    });

    test('should handle an empty string', async () => {
        const response = await request(app)
            .post('/reverse')
            .send({ string: '' });

        expect(response.status).toBe(200);
        expect(response.body).toEqual({ reversedString: '' });
    });

    test('should return 400 for non-string input', async () => {
        const response = await request(app)
            .post('/reverse')
            .send({ string: 123 });

        expect(response.status).toBe(400);
        expect(response.body).toEqual({ error: 'Invalid input. "string" must be a string.' });
    });

    test('should return 400 if "string" is missing', async () => {
        const response = await request(app)
            .post('/reverse')
            .send({});

        expect(response.status).toBe(400);
        expect(response.body).toEqual({ error: 'Missing "string" in request body.' });
    });
});