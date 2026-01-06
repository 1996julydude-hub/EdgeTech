import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SectionContainer } from "@/components/section-container"
import { Download, ArrowLeft } from "lucide-react"
import { notFound } from "next/navigation"
import { productsData } from "@/lib/products-data"

export default async function SpecificationsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = productsData.find((p) => p.slug === slug)

  if (!product) {
    notFound()
  }

  return (
    <>
      {/* Back Navigation */}
      <SectionContainer className="pt-24 pb-8">
        <Link href={`/products/${slug}`} className="inline-flex items-center text-accent hover:underline font-medium">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to {product.name}
        </Link>
      </SectionContainer>

      {/* Header */}
      <SectionContainer className="pb-16">
        <div className="max-w-3xl">
          <div className="text-sm text-accent font-medium mb-3 uppercase tracking-wide">Technical Specifications</div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-foreground leading-[1.1] tracking-tight">
            {product.name}
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed mb-8">
            Complete technical specifications and performance characteristics
          </p>
          <div className="flex flex-wrap gap-4">
            <Button variant="outline" size="lg" asChild>
              <a href={`/downloads/${product.slug}-datasheet.pdf`} download>
                <Download className="mr-2 h-4 w-4" />
                Download Full Datasheet
              </a>
            </Button>
            <Button variant="ghost" size="lg" asChild>
              <Link href="/contact">Request Quote</Link>
            </Button>
          </div>
        </div>
      </SectionContainer>

      {/* Technical Specifications */}
      <SectionContainer background="muted" className="py-16">
        <h2 className="text-3xl font-bold mb-10 text-foreground">Detailed Specifications</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {Object.entries(product.specifications).map(([category, specs]) => (
            <Card key={category} className="p-10 hover:border-accent/50 transition-colors duration-200">
              <h3 className="text-xl font-bold mb-6 text-foreground capitalize border-b border-border pb-3">
                {category}
              </h3>
              <dl className="space-y-4">
                {Object.entries(specs as Record<string, string>).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex justify-between pb-3 border-b border-border/50 last:border-0 last:pb-0"
                  >
                    <dt className="text-muted-foreground font-medium">{key}</dt>
                    <dd className="text-foreground font-semibold text-right max-w-[60%]">{value}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          ))}
        </div>
      </SectionContainer>

      {/* Applications */}
      {product.applications && (
        <SectionContainer className="py-16">
          <h2 className="text-3xl font-bold mb-10 text-foreground">Industry Applications</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {product.applications.map((app, index) => (
              <Card key={index} className="p-8 hover:border-accent/50 transition-colors duration-200">
                <h3 className="font-semibold text-lg mb-3 text-foreground">{app.industry}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{app.useCase}</p>
              </Card>
            ))}
          </div>
        </SectionContainer>
      )}

      {/* CTA */}
      <SectionContainer background="muted" className="py-16">
        <Card className="p-12 text-center">
          <h2 className="text-3xl font-bold mb-4 text-foreground">Need Custom Configuration?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our engineering team can customize specifications to meet your exact requirements.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href={`/downloads/${product.slug}-datasheet.pdf`} download>
                <Download className="mr-2 h-4 w-4" />
                Download Datasheet
              </a>
            </Button>
          </div>
        </Card>
      </SectionContainer>
    </>
  )
}

export async function generateStaticParams() {
  return productsData.map((product) => ({
    slug: product.slug,
  }))
}
