import * as React from "react"
import { cn } from "@/lib/utils"

function SurfaceCard({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="surface-card"
      className={cn(
        "rounded-[20px] border border-[#e5e7f3] bg-[#fafafc] shadow-[0_2px_16px_rgba(15,29,66,0.04)]",
        className
      )}
      {...props}
    />
  )
}

export { SurfaceCard }
