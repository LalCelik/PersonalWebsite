// src/components/Character.tsx
import { useEffect, useState } from "react";
import "../styles/Character.css";

export default function Character() {
  const [isBlinking, setIsBlinking] = useState(false);
  const [mousePos, setMousePos] = useState({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

  // cursor position
  useEffect(() => {
    function handleMove(e: MouseEvent) {
      setMousePos({ x: e.clientX, y: e.clientY });
    }

    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  // move character based on cursor pos
  useEffect(() => {
    let frameId: number;

    function animate() {
      const root = document.documentElement;

      const currentX = parseFloat(getComputedStyle(root).getPropertyValue("--character-x") || "0");
      const currentY = parseFloat(getComputedStyle(root).getPropertyValue("--character-y") || "0");

      const targetX = mousePos.x;
      const targetY = mousePos.y;

      const lerp = 0.15;
      const nextX = currentX + (targetX - currentX) * lerp;
      const nextY = currentY + (targetY - currentY) * lerp;

      root.style.setProperty("--character-x", `${nextX}px`);
      root.style.setProperty("--character-y", `${nextY}px`);

      frameId = requestAnimationFrame(animate);
    }

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [mousePos]);

  // Blink every few seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 120);
    }, 4000 + Math.random() * 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="character">
      <div className={`orb ${isBlinking ? "blink" : ""}`}>
        <div className="pupil" />
      </div>
    </div>
  );
}
