import React, { useState } from "react";

// Romantic messages for Yes and No interactions
const yesMessage =
  "You just made my day ❤️ Thank you for being my Valentine! You are the sparkle in my heart ✨";
const noMessages = [
  "Are you sure? 🥺",
  "Give love a chance 💕",
  "My heart says YES for you ❤️",
  "This button is shy 🙈",
  "Love is in the air! 🌹",
  "You can't escape my love 😘",
  "Cupid believes in you 💘",
  "Don't break my heart 💔",
  "I baked cookies for you 🍪",
  "Let's make memories together 📸",
];

const romanticImages = [
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80", // Initial
  "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80", // After Yes
];

function getRandomPosition() {
  // Returns random position within viewport for No button
  const top = Math.random() * 60 + 20; // 20% to 80% vertically
  const left = Math.random() * 60 + 20; // 20% to 80% horizontally
  return { top: `${top}%`, left: `${left}%` };
}

export default function ValentineApp() {
  const [step, setStep] = useState("initial");
  const [noIndex, setNoIndex] = useState(0);
  const [noPos, setNoPos] = useState({ top: "60%", left: "40%" });
  const [hearts, setHearts] = useState([]);

  // Floating hearts animation
  const spawnHeart = () => {
    const id = Math.random().toString(36).substr(2, 9);
    setHearts((prev) => [
      ...prev,
      {
        id,
        left: Math.random() * 80 + 10,
        size: Math.random() * 24 + 24,
        duration: Math.random() * 2 + 2,
      },
    ]);
    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== id));
    }, 3000);
  };

  // Yes button click handler
  const handleYes = () => {
    setStep("yes");
    for (let i = 0; i < 10; i++) setTimeout(spawnHeart, i * 200);
  };

  // No button hover/click handler
  const handleNoMove = () => {
    setNoIndex((i) => (i + 1) % noMessages.length);
    // Move No button anywhere in the viewport
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const btnWidth = 160; // Approximate button width
    const btnHeight = 56; // Approximate button height
    const left = Math.random() * (vw - btnWidth);
    const top = Math.random() * (vh - btnHeight);
    setNoPos({
      top: `${top}px`,
      left: `${left}px`,
      position: "fixed"
    });
    spawnHeart();
  };

  return (
    <div style={styles.container}>
      {/* Floating hearts */}
      {hearts.map((h) => (
        <span
          key={h.id}
          style={{
            ...styles.heart,
            left: `${h.left}%`,
            fontSize: h.size,
            animation: `floatUp ${h.duration}s linear`,
          }}
        >
          💖
        </span>
      ))}

      <div style={styles.card}>
        <img
          src={step === "yes" ? romanticImages[1] : romanticImages[0]}
          alt="Romantic"
          style={styles.image}
        />
        <h1 style={styles.title}>
          {step === "initial"
            ? "Will you be my Valentine? ❤️"
            : yesMessage}
        </h1>
        {step === "initial" ? (
          <>
            <div style={styles.buttonRow}>
              <button
                style={styles.yesButton}
                onClick={handleYes}
                onMouseEnter={spawnHeart}
              >
                Yes 💖
              </button>
              <button
                style={{
                  ...styles.noButton,
                  position: noPos.position || "fixed",
                  top: noPos.top,
                  left: noPos.left,
                  transition: "top 0.3s, left 0.3s, transform 0.2s",
                }}
                onMouseEnter={handleNoMove}
                onClick={handleNoMove}
              >
                No 😢
              </button>
            </div>
            <div style={styles.noMsg}>{noMessages[noIndex]}</div>
          </>
        ) : (
          <div style={styles.sweetMsg}>
            <span style={{ fontSize: 32 }}>💞</span>
            <p>
              You are truly special! <br />
              Let’s make this Valentine’s Day unforgettable together. <br />
              <span style={{ fontSize: 24 }}>🌹✨</span>
            </p>
          </div>
        )}
      </div>
      {/* Keyframes for floating hearts */}
      <style>
        {`
        @keyframes floatUp {
          0% { opacity: 1; transform: translateY(0) scale(1);}
          80% { opacity: 0.8; transform: translateY(-120px) scale(1.2);}
          100% { opacity: 0; transform: translateY(-180px) scale(0.8);}
        }
        `}
      </style>
    </div>
  );
}

// CSS-in-JS styles
const styles = {
  container: {
    width: "100vw",
    height: "100vh",
    minHeight: "100vh",
    minWidth: "100vw",
    background: "linear-gradient(135deg, #ffb6c1 0%, #ff69b4 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "fixed",
    top: 0,
    left: 0,
    overflow: "hidden",
    fontFamily: "'Quicksand', 'Segoe UI', sans-serif",
    zIndex: 9999,
  },
  card: {
    background: "rgba(255,255,255,0.85)",
    borderRadius: 24,
    boxShadow: "0 8px 32px rgba(255,0,80,0.15)",
    padding: "2.5rem 2rem 2rem 2rem",
    textAlign: "center",
    position: "relative",
    minWidth: 340,
    maxWidth: 400,
  },
  image: {
    width: "100%",
    maxHeight: 180,
    objectFit: "cover",
    borderRadius: 16,
    marginBottom: 24,
    boxShadow: "0 4px 16px rgba(255,0,80,0.10)",
  },
  title: {
    fontSize: "2rem",
    color: "#d72660",
    marginBottom: 24,
    fontWeight: 700,
    letterSpacing: 1,
    textShadow: "0 2px 8px #fff2",
  },
  buttonRow: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    height: 80,
    marginBottom: 16,
  },
  yesButton: {
    background: "linear-gradient(90deg, #ff69b4 0%, #ffb6c1 100%)",
    color: "#fff",
    border: "none",
    borderRadius: 32,
    padding: "0.8em 2em",
    fontSize: "1.2em",
    fontWeight: 600,
    cursor: "pointer",
    boxShadow: "0 2px 8px #ff69b4aa",
    marginRight: 32,
    transition: "transform 0.2s, box-shadow 0.2s",
    outline: "none",
  },
  noButton: {
    background: "linear-gradient(90deg, #f8a5c2 0%, #f78fb3 100%)",
    color: "#fff",
    border: "none",
    borderRadius: 32,
    padding: "0.8em 2em",
    fontSize: "1.2em",
    fontWeight: 600,
    cursor: "pointer",
    boxShadow: "0 2px 8px #f78fb3aa",
    transition: "transform 0.2s, box-shadow 0.2s",
    outline: "none",
    zIndex: 2,
  },
  noMsg: {
    marginTop: 24,
    color: "#d72660",
    fontSize: "1.1em",
    fontWeight: 500,
    minHeight: 32,
    transition: "opacity 0.3s",
  },
  sweetMsg: {
    marginTop: 32,
    color: "#d72660",
    fontSize: "1.2em",
    fontWeight: 500,
    background: "rgba(255,182,193,0.15)",
    borderRadius: 16,
    padding: "1em",
    boxShadow: "0 2px 8px #ff69b4aa",
  },
  heart: {
    position: "absolute",
    bottom: "40px",
    pointerEvents: "none",
    userSelect: "none",
    zIndex: 10,
    filter: "drop-shadow(0 2px 8px #ff69b4aa)",
    animationFillMode: "forwards",
  },
};