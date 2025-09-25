function RecipeDetail({ recipe }) {
  if (!recipe) return <p>Select a recipe to view details</p>;

  // Convert ingredients & steps to arrays if they are strings
  const ingredients = Array.isArray(recipe.ingredients)
    ? recipe.ingredients
    : recipe.ingredients.split(/\r?\n|,/).map(i => i.trim()).filter(Boolean);

  const steps = Array.isArray(recipe.steps)
    ? recipe.steps
    : recipe.steps.split(/\r?\n|[.]/).map(s => s.trim()).filter(Boolean);

  return (
    <div className="recipe-detail">
      <div className="recipe-header">
        <img src={recipe.image} alt={recipe.name} className="recipe-image" />
        <div className="recipe-info">
          <h2>{recipe.name}</h2>
          <p><strong>Serves:</strong> {recipe.serves}</p>
          <p><strong>Prep Time:</strong> {recipe.prepTime}</p>
          <p><strong>Cook Time:</strong> {recipe.cookTime}</p>
        </div>
      </div>

      <div className="recipe-body">
        <h3>Ingredients</h3>
        <ul>
          {ingredients.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <h3>Preparation Steps</h3>
        <ul>
          {steps.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default RecipeDetail;
