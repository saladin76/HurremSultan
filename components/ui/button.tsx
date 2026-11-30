import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green/40 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-green text-white hover:bg-green-dark",
        outline: "border border-green bg-white text-green hover:bg-green-mint",
        blue: "bg-blue text-white hover:bg-blue/90",
        pink: "bg-pink text-white hover:bg-pink-deep",
        pinkOutline: "border border-pink bg-transparent text-pink-deep hover:bg-pink-blush",
        white: "bg-white text-green hover:bg-green-mint",
        ghostLight: "border border-white/60 text-white font-normal hover:bg-white/10",
        navy: "bg-navy text-white hover:bg-navy/90",
        gold: "bg-gold-ink text-white hover:bg-gold-ink/90",
        soft: "border border-ivory-line bg-white text-ink hover:bg-ivory",
      },
      size: { sm: "h-10 px-4 text-sm", md: "h-12 px-6 text-base", lg: "h-[54px] px-7 text-[17px]", icon: "h-11 w-11 p-0" },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";
  return <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
});
Button.displayName = "Button";

export { buttonVariants };
