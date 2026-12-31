import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

const circleArrowVariants = cva(
  "inline-flex size-11 shrink-0 items-center justify-center rounded-full",
  {
    variants: {
      tone: {
        outline:
          "border border-[#e5e9f4] bg-white text-[#0b1434] shadow-[0_2px_8px_rgba(15,29,66,0.07)]",
        primary:
          "bg-white text-[#1d5cf0] shadow-[0_6px_16px_rgba(8,30,100,0.18)]",
      },
    },
    defaultVariants: {
      tone: "outline",
    },
  }
)

type CircleArrowProps = React.ComponentProps<"button"> &
  VariantProps<typeof circleArrowVariants> & {
    label: string
  }

function CircleArrow({
  className,
  tone,
  label,
  ...props
}: CircleArrowProps) {
  return (
    <button
      type="button"
      aria-label={label}
      data-slot="circle-arrow"
      className={cn(circleArrowVariants({ tone }), className)}
      {...props}
    >
      <ArrowRight className="size-[18px]" strokeWidth={2.2} />
    </button>
  )
}

export { CircleArrow, circleArrowVariants }
