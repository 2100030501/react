import React from "react";

function Categories() {
  const categories = [
    { name: "Work", count: 2 },
    { name: "Personal", count: 2 },
    { name: "Idea", count: 2 },
    { name: "Other", count: 0 },
  ];

  return (
    <div className="page-container">
      <h2 className="page-title">Categories</h2>
      <p className="page-subtitle">Browse your notes by category.</p>

      <div className="categories-grid">
        {categories.map((cat, idx) => (
          <div key={idx} className="category-card">
            <span>📂 {cat.name}</span>
            <span className="count">{cat.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;
