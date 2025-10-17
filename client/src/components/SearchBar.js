import React from "react";
import styles from "../styles/SubjectComponents.module.css"; // Grouping subject-related styles

function SearchBar({ onSearch }) {
  return (
    <div className={styles.searchBar}>
      <input
        type="text"
        placeholder="Search topics..."
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;