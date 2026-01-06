import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SectionContainer } from "@/components/section-container"
import { Download } from "lucide-react"

export default function ProductsPage() {
  return (
    <>
      {/* Hero */}
      <SectionContainer className="pt-24 pb-16">
        <div className="max-w-3xl">
          <h1 className="text-6xl md:text-7xl font-bold mb-8 text-foreground text-balance leading-[1.1] tracking-tight">
            Engineered Systems Built for Demanding Environments
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
            Precision equipment backed by 30 years of expertise and global support.
          </p>
        </div>
      </SectionContainer>

      {/* Products Grid */}
      <SectionContainer background="muted" className="py-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Card key={product.slug} className="overflow-hidden">
              <div className="h-52 bg-muted/50 relative">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('/product-${product.slug}.jpg')`,
                  }}
                ></div>
              </div>
              <div className="p-10">
                <div className="text-sm text-accent font-medium mb-2 uppercase tracking-wide">{product.category}</div>
                <h2 className="text-2xl font-bold mb-4 text-foreground">{product.name}</h2>
                <p className="text-muted-foreground leading-relaxed mb-8">{product.description}</p>
                <div className="space-y-3">
                  <Button asChild className="w-full">
                    <Link href={`/products/${product.slug}`}>View Specifications</Link>
                  </Button>
                  <a
                    href={`/downloads/${product.slug}-datasheet.pdf`}
                    download
                    className="flex items-center justify-center text-sm text-accent hover:underline font-medium"
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Download Datasheet
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </SectionContainer>
    </>
  )
}

const products = [
  {
    slug: "edgeauto-pro",
    name: "EdgeAuto Pro Series",
    category: "Automation Systems",
    description: "Modular automation with 99.8% uptime for high-volume production.",
  },
  {
    slug: "precisionmill",
    name: "PrecisionMill CNC",
    category: "CNC Machining",
    description: "5-axis machining delivering ±2μm tolerance for aerospace.",
  },
  {
    slug: "visionpro",
    name: "VisionPro Inspection",
    category: "Quality Systems",
    description: "AI-powered vision inspection with 99.97% defect detection.",
  },
  {
    slug: "smartinspect",
    name: "SmartInspect System",
    category: "Quality Systems",
    description: "Real-time dimensional measurement with automated SPC.",
  },
  {
    slug: "metrocheck",
    name: "MetroCheck CMM",
    category: "Measurement",
    description: "Sub-micron validation and certification.",
  },
  {
    slug: "tracelink",
    name: "TraceLink Platform",
    category: "Software",
    description: "Complete genealogy tracking from raw material to finished product.",
  },
]
