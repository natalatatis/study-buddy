import React, { useState } from "react";
import LandingPage from "./screens/LandingPage";
import SubjectPage from "./screens/SubjectPage";
import styles from "./App.module.css"; // Using CSS Modules

function App() {
  const [selectedSubject, setSelectedSubject] = useState(null);

  return (
    <div className={styles.appContainer}>
      {!selectedSubject ? (
        <LandingPage onSelectSubject={setSelectedSubject} />
      ) : (
        <SubjectPage
          subject={selectedSubject}
          onBack={() => setSelectedSubject(null)}
        />
      )}
    </div>
  );
}

export default App;