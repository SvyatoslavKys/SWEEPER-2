"use client";

import type { AnchorHTMLAttributes } from "react";
import type { ContactMethod } from "@/lib/analytics";
import { trackContact } from "@/lib/analytics";

export function TrackedLink({
  method,
  children,
  onClick,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { method: ContactMethod }) {
  return (
    <a
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) trackContact(method);
      }}
    >
      {children}
    </a>
  );
}
