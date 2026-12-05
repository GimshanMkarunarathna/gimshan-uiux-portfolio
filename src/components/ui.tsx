"use client";
import { useState } from "react";
import { FaMobileAlt, FaMoon, FaSun } from "react-icons/fa";

export const Bolt = ({ cls, src }: { cls: string; src: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img className={`bolt ${cls}`} src={src} alt="" aria-hidden="true" />
);

export const Phone = ({ title, img }: { title: string; img: string }) => {
  const [bad, setBad] = useState(false);
  // eslint-disable-next-line @next/next/no-img-element
  return (
    <div className="phone">
      {bad ? (
        <div className="phone-ph">
          <FaMobileAlt />
          <span>{title}</span>
        </div>
      ) : (
        <img src={img} alt={`${title} preview`} loading="lazy" decoding="async" onError={() => setBad(true)} />
      )}
    </div>
  );
};

export const ThemeToggle = ({
  theme,
  onToggle,
  className = "",
}: {
  theme: "dark" | "light";
  onToggle: () => void;
  className?: string;
}) => (
  <button
    type="button"
    className={`theme-toggle ${className}`}
    onClick={onToggle}
    aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    aria-pressed={theme === "light"}
    title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
  >
    {theme === "dark" ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
  </button>
);
