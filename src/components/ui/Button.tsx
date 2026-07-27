import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "ghost";
  showArrow?: boolean;
  external?: boolean;
  className?: string;
};

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "bg-tinta text-hueso hover:bg-cuero-700",
  outline: "border border-tinta text-tinta hover:bg-tinta hover:text-hueso",
  ghost: "text-tinta hover:text-cuero-600",
};

export default function Button({
  href,
  children,
  variant = "primary",
  showArrow = true,
  external = false,
  className = "",
}: ButtonProps) {
  const base =
    "group inline-flex items-center gap-2 px-7 py-3.5 text-sm tracking-widish uppercase transition-colors duration-300 ease-andino";

  const classes = `${base} ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        {showArrow && (
          <ArrowUpRight
            size={16}
            className="transition-transform duration-300 ease-andino group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        )}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
      {showArrow && (
        <ArrowUpRight
          size={16}
          className="transition-transform duration-300 ease-andino group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </Link>
  );
}
