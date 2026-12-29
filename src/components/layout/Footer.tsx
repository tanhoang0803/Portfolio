import { NAV_LINKS } from "@/constants/navigation";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-[#1e3a5f] bg-[#0f172a] px-4 sm:px-6">
      <div className="page-grid items-center gap-y-4 py-8">
        <div className="col-rail flex items-center gap-2">
          <Image src="/TH.png" alt="" width={28} height={28} className="rounded" />
          <span className="text-sm font-medium text-white">Tan Hoang, 2026</span>
        </div>
        <nav aria-label="Footer" className="col-main flex flex-wrap gap-x-6">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="py-2 text-sm text-slate-300 hover:text-white transition-colors">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
