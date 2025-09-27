"use client";
import React from "react";
import Link from "next/link";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
        {/* Navbar */}
        <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">TechNova</h1>
          <nav className="flex gap-6">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/services">Services</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>

        <main className="flex-grow">{children}</main>

        {/* Footer */}
        <footer className="bg-blue-700 text-white text-center py-4">
          © {new Date().getFullYear()} TechNova. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
