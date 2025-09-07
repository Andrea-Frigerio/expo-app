import * as React from "react"
import { Button, ButtonProps } from "./button"
import { useIsMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"

interface MobileButtonProps extends ButtonProps {
  mobileSize?: "sm" | "default" | "lg" | "icon"
  desktopSize?: "sm" | "default" | "lg" | "icon"
  mobileVariant?: ButtonProps["variant"]
  desktopVariant?: ButtonProps["variant"]
}

const MobileButton = React.forwardRef<HTMLButtonElement, MobileButtonProps>(
  ({ 
    className, 
    mobileSize = "default",
    desktopSize = "default",
    mobileVariant,
    desktopVariant,
    variant,
    size,
    ...props 
  }, ref) => {
    const isMobile = useIsMobile()
    
    // Determine which size and variant to use
    const currentSize = isMobile ? mobileSize : (size || desktopSize)
    const currentVariant = isMobile ? (mobileVariant || variant) : (desktopVariant || variant)
    
    return (
      <Button
        ref={ref}
        variant={currentVariant}
        size={currentSize}
        className={cn(
          // Mobile-specific optimizations
          isMobile && "touch-manipulation select-none",
          // Responsive text sizing
          isMobile && "text-sm",
          className
        )}
        {...props}
      />
    )
  }
)

MobileButton.displayName = "MobileButton"

export { MobileButton }
