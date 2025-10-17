import React, { useState } from "react";
import styles from "../styles/Todo.module.css"; // New dedicated styles file

function TodoList() {
  const [tasks, setTasks] = useState([
    { text: "Read Chapter 1 on Hooks", done: false },
    { text: "Outline project goals", done: true },
  ]);
  const [input, setInput] = useState("");

  const addTask = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setTasks([...tasks, { text: input.trim(), done: false }]);
    setInput("");
  };

  const toggleTask = (index) => {
    setTasks(tasks.map((task, i) => 
      i === index ? { ...task, done: !task.done } : task
    ));
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className={styles.todoContainer}>

      {/* Task Input Form */}
      <form className={styles.todoForm} onSubmit={addTask}>
        <input
          type="text"
          placeholder="Add a topic or task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className={styles.addBtn}>
          +
        </button>
      </form>

      {/* Task List */}
      <div className={styles.taskList}>
        {tasks.map((task, index) => (
          <div key={index} className={task.done ? styles.taskDone : styles.taskItem}>
            <label className={styles.taskLabel}>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(index)}
                className={styles.checkbox}
              />
              <span className={styles.taskText}>{task.text}</span>
            </label>
            <button className={styles.deleteBtn} onClick={() => deleteTask(index)}>
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TodoList;