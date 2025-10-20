import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
  size?: "sm" | "md" | "lg"
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, asChild = false, size = "md", ...props }, ref) => {
   const Comp = (asChild ? "span" : "button") as React.ElementType


    const sizeClasses =
      size === "sm"
        ? "h-8 px-3 text-sm"
        : size === "lg"
        ? "h-12 px-6 text-base"
        : "h-9 px-4 text-sm"

    return (
      <Comp
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90",
          sizeClasses,
          className
        )}
        {...props}
      />
    )
  }
)

Button.displayName = "Button"
