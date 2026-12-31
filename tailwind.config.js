/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      screens: {
        sm: "480px",
        md: "768px",
        lg: "1080px",
      },
      colors: {
        mainBg: "#0B1424",
        cardBg: "#121E33",
        primaryText: "#EDEDEF",
        secondaryText: "#9A9AA3",
        themeBlue: "#4CC2DF",
        accentOrange: "#F59E0B",
        accentInk: "#0B1424",
      },
      fontFamily: {
        sans: ["Mulish", "system-ui", "sans-serif"],
        fontHeading: ["Poppins", "system-ui", "sans-serif"],
        fontParagraph: ["Mulish", "system-ui", "sans-serif"],
      },
      fontSize: {
        textSize: "1.7rem",
        heroSize: "5.5rem",
        heroTextSize: "1.8rem",
        headingsSize: "2.5rem",
        smallSize: "clamp(18px, 4vw, 22px)",
        clamp1: "clamp(14px, 5vw,16px)",
        clamp2: "clamp(25px, 5vw, 50px)",
        sectionHeading: "clamp(24px, 5vw, 32px)",
        clamp3: "clamp(35px, 5vw, 50px)",
      },
      boxShadow: {
        buttonShadow: "3px 3px 0 0 #64FFDA",
        aboutShadow: "0 10px 30px -15px rgba(0,0,0,0.7)",
        bigShadow: "0 20px 30px -15px rgba(0,0,0,0.7);",
      },
      dropShadow: {
        buttonShadow: "3px 3px 0 #64FFDA",
      },
      animation: {
        custom: "scale .2s linear 2.5s",
        morph: "morph 4s ease-in-out infinite both alternate",
        socialFocus: "socialFocus 2.8s ease-in-out infinite",
      },
      keyframes: {
        scale: {
          "0%": { transform: "scale(1)", display: "block" },
          "100%": { transform: "scale(0)", display: "none" },
        },
        morph: {
          "0%": {
            borderRadius: "40% 60% 60% 40% / 60% 30% 70% 40%",
          },
          "100%": {
            borderRadius: "40% 60%",
          },
        },
        socialFocus: {
          "0%, 100%": {
            color: "#9A9AA3",
            transform: "translateY(0) scale(1)",
            filter: "drop-shadow(0 0 0 transparent)",
          },
          "50%": {
            color: "#4CC2DF",
            transform: "translateY(-2px) scale(1.08)",
            filter: "drop-shadow(0 0 6px rgba(76, 194, 223, 0.55))",
          },
        },
      },
      borderRadius: {
        custom: "60% 40% 30% 70%/60% 30% 70% 40%",
      },
      gridTemplateColumns: {
        custom: "repeat(2, minmax(140px, 200px))",
        otherProjects: "repeat(auto-fill, minmax(300px, 1fr))",
        otherProjectsSmaller: "repeat(auto-fill, minmax(250px, 1fr))",
      },
      gridColumn: {
        mdScreen: "1 / 9",
        mdScreenRev: "5 / -1",
        lgScreen: "7 / -1",
        lgScreenRev: "1 / 8",
        full: "1 / -1",
        lgContent: "1 / 7",
        lgImage: "6 / -1",
      },
    },
  },
  plugins: [],
};
