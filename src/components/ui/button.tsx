import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl text-sm font-medium ring-offset-background transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 relative overflow-hidden",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-purple-glow hover:shadow-purple-glow-hover hover:scale-105",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 hover:shadow-[0_0_30px_hsl(0_75%_60%/0.4)]",
        outline: "border border-border bg-card/30 backdrop-blur-sm text-foreground hover:bg-card/50 hover:scale-105 hover:shadow-purple-glow",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:scale-105 hover:shadow-purple-glow",
        ghost: "hover:bg-accent/20 hover:text-accent-foreground hover:shadow-purple-glow",
        link: "text-primary underline-offset-4 hover:underline hover:text-purple-tide",
        ocean: "bg-gradient-ocean text-foam-white hover:scale-105 shadow-ocean hover:shadow-purple-glow-hover",
        tide: "bg-gradient-tide text-primary-foreground hover:scale-105 shadow-glow hover:shadow-purple-glow-hover",
        wave: "bg-gradient-wave text-primary-foreground hover:scale-105 shadow-glow hover:shadow-purple-glow-hover",
        glass: "glass-card text-foreground hover:bg-card/70 hover:scale-105 hover:shadow-purple-glow",
      },
      size: {
        default: "h-12 px-6 py-3 sm:h-10 sm:px-4 sm:py-2",
        sm: "h-9 rounded-xl px-4 sm:h-8 sm:px-3",
        lg: "h-14 rounded-2xl px-8 text-base sm:h-12 sm:px-6 sm:text-sm",
        icon: "h-12 w-12 sm:h-10 sm:w-10",
        mobile: "h-10 px-4 py-2 text-sm",
        mobileLg: "h-12 px-6 py-3 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
