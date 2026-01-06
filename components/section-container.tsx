import type React from "react"
import { cn } from "@/lib/utils"

interface SectionContainerProps {
  children: React.ReactNode
  className?: string
  background?: "white" | "muted"
}

export function SectionContainer({ children, className, background = "white" }: SectionContainerProps) {
  return (
    <section className={cn("py-20 md:py-28", background === "muted" && "bg-muted", className)}>
      <div className="container mx-auto px-6">{children}</div>
    </section>
  )
}
