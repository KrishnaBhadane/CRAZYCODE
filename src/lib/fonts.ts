import localFont from "next/font/local";

export const display = localFont({
  src: [
    {
      path: "../../public/fonts/newsreader.woff2",
      weight: "400 500",
      style: "normal",
    },
    {
      path: "../../public/fonts/newsreader-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-display",
  display: "swap",
});

export const sans = localFont({
  src: "../../public/fonts/manrope.woff2",
  variable: "--font-body",
  weight: "400 800",
  display: "swap",
});
