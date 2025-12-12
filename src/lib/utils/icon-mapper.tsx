/**
 * Icon Mapper Utility
 *
 * Maps icon names from the configuration to actual icon components
 */

import {
  Code2,
  Download,
  Github,
  Globe2,
  LayoutTemplate,
  Linkedin,
  Mail,
  Sparkles,
  Terminal,
  Wand2,
} from "lucide-react";
import { ReactNode } from "react";

import { DatabaseIcon } from "@/components/icons";
import type { IconName } from "@/lib/types/cv-config";

/**
 * Get icon component by name
 * @param iconName - Name of the icon from the config
 * @param className - Optional CSS classes to apply to the icon
 * @returns React component for the icon
 */
export function getIconComponent(
  iconName: IconName,
  className?: string,
): ReactNode {
  const iconMap: Record<IconName, ReactNode> = {
    Sparkles: <Sparkles className={className} />,
    Code2: <Code2 className={className} />,
    Terminal: <Terminal className={className} />,
    Wand2: <Wand2 className={className} />,
    LayoutTemplate: <LayoutTemplate className={className} />,
    Globe2: <Globe2 className={className} />,
    DatabaseIcon: <DatabaseIcon className={className} />,
    Download: <Download className={className} />,
    Github: <Github className={className} />,
    Linkedin: <Linkedin className={className} />,
    Mail: <Mail className={className} />,
  };

  return iconMap[iconName] || <Code2 className={className} />;
}

/**
 * Get color class for an icon
 * @param color - Color class from the config (e.g., "blue-500")
 * @returns Full Tailwind class string
 */
export function getIconColorClass(color: string): string {
  return `text-${color}`;
}
