import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const iconTileVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-full [&_svg]:shrink-0",
  {
    variants: {
      tone: {
        success: "bg-[#e5f4ec] text-[#22a45d]",
        accent: "bg-[#e9e6fc] text-[#6a4fd8]",
        primary: "bg-muted text-primary",
        neutral: "bg-muted text-foreground",
      },
      size: {
        md: "size-[70px]",
        sm: "size-12",
      },
    },
    defaultVariants: {
      tone: "primary",
      size: "md",
    },
  }
)

function IconTile({
  className,
  tone,
  size,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof iconTileVariants>) {
  return (
    <span
      data-slot="icon-tile"
      className={cn(iconTileVariants({ tone, size }), className)}
      {...props}
    />
  )
}

export { IconTile, iconTileVariants }
