import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SectionContainer } from "@/components/section-container"
import { SectionHeading } from "@/components/section-heading"
import { CheckCircle2, Cog, Gauge, Shield, TrendingUp, Zap } from "lucide-react"
import { ClientLogos } from "@/components/client-logos"

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-primary text-white py-40 md:py-52 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-[oklch(0.22_0.1_252)]"></div>
        <div className="absolute inset-0 bg-[url('/industrial-factory-floor.jpg')] bg-cover bg-center opacity-10"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-6xl md:text-7xl font-bold mb-6 text-balance leading-[1.05] tracking-tighter">
              Reducing Downtime While Exceeding Compliance
            </h1>
            <p className="text-xl md:text-2xl mb-12 text-white/90 leading-relaxed max-w-xl">
              Precision automation trusted by Fortune 500 manufacturers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" variant="secondary" className="text-lg">
                <Link href="/contact">Request Assessment</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="ghost"
                className="text-lg text-white hover:bg-white/10 border-white/20"
              >
                <Link href="/solutions">View Solutions</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quantitative Proof Section */}
      <SectionContainer className="py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 max-w-5xl mx-auto text-center">
          {metrics.map((metric, idx) => (
            <div key={idx}>
              <div className="text-5xl md:text-6xl font-bold text-accent mb-3 tracking-tight">{metric.value}</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wide">{metric.label}</div>
            </div>
          ))}
        </div>
      </SectionContainer>

      {/* Subtle gradient divider between major sections */}
      <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>

      {/* Featured Solutions */}
      <SectionContainer className="pt-32 pb-32">
        <SectionHeading
          title="Solving Critical Manufacturing Challenges"
          subtitle="Proven systems engineered for measurable results."
          centered
        />
        <div className="grid md:grid-cols-3 gap-8">
          {solutions.map((solution) => (
            <Link key={solution.slug} href={`/solutions/${solution.slug}`}>
              {/* Subtle gradient background to solution cards */}
              <Card className="h-full p-10 hover:border-accent transition-colors duration-150 border-border relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div className="p-3 bg-accent/10 rounded-lg">
                      <solution.icon className="h-7 w-7 text-accent" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">{solution.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{solution.problem}</p>
                  <div className="text-accent font-medium text-sm">Learn more →</div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </SectionContainer>

      {/* Subtle gradient divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>

      {/* Why Edgetech */}
      <SectionContainer background="muted" className="py-32">
        <SectionHeading
          title="Engineered for Demanding Environments"
          subtitle="Three decades delivering measurable operational impact."
          centered
        />
        <div className="grid md:grid-cols-3 gap-12">
          {advantages.map((advantage, idx) => (
            <div key={idx} className="text-center">
              <div className="inline-flex p-4 bg-background rounded-full mb-6">
                <advantage.icon className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">{advantage.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{advantage.description}</p>
            </div>
          ))}
        </div>
      </SectionContainer>

      {/* Subtle gradient divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>

      {/* Case Studies Preview */}
      <SectionContainer className="py-32">
        <SectionHeading title="Proven Results Across Industries" centered />
        <div className="grid md:grid-cols-2 gap-10 mb-14">
          {caseStudies.map((study, idx) => (
            <Card key={idx} className="overflow-hidden hover:border-accent transition-colors duration-150">
              <div className="h-52 bg-muted relative overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('/--study-industry--manufacturing.jpg')`,
                  }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
              </div>
              <div className="p-10">
                <div className="text-sm text-accent font-medium mb-2 uppercase tracking-wide">{study.industry}</div>
                <h3 className="text-2xl font-bold mb-6 text-foreground">{study.title}</h3>
                <div className="grid grid-cols-3 gap-6 mb-8">
                  {study.metrics.map((metric, i) => (
                    <div key={i}>
                      <div className="text-3xl font-bold text-accent mb-2 tracking-tight">{metric.value}</div>
                      <div className="text-sm text-muted-foreground">{metric.label}</div>
                    </div>
                  ))}
                </div>
                <Link
                  href={`/resources?case=${study.slug}`}
                  className="text-accent font-medium text-sm hover:underline"
                >
                  Read Case Study →
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </SectionContainer>

      {/* Subtle gradient divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>

      {/* Testimonials Section */}
      <SectionContainer background="muted" className="py-32">
        <SectionHeading title="Engineering Leaders Trust Edgetech" centered />
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, idx) => (
            <Card key={idx} className="p-10 border-border bg-background">
              <p className="text-lg text-foreground mb-8 leading-relaxed">"{testimonial.quote}"</p>
              <div className="text-sm text-muted-foreground">
                <div className="font-medium text-foreground mb-1">{testimonial.name}</div>
                <div>{testimonial.role}</div>
                <div>{testimonial.company}</div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-24 pt-16 border-t border-border max-w-6xl mx-auto">
          <p className="text-center text-sm text-muted-foreground uppercase tracking-wide mb-12">
            Trusted by leading pharmaceutical and industrial manufacturers
          </p>
          <ClientLogos />
        </div>
      </SectionContainer>

      {/* Subtle gradient divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>

      {/* CTA Section */}
      <SectionContainer background="muted" className="py-32">
        {/* Subtle gradient to CTA card for depth */}
        <div className="relative bg-primary text-white rounded-2xl p-16 md:p-20 text-center max-w-4xl mx-auto overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary to-[oklch(0.22_0.1_252)]"></div>
          <div className="relative z-10">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-balance tracking-tight">
              Reduce Operating Costs by 40%
            </h2>
            <p className="text-xl mb-10 text-white/90 max-w-2xl mx-auto">
              Our engineering team will assess your production challenges.
            </p>
            <Button asChild size="lg" variant="secondary" className="text-lg">
              <Link href="/contact">Request Assessment</Link>
            </Button>
          </div>
        </div>
      </SectionContainer>
    </>
  )
}

const metrics = [
  { value: "30+", label: "Years Experience" },
  { value: "200+", label: "Projects Delivered" },
  { value: "40%", label: "Avg Efficiency Gain" },
  { value: "15", label: "Countries Served" },
]

const solutions = [
  {
    slug: "precision-automation",
    title: "Precision Automation",
    problem: "Eliminate production bottlenecks with 99.8% uptime systems.",
    icon: Cog,
  },
  {
    slug: "cnc-machining",
    title: "CNC Machining",
    problem: "Achieve micron-level accuracy for aerospace and medical.",
    icon: Gauge,
  },
  {
    slug: "quality-systems",
    title: "Quality Systems",
    problem: "Zero-defect manufacturing with integrated traceability.",
    icon: Shield,
  },
]

const advantages = [
  {
    icon: CheckCircle2,
    title: "Proven at Scale",
    description: "200+ facilities across 15 countries.",
  },
  {
    icon: Zap,
    title: "Rapid Integration",
    description: "Production-ready with minimal downtime.",
  },
  {
    icon: TrendingUp,
    title: "Measurable ROI",
    description: "40% efficiency improvement within 12 months.",
  },
]

const caseStudies = [
  {
    slug: "aerospace-precision",
    industry: "Aerospace",
    title: "Turbine Component Manufacturing for Global OEM",
    metrics: [
      { value: "99.9%", label: "Quality Rate" },
      { value: "35%", label: "Cycle Reduction" },
      { value: "50%", label: "Cost Savings" },
    ],
  },
  {
    slug: "automotive-automation",
    industry: "Automotive",
    title: "Automated Assembly Line for EV Manufacturer",
    metrics: [
      { value: "3x", label: "Throughput" },
      { value: "60%", label: "Labor Reduction" },
      { value: "18mo", label: "Payback Period" },
    ],
  },
]

const testimonials = [
  {
    quote: "Achieved ISO 13485 compliance while reducing cycle time by 28%.",
    name: "Sarah Chen",
    role: "Engineering Director",
    company: "Medical Device Manufacturer",
  },
  {
    quote: "Edgetech's automation system delivered 99.7% uptime across three production lines.",
    name: "Michael Torres",
    role: "Operations Manager",
    company: "Aerospace Components Supplier",
  },
  {
    quote: "Integrated quality inspection cut defect rates from 3% to 0.2% within six months.",
    name: "David Krauss",
    role: "Plant Engineering Head",
    company: "Automotive Tier 1 Supplier",
  },
]
