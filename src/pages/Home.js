import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import TaskTable from "../components/TaskTable";
import Pagination from "../components/Pagination";
import SearchBar from "../components/SearchBar";

const ITEMS_PER_PAGE = 5;

const Home = ({ tasks, deleteTask }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: "title", direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);

  // Filter tasks by search term
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) =>
      task.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [tasks, searchTerm]);

  const sortedTasks = useMemo(() => {
    const sorted = [...filteredTasks];
    sorted.sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === "asc" ? -1 : 1;
      if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
    return sorted;
  }, [filteredTasks, sortConfig]);

  const totalPages = Math.ceil(sortedTasks.length / ITEMS_PER_PAGE);
  const paginatedTasks = sortedTasks.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Task List</h2>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <TaskTable
        tasks={paginatedTasks}
        onDelete={deleteTask}
        onSort={handleSort}
        sortConfig={sortConfig}
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
      {tasks.length === 0 && <p>No tasks available. Create one!</p>}
    </div>
  );
};

export default Home;