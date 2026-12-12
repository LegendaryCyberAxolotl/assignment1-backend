function calculateBmi(weight, height) {
    return weight / (height * height);
}

function getCategory(bmi) {
    if (bmi < 18.5) { return {name: "Underweight", cssClass: "underweight"}; }
    if (bmi < 25) { return {name: "Normal weight", cssClass: "normal"}; }
    if (bmi < 30) { return {name: "Overweight", cssClass: "overweight"}; }
    return {name: "Obese", cssClass: "obese"};
}

module.exports = { calculateBmi, getCategory };