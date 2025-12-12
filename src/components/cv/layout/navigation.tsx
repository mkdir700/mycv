import { Globe2, Mail, Terminal } from "lucide-react";
import Link from "next/link";

import type { NavigationItem } from "@/lib/types/cv";

type NavigationProps = {
  items: NavigationItem[];
};

export const Navigation = ({ items }: NavigationProps) => {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md dark:border-[#2d372a] dark:bg-[#152012]/80">
      <div className="mx-auto flex h-16 max-w-[960px] items-center justify-between px-4 md:px-10">
        <Link href="#about" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#53d22d] text-[#152012]">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="hidden text-lg font-bold tracking-tight sm:block">
            Jane Doe
          </span>
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium transition-colors hover:text-[#53d22d]"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button className="hidden items-center gap-1.5 rounded-full border border-transparent px-3 py-1.5 text-xs font-bold text-slate-600 transition-all hover:border-gray-200 hover:bg-white hover:text-[#53d22d] sm:flex dark:text-[#a5b6a0] dark:hover:border-[#3d4b3a] dark:hover:bg-[#2d372a] dark:hover:text-white">
            <Globe2 className="h-4 w-4" />
            <span>EN</span>
            <span className="opacity-30">/</span>
            <span className="opacity-50">中文</span>
          </button>
          <Link
            href="mailto:jane@example.com"
            className="hover:bg-opacity-90 flex items-center gap-2 rounded-full bg-[#53d22d] px-5 py-2 text-sm font-bold text-[#152012] transition"
          >
            <Mail className="h-4 w-4" />
            <span className="hidden sm:inline">Contact</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};
