import { Card } from "@/components/ui/card"
import { SectionContainer } from "@/components/section-container"
import { SectionHeading } from "@/components/section-heading"
import { Leaf, Droplets, Zap, Recycle, Sun, Wind } from "lucide-react"

export default function SustainabilityPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-[oklch(0.7_0.08_160)]/10"></div>
        <SectionContainer className="relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-foreground text-balance">
              Net-Zero Manufacturing for a Sustainable Future
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              IGBC Platinum certified facility operating at net-zero emissions with industry-leading resource
              efficiency.
            </p>
          </div>
        </SectionContainer>
      </section>

      {/* Subtle green gradient divider for sustainability context */}
      <div className="h-px bg-gradient-to-r from-transparent via-[oklch(0.7_0.08_160)]/30 to-transparent"></div>

      {/* Key Achievements */}
      <SectionContainer background="muted">
        <div className="grid md:grid-cols-3 gap-10">
          {achievements.map((item, idx) => (
            <Card key={idx} className="p-8 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.7_0.08_160)]/5 to-transparent"></div>
              <div className="relative z-10">
                <div className="inline-flex p-4 bg-accent/10 rounded-full mb-6">
                  <item.icon className="h-8 w-8 text-accent" />
                </div>
                <div className="text-3xl font-bold text-accent mb-2">{item.metric}</div>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </SectionContainer>

      {/* Subtle gradient divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>

      {/* Our Approach */}
      <SectionContainer>
        <SectionHeading title="Integrated Sustainability Framework" centered />
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {initiatives.map((initiative, idx) => (
            <Card key={idx} className="p-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="p-3 bg-accent/10 rounded-lg">
                    <initiative.icon className="h-6 w-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-3 text-foreground">{initiative.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{initiative.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </SectionContainer>

      {/* Subtle gradient divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>

      {/* Certifications */}
      <SectionContainer background="muted">
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeading title="Recognized Excellence" centered />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {certifications.map((cert, idx) => (
              <Card key={idx} className="p-6">
                <div className="text-2xl font-bold text-accent mb-2">{cert.name}</div>
                <p className="text-sm text-muted-foreground">{cert.category}</p>
              </Card>
            ))}
          </div>
        </div>
      </SectionContainer>

      {/* Subtle gradient divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>

      {/* Impact Metrics */}
      <SectionContainer>
        <div className="max-w-4xl mx-auto">
          <SectionHeading title="Measurable Environmental Impact" centered />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
            {impactMetrics.map((metric, idx) => (
              <div key={idx}>
                <div className="text-4xl font-bold text-accent mb-2">{metric.value}</div>
                <p className="text-sm text-muted-foreground">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionContainer>
    </>
  )
}

const achievements = [
  {
    icon: Leaf,
    metric: "Net-Zero",
    description: "Carbon neutral operations since 2022",
  },
  {
    icon: Sun,
    metric: "IGBC Platinum",
    description: "India's highest green building certification",
  },
  {
    icon: Recycle,
    metric: "98%",
    description: "Waste recycled or repurposed",
  },
]

const initiatives = [
  {
    icon: Zap,
    title: "Renewable Energy",
    description:
      "100% renewable energy powered facility with on-site solar generation and battery storage for continuous clean operation.",
  },
  {
    icon: Droplets,
    title: "Water Conservation",
    description:
      "Closed-loop water recycling systems and rainwater harvesting achieving 80% reduction in water consumption.",
  },
  {
    icon: Wind,
    title: "Clean Air Technology",
    description:
      "Advanced filtration and zero-emission equipment ensuring air quality standards exceed regulatory requirements.",
  },
  {
    icon: Recycle,
    title: "Circular Manufacturing",
    description:
      "Material optimization and recycling programs that divert 98% of waste from landfills while reducing material costs.",
  },
]

const certifications = [
  { name: "IGBC Platinum", category: "Sustainability" },
  { name: "ISO 14001", category: "Environmental" },
  { name: "ISO 50001", category: "Energy Management" },
  { name: "LEED Gold", category: "Green Building" },
]

const impactMetrics = [
  { value: "100%", label: "Renewable energy" },
  { value: "80%", label: "Water reduction" },
  { value: "98%", label: "Waste recycled" },
  { value: "50%", label: "Carbon reduction" },
]
