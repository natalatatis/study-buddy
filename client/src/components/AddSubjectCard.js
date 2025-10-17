import React, { useState } from "react";
import styles from "../styles/SubjectComponents.module.css"; // Grouping subject-related styles

function AddSubjectCard({ onAdd }) {
  const [isAdding, setIsAdding] = useState(false);
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;
    onAdd(input.trim());
    setInput("");
    setIsAdding(false);
  };

  return (
    <div className={styles.subjectCard}> {/* Re-using the card style */}
      {isAdding ? (
        <form onSubmit={handleSubmit} className={styles.addForm}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="New subject..."
            autoFocus
          />
          <button type="submit" className={styles.submitBtn}>
            +
          </button>
        </form>
      ) : (
        <div className={styles.addPlaceholder} onClick={() => setIsAdding(true)}>
          <span className={styles.plusIcon}>+</span>
          <p>Add Subject</p>
        </div>
      )}
    </div>
  );
}

export default AddSubjectCard;