import React from "react";
import SubjectCard from "./SubjectCard";
import AddSubjectCard from "./AddSubjectCard";
import styles from "../styles/SubjectComponents.module.css"; // Grouping subject-related styles

function SubjectList({ subjects, onSelect, onDelete, onAdd }) {
  return (
    <div className={styles.subjectList}>
      {subjects.map((name) => (
        <SubjectCard
          key={name}
          name={name}
          onClick={() => onSelect(name)}
          onDelete={() => onDelete(name)}
        />
      ))}
      <AddSubjectCard onAdd={onAdd} />
    </div>
  );
}

export default SubjectList;