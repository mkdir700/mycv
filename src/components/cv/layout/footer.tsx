import { Github, Terminal } from "lucide-react";
import Link from "next/link";

import { XIcon } from "@/components/icons";

export const Footer = () => {
  return (
    <footer className="w-full border-t border-gray-200 bg-white py-12 dark:border-[#2d372a] dark:bg-[#0f160e]">
      <div className="mx-auto flex max-w-[960px] flex-col items-center justify-between gap-6 px-4 md:flex-row md:px-10">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#53d22d] text-[#152012]">
            <Terminal className="h-3.5 w-3.5" />
          </span>
          <span className="text-sm font-bold">Jane Doe</span>
        </div>
        <p className="text-sm text-slate-500 dark:text-[#a5b6a0]">
          © {new Date().getFullYear()} Jane Doe. Built with Next.js & Tailwind
          CSS.
        </p>
        <div className="flex gap-6">
          <Link
            className="text-slate-400 transition-colors hover:text-[#53d22d]"
            href="#"
          >
            <span className="sr-only">Twitter</span>
            <XIcon />
          </Link>
          <Link
            className="text-slate-400 transition-colors hover:text-[#53d22d]"
            href="#"
          >
            <span className="sr-only">GitHub</span>
            <Github className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </footer>
  );
};
