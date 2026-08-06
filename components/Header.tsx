"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#01041A]/95 backdrop-blur-xl border-b border-[#D8AE55]/10">
      <div className="container mx-auto px-6 lg:px-8 py-5">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <Image 
                src="/logo.png" 
                alt="PromoPilot" 
                width={44} 
                height={44}
                className="transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <span className="text-2xl font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-[#D8AE55]">
              PromoPilot
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            <Link 
              href="#features" 
              className="px-4 py-2 text-[15px] font-medium text-gray-300 hover:text-[#D8AE55] transition-colors duration-200 rounded-lg hover:bg-white/5"
            >
              Features
            </Link>
            <Link 
              href="#how-it-works" 
              className="px-4 py-2 text-[15px] font-medium text-gray-300 hover:text-[#D8AE55] transition-colors duration-200 rounded-lg hover:bg-white/5"
            >
              How It Works
            </Link>
            <Link 
              href="#demo" 
              className="px-4 py-2 text-[15px] font-medium text-gray-300 hover:text-[#D8AE55] transition-colors duration-200 rounded-lg hover:bg-white/5"
            >
              Demo
            </Link>
            <Link 
              href="#faq" 
              className="px-4 py-2 text-[15px] font-medium text-gray-300 hover:text-[#D8AE55] transition-colors duration-200 rounded-lg hover:bg-white/5"
            >
              FAQ
            </Link>
            <div className="text-center ml-4 pl-4 border-l border-[#D8AE55]/20">
              <a href="mailto:mehdiirezakhani@gmail.com" className="px-7 py-2.5 bg-[#D8AE55] text-[#01041A] text-[15px] font-semibold rounded-lg hover:bg-[#B8923F] transition-all duration-200 shadow-lg shadow-[#D8AE55]/20 hover:shadow-[#D8AE55]/30 hover:scale-105">
                Book a Demo
              </a>
            </div>
          </nav>

          <button 
            className="md:hidden text-white p-2 hover:bg-white/5 rounded-lg transition-colors duration-200"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-6 pb-4 flex flex-col gap-2 border-t border-[#D8AE55]/10 pt-6">
            <Link 
              href="#features" 
              className="px-4 py-3 text-[15px] font-medium text-gray-300 hover:text-[#D8AE55] hover:bg-white/5 rounded-lg transition-all duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              Features
            </Link>
            <Link 
              href="#how-it-works" 
              className="px-4 py-3 text-[15px] font-medium text-gray-300 hover:text-[#D8AE55] hover:bg-white/5 rounded-lg transition-all duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              How It Works
            </Link>
            <Link 
              href="#demo" 
              className="px-4 py-3 text-[15px] font-medium text-gray-300 hover:text-[#D8AE55] hover:bg-white/5 rounded-lg transition-all duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              Demo
            </Link>
            <Link 
              href="#faq" 
              className="px-4 py-3 text-[15px] font-medium text-gray-300 hover:text-[#D8AE55] hover:bg-white/5 rounded-lg transition-all duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              FAQ
            </Link>
            <a href="mailto:mehdiirezakhani@gmail.com" className="text-center mt-4 px-7 py-3 bg-[#D8AE55] text-[#01041A] text-[15px] font-semibold rounded-lg hover:bg-[#B8923F] transition-all duration-200 shadow-lg shadow-[#D8AE55]/20">
              Book a Demo
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
