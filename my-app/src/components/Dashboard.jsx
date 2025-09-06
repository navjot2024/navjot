import React, { useState } from "react";

export default function Dashboard() {
  const [recipes, setRecipes] = useState(
    JSON.parse(localStorage.getItem("recipes")) || []
  );

  const totalCalories = recipes.reduce(
    (sum, r) => sum + Number(r.calories || 0),
    0
  );

  return (
    <div style={styles.page}>
      {/* Summary card */}
      <div style={styles.summaryCard}>
        <h2 style={styles.title}>🍴 Recipe Dashboard</h2>
        <p style={styles.text}>
          Total Recipes: <span style={styles.highlight}>{recipes.length}</span>
        </p>
        <p style={styles.text}>
          Total Calories: <span style={styles.calories}>{totalCalories}</span>
        </p>
      </div>

      {/* Recipe cards */}
      <div style={styles.grid}>
        {recipes.map((r) => (
          <div key={r.id} style={styles.recipeCard}>
            {r.image && (
              <img src={r.image} alt={r.title} style={styles.image} />
            )}
            <h3 style={styles.recipeTitle}>{r.title}</h3>
            <p><b>Ingredients:</b> {r.ingredients}</p>
            <p><b>Calories:</b> {r.calories}</p>
            <p><b>Instructions:</b> {r.instructions}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "30px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    background: "linear-gradient(135deg, #fffbe6, #ffe6cc)",
    minHeight: "100vh",
  },
  summaryCard: {
    margin: "0 auto 40px",
    padding: "25px",
    borderRadius: "15px",
    background: "#fffaf0",
    boxShadow: "0px 6px 18px rgba(0,0,0,0.15)",
    width: "350px",
    textAlign: "center",
    border: "2px solid #f7d794",
  },
  title: { marginBottom: "20px", color: "#d35400" },
  text: { fontSize: "18px", margin: "12px 0", color: "#444" },
  highlight: { fontWeight: "bold", color: "#27ae60" },
  calories: { fontWeight: "bold", color: "#e74c3c" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "20px",
  },
  recipeCard: {
    padding: "20px",
    borderRadius: "12px",
    background: "#fff",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
    border: "1px solid #f0d9b5",
  },
  recipeTitle: { marginBottom: "10px", color: "#d35400" },
  image: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "10px",
    marginBottom: "10px",
  },
};
