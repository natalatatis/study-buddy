import React from "react";
import styles from "../styles/SubjectComponents.module.css"; // Grouping subject-related styles

function SubjectCard({ name, onClick, onDelete }) {
  return (
    <div className={styles.subjectCard} onClick={onClick}>
      <span className={styles.subjectName}>{name}</span>
      <button
        className={styles.deleteBtn}
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
        aria-label={`Delete ${name}`}
      >
        ✕
      </button>
    </div>
  );
}

export default SubjectCard;