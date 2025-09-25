function RecipeList({ recipes, filter, onSelectRecipe }) {
  const filtered = recipes.filter(
    (r) =>
      r.name.toLowerCase().includes(filter.toLowerCase()) ||
      r.ingredients.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <section className="recipe-list">
      <h2>Recipes</h2>
      {filtered.length === 0 ? (
        <p>No recipes found.</p>
      ) : (
        <div className="grid">
          {filtered.map((recipe, index) => (
            <div key={index} className="recipe-card" onClick={() => onSelectRecipe(recipe)}>
              <img src={recipe.image} alt={recipe.name} />
              <h3>{recipe.name}</h3>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default RecipeList;
