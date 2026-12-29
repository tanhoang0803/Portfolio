import { NAV_LINKS } from "@/constants/navigation";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-[#1e3a5f] bg-[#0f172a] px-4 sm:px-6">
      <div className="max-w-6xl mx-auto py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <Image src="/TH.png" alt="TH" width={28} height={28} className="rounded" />
            <span className="text-sm font-medium text-white">Tan Hoang</span>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate-300 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Copyright */}
          <p className="text-sm text-slate-400">
            © 2026 Tan Hoang.
          </p>
        </div>
      </div>
    </footer>
  );
}
