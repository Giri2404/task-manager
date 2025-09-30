import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useForm from "../hooks/useForm";
import TaskForm from "../components/TaskForm";

const validate = (values) => {
  const errors = {};
  if (!values.title) errors.title = "Title is required";
  if (!values.description) errors.description = "Description is required";
  if (!values.status) errors.status = "Status is required";
  return errors;
};

const EditTask = ({ tasks, updateTask }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const taskToEdit = tasks.find((t) => t.id === id);

  const { values, errors, handleChange, validateForm, setValues } = useForm(
    { title: "", description: "", status: "" },
    validate
  );

  useEffect(() => {
    if (taskToEdit) {
      setValues({
        title: taskToEdit.title,
        description: taskToEdit.description,
        status: taskToEdit.status,
      });
    }
  }, [taskToEdit, setValues]);

  if (!taskToEdit) {
    return <p>Task not found</p>;
  }

  const onSubmit = () => {
    if (!validateForm()) return;

    updateTask({ id, ...values });
    navigate("/");
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Edit Task</h2>
      <TaskForm
        values={values}
        errors={errors}
        handleChange={handleChange}
        onSubmit={onSubmit}
        submitText="Update"
      />
    </div>
  );
};

export default EditTask;