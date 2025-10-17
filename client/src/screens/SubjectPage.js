import React from "react";
import TodoList from "../components/TodoList";
import PomodoroTimer from "../components/PomodoroTimer";
import styles from "../styles/SubjectPage.module.css"; // New dedicated styles file

function SubjectPage({ subject, onBack }) {
  return (
    <div className={styles.subjectPage}>
      <header className={styles.header}>
        <button className={styles.backBtn} onClick={onBack}>
          ← Back
        </button>
        <h1 className={styles.subjectTitle}>{subject}</h1>
      </header>

      <div className={styles.contentGrid}>
        {/* Left Column: To-Do List */}
        <div className={styles.sectionCard}>
          <h2 className={styles.sectionTitle}>📝 Topics</h2>
          <TodoList />
        </div>

        {/* Right Column: Pomodoro Timer */}
        <div className={styles.sectionCard}>
          <h2 className={styles.sectionTitle}>⏱️ Pomodoro</h2>
          <PomodoroTimer />
        </div>
      </div>
    </div>
  );
}

export default SubjectPage;