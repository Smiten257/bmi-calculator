# BMI Calculator (Node.js + Express)

Assignment 1: BMI calculator web service with routing.

## Run

```bash
npm install
npm start
```

Open http://localhost:3000

Other commands: `npm run dev` (auto-restart), `npm test` (unit tests).

## Routes

| Method | Path             | Description                                       |
|--------|------------------|---------------------------------------------------|
| GET    | `/`              | HTML form (weight in kg, height in cm)            |
| POST   | `/calculate-bmi` | Validates input, calculates BMI, shows the result |

`POST /calculate-bmi` also answers with JSON when the request body is JSON
(for example from Postman):

```json
{ "weight": 70, "height": 175 }
```

## Formula and categories

`BMI = weight (kg) / height (m)^2`

| BMI           | Category     | Colour |
|---------------|--------------|--------|
| below 18.5    | Underweight  | blue   |
| 18.5 to < 25  | Normal       | green  |
| 25 to < 30    | Overweight   | yellow |
| 30 and above  | Obese        | red    |

## Structure

```
server.js                  app setup, middleware, error handling
routes/bmi.js              URL -> controller mapping
controllers/bmiController  reads the request, sends the response
services/bmiService.js     validation, BMI formula, categories (no Express)
views/index.ejs            HTML template (form + result)
public/css/style.css       styling and category colours
public/js/validate.js      client-side validation
test/bmiService.test.js    unit tests (node:test)
```
