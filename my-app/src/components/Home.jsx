// Home.jsx
import React, { useState } from "react";

export default function Home() {
  // Default recipes (more added with real images)
  const defaultRecipes = [
    {
      title: "Pasta Primavera",
      ingredients: "Pasta, Vegetables, Olive oil, Garlic",
      calories: 450,
      instructions: "Boil pasta, sauté vegetables, mix together and serve hot.",
      image:
        "https://plus.unsplash.com/premium_photo-1705686155055-269efeedeb82?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      title: "Avocado Toast",
      ingredients: "Bread, Avocado, Salt, Lemon juice",
      calories: 220,
      instructions: "Toast bread, mash avocado with salt and lemon, spread and serve.",
      image:
        "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600&auto=format&fit=crop",
    },
    {
      title: "Cheese Pizza",
      ingredients: "Pizza dough, Cheese, Tomato sauce, Basil",
      calories: 600,
      instructions: "Spread sauce on dough, add cheese and bake until golden.",
      image:
        "https://media.istockphoto.com/id/1214915769/photo/maggie-noodles.jpg?s=612x612&w=is&k=20&c=fYF7KbBswIKGRI3AndOeuIsr7YxtOjS-YuKmCwRFtLE=",
    },
    {
      title: "Grilled Chicken",
      ingredients: "Chicken breast, Spices, Lemon, Olive oil",
      calories: 350,
      instructions: "Marinate chicken with spices, grill until cooked.",
      image:
        "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      title: "Chocolate Cake",
      ingredients: "Flour, Cocoa, Sugar, Eggs, Butter",
      calories: 500,
      instructions: "Mix ingredients, bake at 180°C for 30 minutes.",
      image:
        "https://media.istockphoto.com/id/1330516411/photo/finger-millet-chocolate-cake-a-healthy-homemade-chocolate-cake-made-with-finger-millet-flour.webp?a=1&b=1&s=612x612&w=0&k=20&c=edd29gwmsuGcqk64OD9QZEWx6_tffmab-NZMDVK0kZ0=",
    },
  ];

  const [recipes] = useState(defaultRecipes);

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🍲 Recipe App</h1>

      {/* All Recipes */}
      <h2 style={styles.subHeading}>✨ All Recipes</h2>
      <div style={styles.cardsContainer}>
        {recipes.map((recipe, index) => (
          <div key={index} style={styles.card}>
            <img src={recipe.image} alt={recipe.title} style={styles.image} />
            <h2 style={styles.title}>{recipe.title}</h2>
            <p style={styles.text}>
              <b>Ingredients:</b> {recipe.ingredients}
            </p>
            <p style={styles.text}>
              <b>Calories:</b> {recipe.calories}
            </p>
            <p style={styles.text}>
              <b>Instructions:</b> {recipe.instructions}
            </p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer style={styles.footer}>
        <p>© 2025 Recipe App Hackathon | Made with ❤️</p>
      </footer>
    </div>
  );
}

// CSS in JS styles
const styles = {
  container: {
    padding: "20px",
    background: "linear-gradient(to right, #fff8f0, #ffe6cc)",
    minHeight: "100vh",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  heading: {
    textAlign: "center",
    color: "#d35400",
    marginBottom: "10px",
  },
  subHeading: {
    color: "#8e44ad",
    margin: "20px 0 10px 10px",
  },
  cardsContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
    padding: "10px",
  },
  card: {
    background: "#fffaf0",
    borderRadius: "15px",
    padding: "15px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    border: "1px solid #f7d794",
    transition: "transform 0.2s ease-in-out",
  },
  image: {
    width: "100%",
    height: "180px",
    borderRadius: "12px",
    objectFit: "cover",
    marginBottom: "10px",
  },
  title: {
    color: "#e67e22",
    marginBottom: "10px",
  },
  text: {
    fontSize: "14px",
    color: "#333",
    marginBottom: "6px",
  },
  footer: {
    marginTop: "30px",
    textAlign: "center",
    padding: "15px",
    background: "#f8c291",
    borderRadius: "10px",
    fontSize: "14px",
    color: "#2c3e50",
  },
};
