import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F1F3EE",
        sheet: "#FBFCF9",
        ink: "#12262B",
        mute: "#4B5E62",
        rule: "#D3D9D2",
        meter: "#17724A",
        meterSoft: "#DCEFE3",
        amber: "#9A5200",
        amberSoft: "#F6E7CF",
        alert: "#A8321F",
      },
      fontFamily: {
        display: ['"Iowan Old Style"', '"Palatino Linotype"', "Palatino", "Georgia", "serif"],
        body: ["ui-sans-serif", "system-ui", "-apple-system", '"Segoe UI"', "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
