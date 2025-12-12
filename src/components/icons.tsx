import { Github, Moon, Sun } from "lucide-react";

export const Icons = {
  sun: Sun,
  moon: Moon,
  github: Github,
};

// Custom inline icons that aren't part of lucide
export const DatabaseIcon = () => (
  <svg
    className="h-4 w-4 text-indigo-500"
    viewBox="0 0 24 24"
    role="presentation"
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M4 5.5C4 3.567 7.582 2 12 2s8 1.567 8 3.5v10c0 1.933-3.582 3.5-8 3.5s-8-1.567-8-3.5v-10Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M20 9c0 1.933-3.582 3.5-8 3.5S4 10.933 4 9m16 5c0 1.933-3.582 3.5-8 3.5S4 15.933 4 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  </svg>
);

export const XIcon = () => (
  <svg
    className="h-5 w-5 fill-current"
    viewBox="0 0 24 24"
    role="presentation"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);
