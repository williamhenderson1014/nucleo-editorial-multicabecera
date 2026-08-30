import localFont from "next/font/local";

export const poppins = localFont({
  src: [
    { path: "./fonts/Poppins-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Poppins-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Poppins-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--fuente-sans",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
});

export const playfair = localFont({
  src: [{ path: "./fonts/PlayfairDisplay.woff2", weight: "400 800", style: "normal" }],
  variable: "--fuente-display",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

export const sourceSerif = localFont({
  src: [{ path: "./fonts/SourceSerif4.woff2", weight: "300 700", style: "normal" }],
  variable: "--fuente-serif",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});
