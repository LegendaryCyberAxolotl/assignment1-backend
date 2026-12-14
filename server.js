const express = require('express');
const fs = require('fs');
const path = require('path');

const { calculateBmi, getCategory } = require('./bmi');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

function renderPage(content = '') {
    const filePath = path.join(__dirname, 'views', 'index.html');
    const html = fs.readFileSync(filePath, 'utf8');

    return html.replace('<!--RESULT-->', content);
}

app.get('/', (req, res) => {
    res.send(renderPage());
});

app.post('/calculate-bmi', (req, res) => {
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
        return res.status(400).send(
            renderPage('<div class="result error">Please enter valid positive numbers for weight and height.</div>')
        );
    }

    const bmi = calculateBmi(weight, height);
    const category = getCategory(bmi);

    res.send(
        renderPage(`
            <div class="result ${category.cssClass}">
                <p>Your BMI: <strong>${bmi.toFixed(1)}</strong></p>
                <p>Category: <strong>${category.name}</strong></p>
            </div>`)
    );
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

