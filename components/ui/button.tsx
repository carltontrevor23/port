import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
type Props = {
  href?: string;
  variant?: "primary" | "secondary" | "text";
  children: ReactNode;
  className?: string;
} & ComponentProps<"button">;
export function Button({
  href,
  variant = "primary",
  children,
  className,
  ...props
}: Props) {
  const cls = cn("button", `button-${variant}`, className);
  return href ? (
    <Link href={href} className={cls}>
      {children}
    </Link>
  ) : (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}
