import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { siteContent } from "@/lib/content"
import Image from "next/image"
export function Product() {
  const mlUrl = `${siteContent.mercadoLibre.url}?${siteContent.mercadoLibre.utmParams}`

  return (
    <section id="producto" className="bg-secondary/20 py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Product Image */}
          <div className="relative aspect-square overflow-hidden rounded-2xl">
            <Image
  src="/mate-argentino-con-yerba-en-mesa-de-madera-natural.jpg"
  alt="Yerba Mate Tradicional"
  width={800}
  height={600}
  className="h-full w-full object-cover"
/>
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center space-y-6">
            <div className="space-y-4">
              <h2 className="font-serif text-3xl font-bold text-balance text-foreground md:text-4xl">Nuestra Yerba</h2>
              <p className="text-lg leading-relaxed text-pretty text-muted-foreground">
                {siteContent.product.description}
              </p>
            </div>

            {/* Presentations */}
            <div className="space-y-4">
              <h3 className="font-serif text-xl font-semibold text-foreground">Presentaciones</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {siteContent.product.presentations.map((presentation, index) => (
                  <Card key={index} className="border-border/50">
                    <CardContent className="p-6">
                      <h4 className="mb-2 font-semibold text-foreground">{presentation.name}</h4>
                      <p className="mb-1 text-sm text-muted-foreground">{presentation.size}</p>
                      <p className="text-sm font-medium text-primary">{presentation.price}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <Button asChild size="lg" className="w-full rounded-full bg-primary hover:bg-primary/90 sm:w-auto">
              <a href={mlUrl} target="_blank" rel="noopener noreferrer">
                Ver en Mercado Libre
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
