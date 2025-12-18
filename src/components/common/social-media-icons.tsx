"use client";

import {
  Facebook,
  Instagram,
  type LucideIcon,
  Mail,
  Twitter,
} from "lucide-react";

export interface SocialNetwork {
  name: string;
  icon: LucideIcon;
  url: string;
  hoverColor: string;
}

export const SOCIAL_NETWORKS: SocialNetwork[] = [
  {
    name: "Instagram",
    icon: Instagram,
    url: "https://instagram.com/bewear",
    hoverColor: "hover:bg-pink-500 hover:border-pink-500 hover:text-white",
  },
  {
    name: "Facebook",
    icon: Facebook,
    url: "https://facebook.com/bewear",
    hoverColor: "hover:bg-blue-600 hover:border-blue-600 hover:text-white",
  },
  {
    name: "Twitter",
    icon: Twitter,
    url: "https://twitter.com/bewear",
    hoverColor: "hover:bg-sky-500 hover:border-sky-500 hover:text-white",
  },
  {
    name: "Email",
    icon: Mail,
    url: "mailto:contato@bewear.com",
    hoverColor: "hover:bg-red-600 hover:border-red-600 hover:text-white",
  },
];

interface SocialMediaIconsProps {
  /**
   * Size variant for the icons
   */
  size?: "sm" | "md" | "lg";
  /**
   * Additional className for the container
   */
  className?: string;
  /**
   * Additional className for individual icon buttons
   */
  iconClassName?: string;
}

const sizeClasses = {
  sm: {
    container: "h-9 w-9",
    icon: "h-4 w-4",
    border: "border",
    rounded: "rounded-lg",
  },
  md: {
    container: "h-12 w-12",
    icon: "h-5 w-5",
    border: "border-2",
    rounded: "rounded-xl",
  },
  lg: {
    container: "h-14 w-14",
    icon: "h-6 w-6",
    border: "border-2",
    rounded: "rounded-xl",
  },
};

export const SocialMediaIcons = ({
  size = "sm",
  className = "",
  iconClassName = "",
}: SocialMediaIconsProps) => {
  const sizeConfig = sizeClasses[size];

  return (
    <div className={`flex gap-3 ${className}`}>
      {SOCIAL_NETWORKS.map((social) => {
        const Icon = social.icon;
        return (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            title={social.name}
            className={`flex ${sizeConfig.container} items-center justify-center ${sizeConfig.border} ${sizeConfig.rounded} border-gray-200 bg-white text-gray-600 transition-all duration-300 hover:scale-110 ${social.hoverColor} dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 ${iconClassName}`}
          >
            <Icon className={sizeConfig.icon} />
          </a>
        );
      })}
    </div>
  );
};
