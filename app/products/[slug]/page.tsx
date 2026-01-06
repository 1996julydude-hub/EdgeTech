import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SectionContainer } from "@/components/section-container"
import { Download, ArrowLeft, CheckCircle2 } from "lucide-react"
import { notFound } from "next/navigation"
import { productsData } from "@/lib/products-data"

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = productsData.find((p) => p.slug === slug)

  if (!product) {
    notFound()
  }

  return (
    <>
      {/* Back Navigation */}
      <SectionContainer className="pt-24 pb-8">
        <Link href="/products" className="inline-flex items-center text-accent hover:underline font-medium">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Products
        </Link>
      </SectionContainer>

      {/* Product Hero */}
      <SectionContainer className="pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="text-sm text-accent font-medium mb-3 uppercase tracking-wide">{product.category}</div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-foreground leading-[1.1] tracking-tight">
              {product.name}
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">{product.description}</p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" asChild>
                <Link href={`/products/${slug}/specifications`}>View Full Specifications</Link>
              </Button>
              <Button variant="outline" size="lg">
                Request Quote
              </Button>
              <Button variant="ghost" size="lg" asChild>
                <a href={`/downloads/${product.slug}-datasheet.pdf`} download>
                  <Download className="mr-2 h-4 w-4" />
                  Datasheet
                </a>
              </Button>
            </div>
          </div>
          <div className="h-96 bg-muted/50 rounded-lg relative overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url('/product-${product.slug}.jpg')`,
              }}
            ></div>
          </div>
        </div>
      </SectionContainer>

      {/* Key Features */}
      <SectionContainer background="muted" className="py-16">
        <h2 className="text-3xl font-bold mb-10 text-foreground">Key Features</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {product.features.map((feature, index) => (
            <div key={index} className="flex gap-4">
              <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionContainer>

      {/* CTA */}
      <SectionContainer className="py-16">
        <Card className="p-12 text-center">
          <h2 className="text-3xl font-bold mb-4 text-foreground">Ready to Discuss Your Requirements?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our engineering team will work with you to configure the optimal solution for your application.
          </p>
          <Button size="lg" asChild>
            <Link href="/contact">Contact Engineering</Link>
          </Button>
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
