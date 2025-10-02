
import React, { useEffect, useState } from "react";

const fontLink = document.createElement("link");
fontLink.rel = "stylesheet";
fontLink.href = "https://fonts.googleapis.com/css2?family=Poppins:wght@600;800&display=swap";
document.head.appendChild(fontLink);

const COLORS = ["#FF6B6B", "#FFD166", "#06D6A0", "#4D96FF", "#C77DFF"];

export default function HeaderBar() {
  const [colorIndex, setColorIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setColorIndex((i) => (i + 1) % COLORS.length);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const fill = COLORS[colorIndex];

  return (
    <header
      style={{
        background: "linear-gradient(135deg, #ffdde1, #ee9ca7)",
        margin: 0,
        padding: "14px 18px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 14,
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
      }}
    >

      <div aria-label="Dessert logo" role="img" style={{ width: 48, height: 48 }}>
        <svg viewBox="0 0 64 64" width="48" height="48">
      
          <path
            d="M14 30h36l-4 22a4 4 0 0 1-4 3H22a4 4 0 0 1-4-3L14 30z"
            fill={fill}
            stroke="#1f1f1f"
            strokeWidth="2"
          />
          
          <path
            d="M16 28c0-6.5 5.5-12 16-12s16 5.5 16 12c0 1.3-0.2 2.3-0.6 3H16.6c-0.4-0.7-0.6-1.7-0.6-3z"
            fill="#fff"
            stroke="#1f1f1f"
            strokeWidth="2"
          />
          
          <circle cx="32" cy="14" r="4" fill={fill} stroke="#1f1f1f" strokeWidth="2" />
         
          <path
            d="M22 24c2 2 4 2 6 0M36 24c2 2 4 2 6 0"
            stroke={fill}
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </div>

   
      <h1
        style={{
          fontFamily: "'Poppins', system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
          fontWeight: 800,
          fontSize: "clamp(20px, 4vw, 36px)",
          color: "#1f1f1f",
          letterSpacing: "0.5px",
          margin: 0,
          textShadow: "0 1px 0 rgba(255,255,255,0.6)",
        }}
      >
       Moshe's Confectionery
      </h1>
      <div aria-label="Dessert logo" role="img" style={{ width: 48, height: 48 }}>
        <svg viewBox="0 0 64 64" width="48" height="48">

          <path
            d="M14 30h36l-4 22a4 4 0 0 1-4 3H22a4 4 0 0 1-4-3L14 30z"
            fill={fill}
            stroke="#1f1f1f"
            strokeWidth="2"
          />
          <path
            d="M16 28c0-6.5 5.5-12 16-12s16 5.5 16 12c0 1.3-0.2 2.3-0.6 3H16.6c-0.4-0.7-0.6-1.7-0.6-3z"
            fill="#fff"
            stroke="#1f1f1f"
            strokeWidth="2"
          />
          <circle cx="32" cy="14" r="4" fill={fill} stroke="#1f1f1f" strokeWidth="2" />
          <path
            d="M22 24c2 2 4 2 6 0M36 24c2 2 4 2 6 0"
            stroke={fill}
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </header>
  );
}
