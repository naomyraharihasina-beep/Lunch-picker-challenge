const menu = {
    quick: ["Samosa", "Banana", "Mofo gasy", "Yogurt", "Bread & Butter"],
    heavy: ["Vary sy laoka", "Pasta", "Chicken Burger", "Fried Rice", "Ravitoto"]
};

function setupMeal(mealId) {
    const section = document.querySelector(mealId);
    const selectBox = section.querySelector("select");
    const pickBtn = section.querySelector(".pickBtn");
    const resetBtn = section.querySelector(".resetBtn");

    // Create the result element dynamically in JS instead of HTML
    const resultText = document.createElement("p");
    section.appendChild(resultText);

    function pickFood() {
        const chosenType = selectBox.value;
        const foodList = menu[chosenType];

        const randomIndex = Math.floor(Math.random() * foodList.length);
        const randomFood = foodList[randomIndex];

        resultText.textContent = `Today you should eat: ${randomFood}`;
    }

    function resetFood() {
        resultText.textContent = ""; // Clears the text completely
    }

    pickBtn.addEventListener("click", pickFood);
    resetBtn.addEventListener("click", resetFood);
}

setupMeal("#breakfast");
setupMeal("#lunch");
setupMeal("#dinner");
