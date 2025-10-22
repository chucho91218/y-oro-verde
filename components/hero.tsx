import { Button } from "@/components/ui/button"
import { siteContent } from "@/lib/content"
import { ArrowRight } from "lucide-react"

export function Hero() {
  const mlUrl = `${siteContent.mercadoLibre.url}?${siteContent.mercadoLibre.utmParams}`

  return (
    <section
      className="relative flex items-center justify-start bg-center bg-no-repeat overflow-hidden
                 min-h-[55vh] md:min-h-[50vh] lg:min-h-[50vh]"
      style={{
        backgroundImage: "url('/images/portad.png')", // 
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay sutil */}
      <div className="absolute inset-0 bg-black/25" />

      {/* Contenido */}
      <div className="relative z-10 container mx-auto px-4 md:px-6 py-12 md:py-16 lg:py-20">
        <div className="max-w-2xl space-y-6">
          {/* Título con más contraste */}
          <h1 className="font-serif text-4xl font-bold leading-tight text-white drop-shadow-lg md:text-5xl">
            {siteContent.hero.title}
          </h1>

          
          <p className="text-lg text-gray-200 md:text-xl">
            {siteContent.hero.subtitle}
          </p>

          
          <Button
            asChild
            size="lg"
            className="rounded-full bg-primary hover:bg-primary/90 text-white text-base font-semibold flex items-center gap-2 px-7 py-3 shadow-md hover:shadow-lg transition-all"
          >
            <a href={mlUrl} target="_blank" rel="noopener noreferrer">
              <span>{siteContent.hero.ctaText}</span>
              <ArrowRight className="h-5 w-5 inline-block" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
