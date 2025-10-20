import { Button } from "@/components/ui/button"
import { siteContent } from "@/lib/content"
import { ArrowRight } from "lucide-react"
import Image from "next/image"
export function Hero() {
  const mlUrl = `${siteContent.mercadoLibre.url}?${siteContent.mercadoLibre.utmParams}`

  return (
    <section className="relative overflow-hidden bg-secondary/30">
      <div className="container mx-auto px-4 py-16 md:px-6 md:py-24 lg:py-32">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Text Content */}
          <div className="flex flex-col justify-center space-y-6">
            <div className="space-y-4">
              <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-balance text-foreground md:text-5xl lg:text-6xl">
                {siteContent.hero.title}
              </h1>
              <p className="text-lg text-pretty text-muted-foreground md:text-xl">{siteContent.hero.subtitle}</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="rounded-full bg-primary text-base hover:bg-primary/90">
                <a href={mlUrl} target="_blank" rel="noopener noreferrer">
                  {siteContent.hero.ctaText}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative aspect-square overflow-hidden rounded-2xl lg:aspect-auto lg:h-[600px]">
            <Image
  src="/mate-argentino-con-yerba-en-mesa-de-madera-natural.jpg"
  alt="Yerba Mate Tradicional"
  width={800}
  height={600}
  className="h-full w-full object-cover"
/>
          </div>
        </div>
      </div>
    </section>
  )
}
