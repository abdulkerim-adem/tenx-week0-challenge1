# Prompt Experiments

## 1. Basic Prompt ( No rules)
**Prompt**
"Write a simple javaScript code to reverse a string"
**Result**
``` js
function reverseString(str) {
    return str.split('').reverse().join('');
}

// Example usage
console.log(reverseString("hello")); // Output: "olleh" 
```
Model generated correct code but lack edge-case tests
**Observation**
Without rules, responses are simple but incomplete

## 2. Prompt with rules
**Prompt**
"Using the rules file, write production-ready javascript code to reverse a string and include tests."
**Result**
### Code 

``` js

/**
 * Reverses a given string.
 * @param {string} str - The string to reverse.
 * @returns {string} - The reversed string.
 * @throws {TypeError} - If the input is not a string.
 */
function reverseString(str) {
    if (typeof str !== 'string') {
        throw new TypeError('Input must be a string');
    }
    return str.split('').reverse().join('');
}

module.exports = reverseString;

```

### Unit Tests

``` js
const reverseString = require('./reverseString');

describe('reverseString', () => {
    test('should reverse a regular string', () => {
        expect(reverseString('hello')).toBe('olleh');
    });

    test('should handle an empty string', () => {
        expect(reverseString('')).toBe('');
    });

    test('should handle a single character string', () => {
        expect(reverseString('a')).toBe('a');
    });

    test('should reverse a string with spaces', () => {
        expect(reverseString('hello world')).toBe('dlrow olleh');
    });

    test('should reverse a string with special characters', () => {
        expect(reverseString('123!@#')).toBe('#@!321');
    });

    test('should throw an error for non-string input', () => {
        expect(() => reverseString(123)).toThrow(TypeError);
        expect(() => reverseString(null)).toThrow(TypeError);
        expect(() => reverseString(undefined)).toThrow(TypeError);
        expect(() => reverseString({})).toThrow(TypeError);
    });
});
```
**Observation**
Rules improved quality and depth


**Prompt**
"Using the rules provided, Generate REST API endpoint with validation."
**Result**
### Code


```js
//server.js

const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse JSON requests
app.use(express.json());

/**
 * POST /reverse
 * Endpoint to reverse a string.
 * Request body: { "string": "value" }
 * Response: { "reversedString": "value" }
 */
app.post('/reverse', (req, res) => {
    const { string } = req.body;

    // Input validation
    if (typeof string !== 'string') {
        return res.status(400).json({ error: 'Invalid input. "string" must be a string.' });
    }

    // Reverse the string
    const reversedString = string.split('').reverse().join('');

    // Send the response
    res.json({ reversedString });
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

```
**Observation**
With the help of the rules Model generated production-ready simple endpoint with input validation and proper comments.

**Prompt**
"Add Unit Test"
**Result**
``` js
//server.test.js

const request = require('supertest');
const express = require('express');

// Import the server code
const app = express();
app.use(express.json());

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
        expect(response.body).toEqual({ error: 'Invalid input. "string" must be a string.' });
    });
});

```
**Observation**
Tested the code snippet correctly, Tested edge cases

**Prompt**
"Refactor this code for SOLID"
**Result**
### Code

``` js
// server.js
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

```

## 3. Effect of prompt clarity
**Vague prompt**
" Create API "
**Result**
- Model asked follow-ups
- Required multiple turns
- Generated generic code
**Specific Prompt**
"Create an Express POST /reverse endpoint with validation, error handling, and unit tests"
**Result**
- One-shot complete solution
- Cleaner structure
- Fewer iterations

### Observation
Providing context and constraints reduced back-and-forth and improved first-response quality.
This likely improves MCP efficiency metrics (turn count and clarity score).


## Summary Comparison

| Aspect | Without Rules | With Rules |
|-------|--------------|------------|
| Code Quality | Basic implementation | Production-ready |
| Validation | None | Type checks + errors |
| Tests | None | Full unit tests |
| Architecture | Single function | Layered design |
| Edge cases | Missing | Covered |
| Clarity | Minimal | Structured + documented |

**Conclusion:** Rules significantly improved reliability, structure, and maintainability.

## Key Insights

1. Rules act as persistent system prompts that shape agent behavior.
2. Constraints improve determinism and reduce hallucination.
3. Structured prompts reduce iteration time.
4. Explicit architectural guidance leads to better code design.
5. Treating the agent like a junior engineer (clear requirements + standards) yields the best results.

### Final Takeaway
AI agents perform best when:
- requirements are explicit
- constraints are defined
- engineering standards are enforced

Rules transform the agent from a code generator into a collaborative engineering assistant.

## Future Improvements
- Add linting rules
- Enforce test-first workflow
- Require design explanation before code
- Integrate architecture templates
