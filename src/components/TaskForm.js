
import React from "react";

const TaskForm = ({ values, errors, handleChange, onSubmit, submitText }) => {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      style={{ maxWidth: "400px", margin: "auto" }}
    >
      <div style={{ marginBottom: "1rem" }}>
        <label>
          Title:
          <input
            type="text"
            name="title"
            value={values.title}
            onChange={handleChange}
            style={{ width: "100%" }}
          />
        </label>
        {errors.title && (
          <div style={{ color: "red", fontSize: "0.8rem" }}>{errors.title}</div>
        )}
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <label>
          Description:
          <textarea
            name="description"
            value={values.description}
            onChange={handleChange}
            style={{ width: "100%" }}
          />
        </label>
        {errors.description && (
          <div style={{ color: "red", fontSize: "0.8rem" }}>
            {errors.description}
          </div>
        )}
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <label>
          Status:
          <select
            name="status"
            value={values.status}
            onChange={handleChange}
            style={{ width: "100%" }}
          >
            <option value="">Select status</option>
            <option value="pending">Pending</option>
            <option value="inprogress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </label>
        {errors.status && (
          <div style={{ color: "red", fontSize: "0.8rem" }}>{errors.status}</div>
        )}
      </div>

      <button type="submit">{submitText}</button>
    </form>
  );
};

export default TaskForm;