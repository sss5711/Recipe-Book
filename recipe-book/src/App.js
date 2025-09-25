import { useState, useEffect } from "react";
import RecipeForm from "./components/RecipeForm";
import RecipeList from "./components/RecipeList";
import RecipeDetail from "./components/RecipeDetail";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
  const [recipes, setRecipes] = useState(() => {
    return JSON.parse(localStorage.getItem("recipes")) || [];
  });
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    localStorage.setItem("recipes", JSON.stringify(recipes));
  }, [recipes]);

  return (
    <div className="app">
      <header>
        <h1>🍴 The Instant Pot</h1>
      </header>

      <main>
        <RecipeForm setRecipes={setRecipes} recipes={recipes} />

        <SearchBar filter={filter} setFilter={setFilter} />

        {selectedRecipe ? (
          <RecipeDetail recipe={selectedRecipe} onBack={() => setSelectedRecipe(null)} />
        ) : (
          <RecipeList
            recipes={recipes}
            filter={filter}
            onSelectRecipe={setSelectedRecipe}
          />
        )}
      </main>

      <footer>
        <p>© 2025 My Recipe Book | Built with React</p>
      </footer>
    </div>
  );
}

export default App;


