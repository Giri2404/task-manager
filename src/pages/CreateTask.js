import React from "react";
import { useNavigate } from "react-router-dom";
import useForm from "../hooks/useForm";
import TaskForm from "../components/TaskForm";

const validate = (values) => {
  const errors = {};
  if (!values.title) errors.title = "Title is required";
  if (!values.description) errors.description = "Description is required";
  if (!values.status) errors.status = "Status is required";
  return errors;
};

const CreateTask = ({ addTask }) => {
  const navigate = useNavigate();

  const { values, errors, handleChange, validateForm } = useForm(
    { title: "", description: "", status: "" },
    validate
  );

  const onSubmit = () => {
    if (!validateForm()) return;

    const newTask = {
      id: Date.now().toString(),
      ...values,
    };
    addTask(newTask);
    navigate("/");
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Create Task</h2>
      <TaskForm
        values={values}
        errors={errors}
        handleChange={handleChange}
        onSubmit={onSubmit}
        submitText="Create"
      />
    </div>
  );
};

export default CreateTask;