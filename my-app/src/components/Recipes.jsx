import React, { useState, useEffect } from "react";

export default function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    ingredients: "",
    calories: "",
    instructions: "",
    image: "",
    category: "",
  });
  const [editIndex, setEditIndex] = useState(null);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("title");

  // Load recipes from localStorage on mount
  useEffect(() => {
    const savedRecipes = JSON.parse(localStorage.getItem("recipes")) || [];
    setRecipes(savedRecipes);
  }, []);

  // Save recipes to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("recipes", JSON.stringify(recipes));
  }, [recipes]);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add or update recipe
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editIndex !== null) {
      // Update existing recipe
      const updatedRecipes = [...recipes];
      updatedRecipes[editIndex] = formData;
      setRecipes(updatedRecipes);
      setEditIndex(null);
    } else {
      // Add new recipe
      setRecipes([...recipes, formData]);
    }
    setFormData({ title: "", ingredients: "", calories: "", instructions: "", image: "", category: "" });
  };

  // Delete recipe
  const handleDelete = (index) => {
    const updatedRecipes = recipes.filter((_, i) => i !== index);
    setRecipes(updatedRecipes);
  };

  // Edit recipe
  const handleEdit = (index) => {
    setFormData(recipes[index]);
    setEditIndex(index);
  };

  // Filter + Sort recipes
  const filteredRecipes = recipes
    .filter((r) => r.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "calories") {
        return Number(a.calories) - Number(b.calories);
      }
      return a.title.localeCompare(b.title);
    });

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">🍲 Manage Your Recipes</h2>

      {/* Search + Sort */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search recipes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border p-2 rounded"
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="title">Sort by Title</option>
          <option value="calories">Sort by Calories</option>
        </select>
      </div>

      {/* Recipe Form */}
      <form onSubmit={handleSubmit} className="space-y-4 bg-gray-100 p-4 rounded-lg shadow">
        <input
          type="text"
          name="title"
          placeholder="Recipe Title"
          value={formData.title}
          onChange={handleChange}
          required
          className="w-full border p-2 rounded"
        />
        <textarea
          name="ingredients"
          placeholder="Ingredients (comma separated)"
          value={formData.ingredients}
          onChange={handleChange}
          required
          className="w-full border p-2 rounded"
        />
        <input
          type="number"
          name="calories"
          placeholder="Calories"
          value={formData.calories}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <textarea
          name="instructions"
          placeholder="Instructions"
          value={formData.instructions}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          name="image"
          placeholder="Image URL (optional)"
          value={formData.image}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          name="category"
          placeholder="Category (e.g., Breakfast, Dessert)"
          value={formData.category}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          {editIndex !== null ? "Update Recipe" : "Add Recipe"}
        </button>
      </form>

      {/* Recipe List */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRecipes.map((recipe, index) => (
          <div key={index} className="border rounded-lg p-4 shadow bg-white hover:shadow-lg transition">
            {recipe.image && (
              <img
                src={recipe.image}
                alt={recipe.title}
                className="w-full h-40 object-cover rounded"
              />
            )}
            <h3 className="text-xl font-semibold mt-2">{recipe.title}</h3>
            {recipe.category && <p className="text-sm text-gray-600">🍴 {recipe.category}</p>}
            <p><strong>Ingredients:</strong> {recipe.ingredients}</p>
            <p><strong>Calories:</strong> {recipe.calories}</p>
            <p><strong>Instructions:</strong> {recipe.instructions}</p>
            <div className="mt-2 flex gap-2">
              <button
                onClick={() => handleEdit(index)}
                className="bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-500"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(index)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
