const receiptlist = document.getElementById("Receipt-list");
const ul = receiptlist.querySelector("ul");
const receiptname = document.getElementById("Receipt-name");
const ingredientsTextarea = document.getElementById("ingredients");
const instructionsTextarea = document.getElementById("instruction");
const recipeImageInput = document.getElementById("receiptImage");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

const recipes = [
  {
    name: "Chocolate Cake",
    ingredients: "Chocolate, Flour, Sugar",
    instructions: "Mix ingredients",
  },
  {
    name: "Spaghetti Bolognese",
    ingredients: "Pasta, Meat, Tomato Sauce",
    instructions: "Cook pasta, add sauce",
  },
];

function showreciptdetails(receipt) {
  alert(JSON.stringify(receipt));
}

function displayRecipes(recipes) {
  ul.innerHTML = "";
  recipes.forEach((recipe) => {
    const li = document.createElement("li");
    li.textContent = recipe.name;
    li.onclick = () => showreciptdetails(recipe);
    ul.appendChild(li);
  });
}

function addRecipe() {
  const name = receiptname.value;
  const ingredients = ingredientsTextarea.value;
  const instructions = instructionsTextarea.value;

  const file = recipeImageInput.files[0];

  if (file) {
    const reader = new FileReader();

    reader.onload = function (e) {
      const imageURL = e.target.result;
      const newRecipe = {
        name: name,
        ingredients: ingredients,
        instructions: instructions,
        imageURL: imageURL,
      };

      recipes.push(newRecipe);
      displayRecipes(recipes);
    };

    reader.readAsDataURL(file);
  } else {
    console.warn("No image selected");
  }
}
document.getElementById("addbtn").addEventListener("click", addRecipe);

displayRecipes(recipes);
