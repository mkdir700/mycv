import { Download, Github, Linkedin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const HeroSection = () => {
  return (
    <section id="about" className="flex flex-col items-center pt-8 md:pt-16">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
        <div className="group relative">
          <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#53d22d] to-emerald-600 opacity-25 blur transition duration-1000 group-hover:opacity-50 group-hover:duration-200" />
          <div className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-[#f6f8f6] bg-gray-800 md:h-40 md:w-40 dark:border-[#152012]">
            <Image
              alt="Portrait of Jane Doe"
              src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80"
              className="h-full w-full object-cover"
              width={160}
              height={160}
              sizes="(min-width: 768px) 160px, 128px"
              priority
            />
          </div>
        </div>
        <div className="space-y-3">
          <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">
            Hi, I&apos;m <span className="text-[#53d22d]">Jane Doe</span>
          </h1>
          <p className="text-xl font-medium text-slate-600 md:text-2xl dark:text-[#a5b6a0]">
            Senior Full Stack Engineer
          </p>
          <p className="mx-auto max-w-xl text-base leading-relaxed text-slate-500 dark:text-gray-400">
            Building scalable, accessible, and performant web applications with
            modern tech. Passionate about open source and developer experience.
          </p>
        </div>
        <div className="mt-2 flex flex-wrap justify-center gap-4">
          <Link
            href="#"
            className="flex items-center gap-2 rounded-full bg-[#2d372a] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#3a4736]"
          >
            <Download className="h-4 w-4" />
            Download CV
          </Link>
          <Link
            href="https://github.com"
            className="flex items-center gap-2 rounded-full border border-gray-300 px-6 py-3 text-sm font-bold text-slate-700 transition hover:border-[#53d22d] dark:border-[#2d372a] dark:text-white"
          >
            <Github className="h-4 w-4" />
            GitHub
          </Link>
          <Link
            href="https://linkedin.com"
            className="flex items-center gap-2 rounded-full border border-gray-300 px-6 py-3 text-sm font-bold text-slate-700 transition hover:border-[#53d22d] dark:border-[#2d372a] dark:text-white"
          >
            <Linkedin className="h-4 w-4" />
            LinkedIn
          </Link>
        </div>
      </div>
    </section>
  );
};
