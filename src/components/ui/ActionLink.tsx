"use client";

import React from "react";
import { eventConfig, type LinkKey } from "@/config/eventConfig";
import { usePortalUI } from "@/components/providers/PortalUIProvider";

interface ActionLinkProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  linkKey: LinkKey;
  children: React.ReactNode;
  className?: string;
  onFallback?: () => void;
}

export function ActionLink({
  linkKey,
  children,
  className = "",
  onFallback,
  ...rest
}: ActionLinkProps) {
  const { openUnconfiguredLink } = usePortalUI();
  const url = eventConfig.links[linkKey]?.trim();

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        if (onFallback) {
          onFallback();
        } else {
          openUnconfiguredLink(linkKey);
        }
      }}
      className={className}
      {...rest}
    >
      {children}
    </button>
  );
}
