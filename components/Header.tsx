"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-accent">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo.png" alt="PromoPilot" width={40} height={40} />
            <span className="text-2xl font-display font-bold text-primary">PromoPilot</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-gray-300 hover:text-primary transition">Features</Link>
            <Link href="#how-it-works" className="text-gray-300 hover:text-primary transition">How It Works</Link>
            <Link href="#demo" className="text-gray-300 hover:text-primary transition">Demo</Link>
            <Link href="#faq" className="text-gray-300 hover:text-primary transition">FAQ</Link>
            <button className="px-6 py-2.5 bg-primary text-background font-semibold rounded-lg hover:bg-primary/90 transition">
              Book a Demo
            </button>
          </nav>

          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            <Link href="#features" className="text-gray-300 hover:text-primary transition">Features</Link>
            <Link href="#how-it-works" className="text-gray-300 hover:text-primary transition">How It Works</Link>
            <Link href="#demo" className="text-gray-300 hover:text-primary transition">Demo</Link>
            <Link href="#faq" className="text-gray-300 hover:text-primary transition">FAQ</Link>
            <button className="px-6 py-2.5 bg-primary text-background font-semibold rounded-lg hover:bg-primary/90 transition">
              Book a Demo
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
