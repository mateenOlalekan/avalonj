// app/layout.tsx
import type { Metadata } from "next";
import Navbar from "../components/public/Navbar";
//import Footer from "../components/public/Footer";
export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
