import React from "react";

export default function PublicFeed() {
  const feed = JSON.parse(localStorage.getItem("publicRecipes")) || [];

  return (
    <div className="feed-container">
      <h2>🍴 Public Recipe Feed</h2>
      {feed.length === 0 ? (
        <p>No public recipes yet. Be the first to share! 🎉</p>
      ) : (
        <ul className="feed-list">
          {feed.map((r, i) => (
            <li key={i} className="feed-card">
              <h3>{r.title}</h3>
              <p><strong>Ingredients:</strong> {r.ingredients}</p>
              {r.calories && <p>🔥 {r.calories} calories</p>}
              <p className="author">👤 Shared by {r.author || "Anonymous"}</p>
            </li>
          ))}
        </ul>
      )}

      <style>{`
        .feed-container {
          padding: 20px;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        h2 {
          text-align: center;
          margin-bottom: 20px;
          color: #333;
        }

        .feed-list {
          list-style: none;
          padding: 0;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 15px;
        }

        .feed-card {
          background: #fff8e7;
          padding: 15px;
          border-radius: 10px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          transition: transform 0.2s;
        }

        .feed-card:hover {
          transform: translateY(-4px);
        }

        .feed-card h3 {
          margin: 0 0 10px 0;
          color: #e67e22;
        }

        .feed-card p {
          margin: 5px 0;
          font-size: 0.9rem;
        }

        .author {
          font-style: italic;
          color: #666;
        }
      `}</style>
    </div>
  );
}

