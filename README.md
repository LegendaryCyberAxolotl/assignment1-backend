# Assignment 1: BMI Calculator with Routing in Node.js

**Name:** Gleb Minor
**Group:** SE-2514

## Objective

The objective is to get to know with Node.js routing handling HTTP requests. In this assignment I built a simple BMI calculator web service with Node.js that calculates the BMI based in user's input and returns the result via HTTP. In this ssignment I used Node.js and Express.

## Step 1. Project setup

I installed Node.js on py PC, initialized npm with `npm init -y` and installed Express with `npm install express`.

![Step 1](screenshots/step1.png)

## Step 2. Express server

In this step I set up a basic Express server and ran it on port 3000.

(Shown on the screenshow in the next step.)

## Step 3. Middleware

I added the built-in middleware `express.urlencoded({ extended: true })` so that data submitted from the HTML form is parsed and available in `req.body`. I also added `express.static('public')` to serve static files (the CSS stylesheet) from the `public` folder. Both are placed before the routes, because Express runs middleware in the order it is declared.

![Step 3](screenshots/step2-3.png)

## Step 4. BMI logic

Here I created a new file `bmi.js` for logic. It has two functions. The first one calculates the BMI and the second one returns the category based on the results.

![Step 4](screenshots/step4.png)

## Step 5. Routs and validation

In `server.js`, I made two routes. `GET /` opens the page with the form, and `POST /calculate-bmi` gets the weight and height, converts them to numbers and checks if they are valid. If something is wrong, it returns an error with status 400. Otherwise, it calculates BMI using `calculateBmi`, gets the category with `getCategory` and displays the result rounded to one decimal. The `renderPage` function loads `views/index.html` and puts the result into the page.

![Code](screenshots/step5.png)
![Page and results](screenshots/step5.1.png)
![Validation](screenshots/step5.2.png)

## Step 6. Styling and UI

Here I created styles for the page. The box that shows the category changes its and its text's color depending on the category. For exaple `Normal` category has green color and `Obese` category has red color. Errors will also make this box red.

![Underweight](screenshots/underweight.png)
![Normal](screenshots/step5.1.png)
![Overweight](screenshots/overweight.png)
![Obese](screenshots/obese.png)
![Error](screenshots/step5.2.png)

## How to run

1. `npm install express`
2. `node server.js`
3. Open `http://localhost:3000`

## AI usage

AI was used to create frontend part since the main focus is to study backend and it would be unreasonable to spend time making frontend. Eventhough, it works properly and looks good. It was also used to help structure my thoughts and make explanation of each step clear.
The backend part was written by hand. AI was used to study how to write it, needed functions and to guide me. In this work Claude by Anthropic was used.

## Summary

Doing this assignment I studied how to raise servers, make routs and connect backend with frontend. It was difficult to understand how everything works, especially because I am not really good at Javascript. However, I managed to do this assignment and everything works properly.