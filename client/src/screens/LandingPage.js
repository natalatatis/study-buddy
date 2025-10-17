import React, { useState } from "react";
import SearchBar from "../components/SearchBar";
import SubjectList from "../components/SubjectList";
import styles from "../styles/LandingPage.module.css"; // New dedicated styles file

function LandingPage({ onSelectSubject }) {
  const [subjects, setSubjects] = useState(["React.js", "State Management", "Minimalism in UI"]); // Changed examples
  const [searchTerm, setSearchTerm] = useState("");

  const addSubject = (newSubject) => {
    // Simplified logic: only take input from the explicit AddSubjectCard/Form
    if (!newSubject || typeof newSubject !== "string") return;
    newSubject = newSubject.trim();
    if (!newSubject || subjects.includes(newSubject)) return;

    setSubjects([...subjects, newSubject]);
  };

  const deleteSubject = (name) => {
    setSubjects(subjects.filter((s) => s !== name));
  };

  const filtered = subjects.filter((s) =>
    s.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={styles.landingPage}>
      <h1 className={styles.mainTitle}>Ready to Focus?</h1>
      
      <div className={styles.searchBarContainer}>
        <SearchBar onSearch={setSearchTerm} />
      </div>

      <SubjectList
        subjects={filtered}
        onSelect={onSelectSubject}
        onDelete={deleteSubject}
        onAdd={addSubject}
      />
    </div>
  );
}

export default LandingPage;