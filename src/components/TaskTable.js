import React from "react";
import { Link } from "react-router-dom";

const TaskTable = ({ tasks, onDelete, onSort, sortConfig }) => {
  const getSortIndicator = (key) => {
    if (sortConfig.key !== key) return "";
    return sortConfig.direction === "asc" ? " 🔼" : " 🔽";
  };

  return (
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
        marginBottom: "1rem",
      }}
    >
      <thead>
        <tr>
          <th
            style={{ border: "1px solid #ddd", padding: "8px", cursor: "pointer" }}
            onClick={() => onSort("title")}
          >
            Title{getSortIndicator("title")}
          </th>
          <th
            style={{ border: "1px solid #ddd", padding: "8px", cursor: "pointer" }}
            onClick={() => onSort("status")}
          >
            Status{getSortIndicator("status")}
          </th>
          <th style={{ border: "1px solid #ddd", padding: "8px" }}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {tasks.length === 0 && (
          <tr>
            <td colSpan="3" style={{ textAlign: "center", padding: "8px" }}>
              No tasks found.
            </td>
          </tr>
        )}
        {tasks.map((task) => (
          <tr key={task.id}>
            <td style={{ border: "1px solid #ddd", padding: "8px" }}>
              {task.title}
            </td>
            <td style={{ border: "1px solid #ddd", padding: "8px" }}>
              {task.status}
            </td>
            <td style={{ border: "1px solid #ddd", padding: "8px" }}>
              <Link to={`/edit/${task.id}`} style={{ marginRight: "1rem" }}>
                Edit
              </Link>
              <button onClick={() => onDelete(task.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TaskTable;