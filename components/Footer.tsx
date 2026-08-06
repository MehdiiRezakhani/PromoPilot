import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative bg-[#0A0F2C] border-t border-[#D8AE55]/10">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#01041A]/50 pointer-events-none" />

      <div className="relative container mx-auto px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12 mb-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <Image
                src="/logo.png"
                alt="PromoPilot"
                width={36}
                height={36}
                className="opacity-90"
              />
              <span className="text-xl font-semibold tracking-tight text-white">
                PromoPilot
              </span>
            </div>
            <p className="text-gray-400 text-[15px] leading-relaxed max-w-md">
              The AI Revenue Growth Copilot for FMCG Companies
            </p>
          </div>

          <div className="md:col-span-7 flex justify-end">
            <nav>
              <ul className="flex flex-wrap gap-8 text-[15px]">
                <li>
                  <Link
                    href="#features"
                    className="text-gray-400 hover:text-[#D8AE55] transition-colors duration-200 font-medium"
                  >
                    Features
                  </Link>
                </li>
                <li>
                  <Link
                    href="#how-it-works"
                    className="text-gray-400 hover:text-[#D8AE55] transition-colors duration-200 font-medium"
                  >
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link
                    href="#demo"
                    className="text-gray-400 hover:text-[#D8AE55] transition-colors duration-200 font-medium"
                  >
                    Demo
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="border-t border-[#D8AE55]/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[14px] text-gray-500">
              &copy; 2026 PromoPilot. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
