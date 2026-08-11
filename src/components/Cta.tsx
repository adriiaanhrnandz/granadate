import { Link } from "@tanstack/react-router";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

export const ctaVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-none px-7 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.2em] transition-all duration-500",
  {
    variants: {
      variant: {
        solid: "bg-primary text-primary-foreground hover:bg-cocoa",
        outline:
          "border border-current text-foreground hover:bg-foreground hover:text-background",
        light:
          "border border-cream/60 text-cream hover:bg-cream hover:text-cocoa",
        ghost: "px-0 text-primary hover:opacity-60",
      },
    },
    defaultVariants: { variant: "solid" },
  },
);

type Variants = VariantProps<typeof ctaVariants>;

export function CtaLink({
  className,
  variant,
  ...props
}: ComponentProps<typeof Link> & Variants) {
  return <Link className={cn(ctaVariants({ variant }), className)} {...props} />;
}

export function CtaAnchor({
  className,
  variant,
  ...props
}: ComponentProps<"a"> & Variants) {
  return <a className={cn(ctaVariants({ variant }), className)} {...props} />;
}

export function CtaButton({
  className,
  variant,
  ...props
}: ComponentProps<"button"> & Variants) {
  return <button className={cn(ctaVariants({ variant }), className)} {...props} />;
}