import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-secondary border-t border-accent">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image src="/logo.png" alt="PromoPilot" width={32} height={32} />
              <span className="text-xl font-display font-bold text-primary">PromoPilot</span>
            </div>
            <p className="text-gray-400 text-sm">
              The AI Revenue Growth Copilot for FMCG Companies
            </p>
          </div>

          <div>
            <ul className="flex gap-2 text-gray-400 text-sm">
              <li><Link href="#features" className="hover:text-primary transition">Features</Link></li>
              <li><Link href="#how-it-works" className="hover:text-primary transition">How It Works</Link></li>
              <li><Link href="#demo" className="hover:text-primary transition">Demo</Link></li>
              <li><Link href="#" className="hover:text-primary transition">Pricing</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-accent pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; 2026 PromoPilot. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
