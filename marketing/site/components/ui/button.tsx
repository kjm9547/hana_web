import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

// shadcn Button을 Hana에 맞춘 것 (앱 app/src/ui/button.tsx와 같은 생각): 굵은 글씨, 넉넉한 모서리, 누르면 살짝 작아진다.
// 파란 면 위에서는 white(주요)·glass(보조), 흰 바탕에서는 default(파랑)·secondary(회색)·dark(검정)
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 font-semibold whitespace-nowrap transition-[color,background-color,transform] duration-200 ease-expo outline-none active:scale-[.97] focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:bg-grey-200 disabled:text-grey-500 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary-strong",
        secondary: "bg-grey-100 text-grey-900 hover:bg-grey-200",
        dark: "bg-grey-900 text-white hover:bg-grey-900/90",
        white: "bg-white text-primary hover:bg-white/90",
        glass: "bg-white/16 text-white hover:bg-white/24",
        destructive: "bg-destructive text-white hover:bg-destructive/90",
        ghost: "hover:bg-grey-100",
        link: "h-auto p-0 underline underline-offset-4 active:scale-100",
      },
      size: {
        default: "h-11 rounded-xl px-5 text-[15px]",
        sm: "h-9 rounded-full px-4 text-sm",
        lg: "h-14 rounded-2xl px-6 text-base",
        icon: "size-[60px] rounded-full [&_svg:not([class*='size-'])]:size-[22px]",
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
