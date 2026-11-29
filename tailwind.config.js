/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    screens: { sm: "540px", md: "810px", lg: "1200px", xl: "1440px" },
    container: { center: true, padding: "clamp(1.25rem, 8vw, 7rem)", screens: { xl: "90rem" } },
    extend: {
      colors: {
        canvas: "#EEEDE6",
        paper: "#F8F7F2",
        ink: "#131B19",
        muted: "#5D6460",
        mutedLight: "#A6ADA8",
        forest: "#14594F",
        forestDeep: "#0C1311",
        surface: "#151D19",
        surfaceBorder: "#26312C",
        mint: "#8CCFBE",
        line: "#D9D8D0",
      },
      fontFamily: {
        display: ["General Sans", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["General Sans", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Consolas", "monospace"],
      },
      fontSize: {
        display: ["clamp(2.5rem, 8vw, 3.3125rem)", { lineHeight: "1.04", letterSpacing: "-0.03em", fontWeight: "500" }],
        "display-tablet": ["3.3125rem", { lineHeight: "1.04", letterSpacing: "-0.03em", fontWeight: "500" }],
        "display-desktop": ["3.3125rem", { lineHeight: "1.04", letterSpacing: "-0.03em", fontWeight: "500" }],
        heading: ["30px", { lineHeight: "1.05", letterSpacing: "-0.02em", fontWeight: "500" }],
        "heading-tablet": ["39px", { lineHeight: "1.05", letterSpacing: "-0.02em", fontWeight: "500" }],
        "heading-desktop": ["42px", { lineHeight: "1.05", letterSpacing: "-0.02em", fontWeight: "500" }],
        subheading: ["clamp(1.25rem, 2vw, 1.375rem)", { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "500" }],
        eyebrow: [".6875rem", { lineHeight: "1.4" }],
        micro: [".6875rem", { lineHeight: "1.4" }],
      },
      letterSpacing: {
        eyebrow: ".16em",
        micro: ".13em",
        compact: ".12em",
        numeric: ".15em",
      },
      spacing: {
        section: "clamp(5rem, 10vw, 9rem)",
        "section-sm": "clamp(3.5rem, 6vw, 5.5rem)",
        "hero-mobile": "25rem",
        "hero-tablet": "32rem",
        "hero-desktop": "38rem",
        hero: "43rem",
        "portal-preview": "22rem",
        "year-item": "10rem",
        "header-height": "4.5rem",
        "image-panel": "25rem",
        "portal-sidebar": "10rem",
        "service-image": "33rem",
        gutter: "clamp(1.25rem, 5vw, 5.25rem)",
        "plan-card": "29rem",
        description: "3rem",
        contact: "37rem",
      },
      borderRadius: {
        card: "1.25rem",
        panel: "1.75rem",
        pill: "999px",
      },
      boxShadow: {
        soft: "0 18px 55px rgb(12 19 17 / 8%)",
      },
      gridTemplateColumns: {
        portal: "10rem minmax(0, 1fr)",
        questions: ".75fr 1.25fr",
        "service-detail": ".8fr 1.2fr",
        footer: "1.4fr 1fr 1fr 1fr",
        "service-row": "2rem minmax(0, 1fr) 2rem",
      },
      aspectRatio: {
        service: "1.05",
        industry: "1.04",
        guide: "1.9",
      },
      objectPosition: { hero: "center right" },
      backgroundImage: ({ theme }) => {
        const deep = theme("colors.forestDeep");
        return {
          "hero-overlay": `linear-gradient(90deg, ${deep} 0%, color-mix(in srgb, ${deep} 96%, transparent) 33%, color-mix(in srgb, ${deep} 28%, transparent) 70%, color-mix(in srgb, ${deep} 20%, transparent) 100%)`,
          "industry-overlay": `linear-gradient(0deg, color-mix(in srgb, ${deep} 96%, transparent) 0%, color-mix(in srgb, ${deep} 62%, transparent) 32%, transparent 76%)`,
          "section-overlay": `linear-gradient(90deg, color-mix(in srgb, ${deep} 86%, transparent), color-mix(in srgb, ${deep} 55%, transparent))`,
          "contact-overlay": `linear-gradient(0deg, color-mix(in srgb, ${deep} 92%, transparent), color-mix(in srgb, ${deep} 45%, transparent))`,
        };
      },
    },
  },
  plugins: [],
};
