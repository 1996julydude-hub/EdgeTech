import Link from "next/link"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SectionContainer } from "@/components/section-container"
import { ArrowRight, CheckCircle2 } from "lucide-react"

const solutions = {
  "precision-automation": {
    title: "Precision Automation",
    challenge: "Manual processes create production bottlenecks, quality inconsistencies, and safety risks.",
    description:
      "Our precision automation systems eliminate human error while maximizing throughput. Deployed across 200+ facilities worldwide, these systems achieve 99.8% uptime with full traceability.",
    howWesolve: [
      "Automated material handling with zero-touch processing",
      "Real-time quality inspection at every production stage",
      "Predictive maintenance to prevent unexpected downtime",
      "Integration with existing ERP and MES systems",
    ],
    outcomes: [
      { metric: "40%", label: "Increase in throughput" },
      { metric: "99.8%", label: "System uptime" },
      { metric: "60%", label: "Reduction in defects" },
      { metric: "18 months", label: "Average payback period" },
    ],
    relatedProducts: [
      { name: "EdgeAuto Pro Series", link: "/products/edgeauto-pro" },
      { name: "SmartInspect Vision System", link: "/products/smartinspect" },
    ],
  },
  "cnc-machining": {
    title: "CNC Machining Solutions",
    challenge:
      "Aerospace and medical components require micron-level precision that traditional machining cannot deliver.",
    description:
      "Our advanced CNC solutions deliver sub-micron accuracy for the most demanding applications. From titanium aerospace components to surgical instruments, we provide repeatable precision at scale.",
    howWesolve: [
      "5-axis machining with adaptive toolpath optimization",
      "In-process measurement and automatic correction",
      "Material-specific cutting strategies for exotic alloys",
      "Complete quality documentation for AS9100 and ISO 13485 compliance",
    ],
    outcomes: [
      { metric: "±2μm", label: "Tolerance capability" },
      { metric: "0.4μm", label: "Surface finish (Ra)" },
      { metric: "100%", label: "First-time quality" },
      { metric: "35%", label: "Faster cycle times" },
    ],
    relatedProducts: [
      { name: "PrecisionMill CNC Series", link: "/products/precisionmill" },
      { name: "MetroCheck CMM Systems", link: "/products/metrocheck" },
    ],
  },
  "quality-systems": {
    title: "Quality & Inspection Systems",
    challenge: "Manual inspection is slow, subjective, and cannot provide 100% coverage for high-volume production.",
    description:
      "Automated vision-based inspection combined with statistical process control delivers zero-defect manufacturing with complete traceability from raw material to finished product.",
    howWesolve: [
      "AI-powered vision systems for 100% inspection coverage",
      "Real-time SPC with automatic process adjustment",
      "Complete genealogy tracking for regulatory compliance",
      "Integration with quality management systems",
    ],
    outcomes: [
      { metric: "100%", label: "Inspection coverage" },
      { metric: "99.97%", label: "Defect detection rate" },
      { metric: "10x", label: "Faster than manual" },
      { metric: "Zero", label: "Escaped defects" },
    ],
    relatedProducts: [
      { name: "VisionPro Inspection Suite", link: "/products/visionpro" },
      { name: "TraceLink Quality Platform", link: "/products/tracelink" },
    ],
  },
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{
    slug: string
  }>
}) {
  const { slug } = await params
  const solution = solutions[slug as keyof typeof solutions]

  if (!solution) {
    notFound()
  }

  return (
    <>
      {/* Hero */}
      <SectionContainer>
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-foreground text-balance">{solution.title}</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">{solution.description}</p>
        </div>
      </SectionContainer>

      {/* Challenge */}
      <SectionContainer background="muted">
        <div className="max-w-4xl">
          <h2 className="text-sm font-semibold text-accent mb-4 uppercase tracking-wide">The Challenge</h2>
          <p className="text-2xl md:text-3xl font-bold text-foreground leading-relaxed text-balance">
            {solution.challenge}
          </p>
        </div>
      </SectionContainer>

      {/* How We Solve It */}
      <SectionContainer>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-foreground">How Edgetech Solves It</h2>
          <div className="space-y-6">
            {solution.howWesolve.map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="h-8 w-8 rounded-full bg-accent/10 flex items-center justify-center">
                    <CheckCircle2 className="h-5 w-5 text-accent" />
                  </div>
                </div>
                <p className="text-lg text-muted-foreground pt-1">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionContainer>

      {/* Outcomes */}
      <SectionContainer background="muted">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-foreground text-center">Measurable Outcomes</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {solution.outcomes.map((outcome, idx) => (
              <Card key={idx} className="p-6 text-center">
                <div className="text-4xl font-bold text-accent mb-2">{outcome.metric}</div>
                <div className="text-sm text-muted-foreground">{outcome.label}</div>
              </Card>
            ))}
          </div>
        </div>
      </SectionContainer>

      {/* Related Products */}
      <SectionContainer>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-foreground">Products That Power This Solution</h2>
          <div className="grid md:grid-cols-2 gap-6 mb-10">
            {solution.relatedProducts.map((product, idx) => (
              <Link key={idx} href={product.link}>
                <Card className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-foreground">{product.name}</h3>
                    <ArrowRight className="h-5 w-5 text-accent" />
                  </div>
                </Card>
              </Link>
            ))}
          </div>
          <Button asChild size="lg">
            <Link href="/contact">Request Solution Assessment</Link>
          </Button>
        </div>
      </SectionContainer>
    </>
  )
}

export async function generateStaticParams() {
  return Object.keys(solutions).map((slug) => ({
    slug,
  }))
}
