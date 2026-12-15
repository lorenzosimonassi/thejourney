import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-2xl border-2 border-transparent text-base font-bold uppercase tracking-[0.8px] whitespace-nowrap transition-[transform,box-shadow,background-color] outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        // A "borda 3D" embaixo é a sombra chapada; ao apertar, o botão desce até ela.
        default:
          "bg-ink text-paper shadow-[0_4px_0_var(--tj-mid)] hover:bg-ink/85 active:translate-y-1 active:shadow-none",
        go: "bg-owl text-on-owl shadow-[0_4px_0_var(--tj-owl-pressed)] hover:bg-owl/85 active:translate-y-1 active:shadow-none",
        outline:
          "border-hairline bg-background shadow-[0_4px_0_var(--tj-hairline)] hover:bg-surface active:translate-y-1 active:shadow-none aria-expanded:bg-surface",
        secondary: "bg-surface text-ink hover:bg-hairline aria-expanded:bg-hairline",
        ghost: "hover:bg-surface aria-expanded:bg-surface",
        destructive:
          "bg-ink text-paper shadow-[0_4px_0_var(--tj-mid)] hover:bg-ink/85 active:translate-y-1 active:shadow-none",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 gap-2 px-5",
        xs: "h-8 gap-1 rounded-xl px-3 text-xs",
        sm: "h-11 gap-1.5 px-4 text-sm",
        lg: "h-14 gap-2.5 px-6 text-lg",
        icon: "size-12",
        "icon-xs": "size-8 rounded-xl",
        "icon-sm": "size-11",
        "icon-lg": "size-14",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
