import React, { useState } from "react";

export default function RecipeFinder() {
  const [ingredients, setIngredients] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  const GEMINI_API_KEY = "YOUR_GEMINI_API_KEY"; // ⚠️ Not secure in frontend

  const handleSearch = async () => {
    setLoading(true);
    setRecipes([]);

    try {
      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" +
          GEMINI_API_KEY,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [
                  {
                    text: `Suggest 5 recipes using these ingredients: ${ingredients}.
                           Give response in JSON with this format:
                           [
                             {"title": "Recipe Name", "ingredients": ["..."], "instructions": "..."}
                           ]`,
                  },
                ],
              },
            ],
          }),
        }
      );

      const data = await response.json();

      // Parse Gemini's text output as JSON
      const text = data.candidates[0].content.parts[0].text;
      const parsed = JSON.parse(text);

      setRecipes(parsed);
    } catch (err) {
      console.error("Error:", err);
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">🍲 Recipe Finder</h1>

      <input
        type="text"
        placeholder="Enter ingredients (e.g. tomato, garlic)"
        value={ingredients}
        onChange={(e) => setIngredients(e.target.value)}
        className="border rounded p-2 w-full mb-3"
      />

      <button
        onClick={handleSearch}
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        {loading ? "Searching..." : "Find Recipes"}
      </button>

      <div className="mt-6 space-y-4">
        {recipes.map((r, i) => (
          <div key={i} className="border rounded p-3 shadow">
            <h2 className="font-semibold text-lg">{r.title}</h2>
            <p>
              <strong>Ingredients:</strong> {r.ingredients.join(", ")}
            </p>
            <p>
              <strong>Instructions:</strong> {r.instructions}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
