"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { SectionContainer } from "@/components/section-container"
import { Download, FileText, BookOpen, TrendingUp } from "lucide-react"

export default function ResourcesPage() {
  const [activeFilter, setActiveFilter] = useState<string>("all")

  const filteredResources = activeFilter === "all" ? resources : resources.filter((r) => r.type === activeFilter)

  return (
    <>
      {/* Hero */}
      <SectionContainer>
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-foreground text-balance">Technical Library</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            In-depth technical documentation, case studies, and industry insights for engineering decision-makers.
          </p>
        </div>
      </SectionContainer>

      {/* Filters */}
      <SectionContainer background="muted">
      <div className="flex flex-wrap gap-3 mb-12">
  {filters.map((filter) => {
    const isActive = activeFilter === filter.value

    return (
      <Button
        key={filter.value}
        onClick={() => setActiveFilter(filter.value)}
        className={`
          border rounded-md px-4 py-2 transition-all
          border-transparent
          ${
            isActive
              ? "border-primary bg-primary/10 text-primary hover:bg-primary/10"
              : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
          }
        `}
        variant="ghost"
      >
        {filter.label}
      </Button>
    )
  })}
</div>


        {/* Resources Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((resource, idx) => (
            <Card key={idx} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <resource.icon className="h-6 w-6 text-accent" />
                </div>
                <span className="text-xs font-medium px-3 py-1 bg-muted rounded-full">{resource.typeLabel}</span>
              </div>
              <h3 className="text-xl font-bold mb-2 text-foreground">{resource.title}</h3>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{resource.description}</p>
              <Button asChild variant="outline" className="w-full bg-transparent">
                <a href={resource.downloadUrl} download>
                  <Download className="mr-2 h-4 w-4" />
                  Download {resource.format}
                </a>
              </Button>
            </Card>
          ))}
        </div>
      </SectionContainer>
    </>
  )
}

const filters = [
  { label: "All Resources", value: "all" },
  { label: "Case Studies", value: "case-studies" },
  { label: "White Papers", value: "white-papers" },
  { label: "Technical Guides", value: "technical-guides" },
]

const resources = [
  {
    type: "case-studies",
    typeLabel: "Case Study",
    icon: TrendingUp,
    title: "Aerospace Turbine Component Manufacturing",
    description: "How a Tier 1 aerospace supplier achieved 99.9% quality rate with automated precision machining.",
    format: "PDF",
    downloadUrl: "/downloads/case-study-aerospace.pdf",
  },
  {
    type: "case-studies",
    typeLabel: "Case Study",
    icon: TrendingUp,
    title: "EV Battery Assembly Automation",
    description: "3x throughput increase for automotive OEM through integrated robotics and vision inspection.",
    format: "PDF",
    downloadUrl: "/downloads/case-study-ev-automation.pdf",
  },
  {
    type: "white-papers",
    typeLabel: "White Paper",
    icon: FileText,
    title: "Zero-Defect Manufacturing Framework",
    description: "Comprehensive guide to implementing statistical process control and automated quality systems.",
    format: "PDF",
    downloadUrl: "/downloads/white-paper-zero-defect.pdf",
  },
  {
    type: "white-papers",
    typeLabel: "White Paper",
    icon: FileText,
    title: "ROI Analysis: Precision Automation",
    description: "Financial modeling and payback calculations for automation system investments.",
    format: "PDF",
    downloadUrl: "/downloads/white-paper-roi-automation.pdf",
  },
  {
    type: "technical-guides",
    typeLabel: "Technical Guide",
    icon: BookOpen,
    title: "CNC Machining Best Practices",
    description: "Material-specific cutting strategies and toolpath optimization for exotic alloys.",
    format: "PDF",
    downloadUrl: "/downloads/guide-cnc-machining.pdf",
  },
  {
    type: "technical-guides",
    typeLabel: "Technical Guide",
    icon: BookOpen,
    title: "Vision Inspection System Setup",
    description: "Step-by-step configuration guide for AI-powered quality inspection deployment.",
    format: "PDF",
    downloadUrl: "/downloads/guide-vision-inspection.pdf",
  },
]
