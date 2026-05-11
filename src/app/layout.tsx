import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Importaciones corregidas asegurando que las rutas existan
import { Providers } from "@/components/Providers";
import Navbar from "@/layout/Navbar";
import Footer from "@/layout/Footer";
import ChatWidget from "@/components/ChatWidget";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black min-h-screen flex flex-col`}>
        <Providers>
          <Navbar />
          <main className="block w-full">
            {children}
          </main>
          <Footer />
          <ChatWidget />
        </Providers>
      </body>
    </html>
  );
}