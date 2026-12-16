import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export function CutButton({ children, href, to, variant = "primary" }: {
  children: ReactNode; href?: string; to?: "/" | "/envivo" | "/rankings"; variant?: "primary" | "ghost";
}) {
  const className = `action-button ${variant === "primary" ? "action-primary" : "action-secondary"}`;
  const content = <>{children}<ArrowUpRight size={19} strokeWidth={2.2} aria-hidden /></>;
  if (to) return <Link to={to} className={className}>{content}</Link>;
  return <a href={href} target="_blank" rel="noreferrer" className={className}>{content}</a>;
}
