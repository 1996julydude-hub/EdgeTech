import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  title: string
  subtitle?: string
  centered?: boolean
  className?: string
}

export function SectionHeading({ title, subtitle, centered = false, className }: SectionHeadingProps) {
  return (
    <div className={cn(centered && "text-center", "mb-20", className)}>
      <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance tracking-tight">{title}</h2>
      {subtitle && (
        <p className={cn("text-xl text-muted-foreground leading-relaxed max-w-2xl", centered && "mx-auto")}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
