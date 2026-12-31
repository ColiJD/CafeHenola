import localFont from "next/font/local";
import "antd/dist/reset.css";
import "./globals.css";

import ClientProviders from "@/config/providers";

// Fuentes locales: el build no depende de Google Fonts
const montserrat = localFont({
  src: "./fonts/montserrat-latin-wght-normal.woff2",
  variable: "--font-montserrat",
  weight: "400 700",
  display: "swap",
});

const roboto = localFont({
  src: "./fonts/roboto-latin-wght-normal.woff2",
  variable: "--font-roboto",
  weight: "400 700",
  display: "swap",
});

export const metadata = {
  title: "Cafe Henola",
  description: "Beneficio Cafe Henola",
  icons: {
    icon: "/frijoles.ico",
    shortcutIcon: "/frijoles.ico",
    apple: "/frijoles.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={`${montserrat.variable} ${roboto.variable}`}>
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
