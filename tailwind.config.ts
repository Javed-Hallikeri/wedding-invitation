import type { Config } from "tailwindcss";
const c = (v: string) => `rgb(var(--${v}) / <alpha-value>)`;
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { bg: c("bg"), surface: c("surface"), ink: c("ink"), muted: c("muted"), gold: c("gold"), rose: c("rose") },
    fontFamily: { display: ["var(--f-display)", "Georgia", "serif"], script: ["var(--f-script)", "cursive"], body: ["var(--f-body)", "Georgia", "serif"] },
  } },
  plugins: [],
} satisfies Config;
