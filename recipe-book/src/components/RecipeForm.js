import { useState } from "react";

function RecipeForm({ setRecipes, recipes }) {
  const [formData, setFormData] = useState({
    name: "",
    ingredients: "",
    steps: "",
    image: null,
  });

  const handleChange = (e) => {
    const { id, value, files } = e.target;
    if (id === "recipeImage") {
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [id]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.ingredients || !formData.steps || !formData.image) {
      alert("Please fill in all fields!");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const newRecipe = {
        name: formData.name,
        ingredients: formData.ingredients,
        steps: formData.steps,
        image: reader.result,
      };
      setRecipes([...recipes, newRecipe]);
      setFormData({ name: "", ingredients: "", steps: "", image: null });
    };
    reader.readAsDataURL(formData.image);
  };

  return (
    <section className="form-section">
      <h2>Add a New Recipe</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          id="name"
          placeholder="Recipe Name"
          value={formData.name}
          onChange={handleChange}
        />
        <textarea
          id="ingredients"
          placeholder="Ingredients (comma separated)"
          value={formData.ingredients}
          onChange={handleChange}
        />
        <textarea
          id="steps"
          placeholder="Preparation Steps"
          value={formData.steps}
          onChange={handleChange}
        />
        <input type="file" id="recipeImage" accept="image/*" onChange={handleChange} />
        <button type="submit">Add Recipe</button>
      </form>
    </section>
  );
}

export default RecipeForm;

