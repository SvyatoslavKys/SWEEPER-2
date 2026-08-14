"use client";

import type { AnchorHTMLAttributes } from "react";
import type { ContactMethod } from "@/lib/analytics";
import { trackContact } from "@/lib/analytics";

export function TrackedLink({
  method,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { method: ContactMethod }) {
  return <a {...props} onClick={() => trackContact(method)}>{children}</a>;
}
