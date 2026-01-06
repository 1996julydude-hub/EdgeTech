import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SectionContainer } from "@/components/section-container"
import { Cog, Gauge, Shield, Workflow, Factory, Package } from "lucide-react"

export default function SolutionsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-accent/5"></div>
        <SectionContainer className="pt-24 pb-16 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-6xl md:text-7xl font-bold mb-8 text-foreground text-balance leading-[1.1] tracking-tight">
              Solving Complex Manufacturing at Scale
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
              Integrated automation and precision engineering for your toughest challenges.
            </p>
          </div>
        </SectionContainer>
      </section>

      {/* Subtle gradient divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>

      {/* Solutions Grid */}
      <SectionContainer background="muted" className="py-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution) => (
            <Link key={solution.slug} href={`/solutions/${solution.slug}`}>
              <Card className="h-full p-10 hover:border-accent transition-all duration-200 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
                <div className="relative z-10">
                  <div className="p-3 bg-accent/10 rounded-lg inline-flex mb-6">
                    <solution.icon className="h-8 w-8 text-accent" />
                  </div>
                  <h2 className="text-2xl font-bold mb-4 text-foreground">{solution.title}</h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">{solution.description}</p>
                  <div className="text-accent font-medium text-sm hover:underline">Explore solution →</div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </SectionContainer>

      {/* CTA */}
      <SectionContainer className="py-24">
        <div className="relative bg-accent text-white rounded-2xl p-16 text-center max-w-3xl mx-auto overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent to-[oklch(0.60_0.18_235)]"></div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Need a Custom Assessment?</h2>
            <p className="text-lg mb-8 text-white/90">Speak with our engineering team.</p>
            <Button asChild size="lg" variant="secondary">
              <Link href="/contact">Request Assessment</Link>
            </Button>
          </div>
        </div>
      </SectionContainer>
    </>
  )
}

const solutions = [
  {
    slug: "precision-automation",
    title: "Precision Automation",
    description: "Automated systems for high-volume manufacturing with 99.8% uptime.",
    icon: Cog,
  },
  {
    slug: "cnc-machining",
    title: "CNC Machining Solutions",
    description: "Micron-level precision for aerospace, medical, and automotive.",
    icon: Gauge,
  },
  {
    slug: "quality-systems",
    title: "Quality & Inspection Systems",
    description: "Real-time traceability and zero-defect manufacturing.",
    icon: Shield,
  },
  {
    slug: "process-optimization",
    title: "Process Optimization",
    description: "Data-driven intelligence to maximize throughput and minimize waste.",
    icon: Workflow,
  },
  {
    slug: "custom-manufacturing",
    title: "Custom Manufacturing",
    description: "Turnkey solutions for specialized industrial processes.",
    icon: Factory,
  },
  {
    slug: "supply-chain",
    title: "Supply Chain Integration",
    description: "Seamless ERP and MES integration for end-to-end visibility.",
    icon: Package,
  },
]
