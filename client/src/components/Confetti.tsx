import { useEffect } from "react";

export function Confetti() {
  useEffect(() => {
    const container = document.getElementById("confetti-container");
    if (!container) return;

    const colors = [
      "hsl(var(--primary))",
      "hsl(var(--secondary))",
      "hsl(var(--accent))",
      "hsl(var(--success))",
      "hsl(var(--warning))",
    ];

    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
      const confetti = document.createElement("div");
      confetti.className = "absolute w-2 h-2 animate-confetti";
      confetti.style.left = `${Math.random() * 100}%`;
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.animationDelay = `${Math.random() * 0.5}s`;
      confetti.style.animationDuration = `${2.5 + Math.random()}s`;
      container.appendChild(confetti);
    }

    const timeout = setTimeout(() => {
      container.innerHTML = "";
    }, 3500);

    return () => {
      clearTimeout(timeout);
      container.innerHTML = "";
    };
  }, []);

  return (
    <div
      id="confetti-container"
      className="fixed inset-0 pointer-events-none z-50"
    />
  );
}
