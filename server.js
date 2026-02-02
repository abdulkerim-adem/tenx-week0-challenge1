const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse JSON requests
app.use(express.json());

// Service Layer: Handles the business logic
class StringService {
    static reverseString(string) {
        if (typeof string !== 'string') {
            throw new TypeError('Input must be a string');
        }
        return string.split('').reverse().join('');
    }
}

// Controller Layer: Handles the HTTP request and response
class StringController {
    static reverse(req, res) {
        try {
            const { string } = req.body;

            // Input validation
            if (!string) {
                return res.status(400).json({ error: 'Missing "string" in request body.' });
            }

            const reversedString = StringService.reverseString(string);
            res.json({ reversedString });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}

// Route Layer: Defines the API endpoints
app.post('/reverse', StringController.reverse);

// Start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});