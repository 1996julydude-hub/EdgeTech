import { Card } from "@/components/ui/card"
import { SectionContainer } from "@/components/section-container"
import { SectionHeading } from "@/components/section-heading"
import { Award, Target, Zap } from "lucide-react"

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <SectionContainer className="pt-24 pb-16">
        <div className="max-w-3xl">
          <h1 className="text-6xl md:text-7xl font-bold mb-8 text-foreground text-balance leading-[1.1] tracking-tight">
            Engineering Excellence Since 1994
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
            Three decades serving Fortune 500 enterprises across aerospace, automotive, medical, and industrial sectors.
          </p>
        </div>
      </SectionContainer>

      {/* Story */}
      <SectionContainer background="muted" className="py-24">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-foreground tracking-tight">
              Built on Precision, Driven by Innovation
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Founded by aerospace engineers in 1994, Edgetech delivers micron-level precision at industrial scale.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Today, our solutions power production lines across 15 countries in industries where quality is
              non-negotiable.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We remain engineer-led, quality-obsessed, and committed to solving the hardest problems.
            </p>
          </div>
          <div className="h-[500px] bg-muted rounded-lg relative overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url('/about-facility.jpg')`,
              }}
            ></div>
          </div>
        </div>
      </SectionContainer>

      {/* E3 Philosophy */}
      <SectionContainer className="py-24">
        <SectionHeading title="The E3 Philosophy" centered />
        <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          {philosophy.map((item, idx) => (
            <Card key={idx} className="p-10 text-center">
              <div className="inline-flex p-4 bg-accent/10 rounded-full mb-6">
                <item.icon className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-5 text-foreground">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.description}</p>
            </Card>
          ))}
        </div>
      </SectionContainer>

      {/* Manufacturing Facility */}
      <SectionContainer background="muted" className="py-24">
        <div className="max-w-4xl mx-auto">
          <SectionHeading
            title="Infrastructure Built for Scale"
            subtitle="IGBC Platinum certified facility delivering precision."
            centered
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {facilityMetrics.map((metric, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl font-bold text-accent mb-3 tracking-tight">{metric.value}</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wide">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </SectionContainer>

      {/* Global Reach */}
      <SectionContainer className="py-24">
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeading title="Global Presence, Local Support" subtitle="24/7 engineering support." centered />
          <div className="grid sm:grid-cols-3 gap-12">
            <div>
              <div className="text-5xl font-bold text-accent mb-4 tracking-tight">200+</div>
              <p className="text-muted-foreground">Active Installations</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-accent mb-4 tracking-tight">15</div>
              <p className="text-muted-foreground">Countries Served</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-accent mb-4 tracking-tight">24/7</div>
              <p className="text-muted-foreground">Engineering Support</p>
            </div>
          </div>
        </div>
      </SectionContainer>
    </>
  )
}

const philosophy = [
  {
    icon: Target,
    title: "Engineering-Led",
    description: "Solutions designed by engineers who understand production challenges.",
  },
  {
    icon: Award,
    title: "Excellence-Driven",
    description: "Obsessive quality from design through deployment and support.",
  },
  {
    icon: Zap,
    title: "Efficiency-Focused",
    description: "Measurable ROI through operational excellence.",
  },
]

const facilityMetrics = [
  { value: "250,000", label: "sq ft facility" },
  { value: "IGBC Platinum", label: "Sustainability certified" },
  { value: "ISO 9001", label: "Quality certified" },
  { value: "AS9100", label: "Aerospace certified" },
]
