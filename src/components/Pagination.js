import React from "react";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages === 0) return null;

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div style={{ marginTop: "1rem" }}>
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          style={{
            marginRight: "0.5rem",
            backgroundColor: page === currentPage ? "#007bff" : "#eee",
            color: page === currentPage ? "white" : "black",
            border: "none",
            padding: "0.5rem 1rem",
            cursor: "pointer",
          }}
        >
          {page}
        </button>
      ))}
    </div>
  );
};

export default Pagination;