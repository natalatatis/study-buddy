import React, { useState, useEffect, useMemo } from "react";
import styles from "../styles/Pomodoro.module.css";
import globalStyles from "../App.module.css"; 

// --- CONFIGURATION ---
const FOCUS_TIME = 25 * 60; 
// Read the key securely from the environment variables
const UNSPLASH_ACCESS_KEY = process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY; 

console.log("Unsplash Key Loaded:", process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY ? "Yes" : "No");

const AMBIENT_SCENES = [
  // The 'query' field is what we will search for on Unsplash
  { name: "Rainy Forest 🌧️", query: "rainy forest minimalist", soundUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { name: "City Cafe ☕", query: "minimalist cafe interior study", soundUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { name: "Skyscraper View 🏙️", query: "skyscraper window view minimalist", soundUrl: null },
  { name: "Snowy Window ❄️", query: "snowy window cozy interior", soundUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
  { name: "Cozy Study 🕯️", query: "cozy minimalist desk natural light", soundUrl: null },
  { name: "Starry Night ✨", query: "starry night dark minimalist space", soundUrl: null }, 
];

function PomodoroTimer() {
  const [time, setTime] = useState(FOCUS_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const [isFocusMode, setIsFocusMode] = useState(false);
  
  // New state to hold the fetched image URL
  const [backgroundImageUrl, setBackgroundImageUrl] = useState('');
  
  const [activeBackground, setActiveBackground] = useState(AMBIENT_SCENES[0]);
  const [currentSound, setCurrentSound] = useState(null);

  // Function to fetch the image URL from Unsplash
  const fetchImage = async (sceneQuery) => {
    // Check if the key exists before making the request
    if (!UNSPLASH_ACCESS_KEY) {
      console.error("UNSPLASH_ACCESS_KEY is missing. Please set NEXT_PUBLIC_UNSPLASH_ACCESS_KEY in your .env file.");
      setBackgroundImageUrl('fallback'); // Use a solid color from CSS
      return;
    }
    
    try {
      // Use the 'random' endpoint with a specific search query for variety
      const response = await fetch(
        `https://api.unsplash.com/photos/random?query=${sceneQuery}&orientation=landscape&client_id=${UNSPLASH_ACCESS_KEY}`
      );
      const data = await response.json();
      
      // Use the 'full' URL for high quality full-screen background
      setBackgroundImageUrl(data.urls.full); 
    } catch (error) {
      console.error("Error fetching Unsplash image:", error);
      setBackgroundImageUrl('fallback');
    }
  };

  // --- Initial Load & Scene Change Effect ---
  useEffect(() => {
    // 1. Fetch new image whenever the activeBackground changes
    fetchImage(activeBackground.query);
    
    // 2. Handle audio cleanup and new playback
    if (currentSound) {
        currentSound.pause();
        currentSound.currentTime = 0;
        setCurrentSound(null);
    }
    
    const newAudio = activeBackground.soundUrl ? new Audio(activeBackground.soundUrl) : null;
    if (newAudio) {
      newAudio.loop = true;
      newAudio.volume = 0.5;
      newAudio.play().catch(e => console.error('Audio playback failed:', e));
      setCurrentSound(newAudio);
    }
    
    return () => {
        if (newAudio) {
          newAudio.pause();
          newAudio.currentTime = 0;
        }
    };
  }, [activeBackground.query]); // Dependency on the scene query

  const formatTime = (t) => {
    const min = String(Math.floor(t / 60)).padStart(2, "0");
    const sec = String(t % 60).padStart(2, "0");
    return `${min}:${sec}`;
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(FOCUS_TIME);
  };

  const handleToggleFocus = () => {
    setIsFocusMode(!isFocusMode);
    // If exiting focus mode, stop the ambient sound
    if (isFocusMode && currentSound) {
      currentSound.pause();
    }
  };

  const handleSetBackground = (scene) => {
    setActiveBackground(scene);
  };

  // Build dynamic style for the Focus Mode container
  const focusModeStyle = isFocusMode && backgroundImageUrl !== 'fallback'
    ? { backgroundImage: `url(${backgroundImageUrl})` }
    : {};

  const containerClass = isFocusMode 
    ? `${globalStyles.fullScreenOverlay} ${styles.focusModeContainer}`
    : styles.pomodoroCard;


  return (
    <div className={containerClass} style={focusModeStyle}>
      
      <div className={styles.timerContent}>
        <div className={styles.timerDisplay}>
          {formatTime(time)}
        </div>
        
        <div className={styles.controls}>
          <button 
            className={styles.mainBtn} 
            onClick={() => setIsRunning(!isRunning)}
          >
            {isRunning ? "Pause" : "Start"}
          </button>
          <button
            className={styles.resetBtn}
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
        
        <button
          className={isFocusMode ? styles.exitFocusBtn : styles.focusToggleBtn}
          onClick={handleToggleFocus}
        >
          {isFocusMode ? "Exit Focus" : "Focus Mode"}
        </button>
      </div>

      {/* Focus Mode Customization Panel (Only visible in Focus Mode) */}
      {isFocusMode && (
        <div className={styles.sceneSelector}>
          <h3>Change Focus Scene</h3>
          <div className={styles.sceneButtons}>
            {AMBIENT_SCENES.map(scene => (
              <button
                key={scene.query}
                className={`${styles.sceneBtn} ${activeBackground.query === scene.query ? styles.activeScene : ''}`}
                onClick={() => handleSetBackground(scene)}
              >
                {scene.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default PomodoroTimer;