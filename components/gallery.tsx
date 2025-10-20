import { siteContent } from "@/lib/content"

export function Gallery() {
  const images = siteContent.gallery?.images || []

  return (
    <section id="galeria" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        {/* Título */}
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl font-bold text-balance text-foreground md:text-4xl">
            {siteContent.gallery.title}
          </h2>
        </div>

        {/* Imágenes */}
        {images.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-3">
            {images.map((image, index) => (
              <div
                key={index}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-sm ring-1 ring-border/10"
              >
                <img
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt || "Imagen de galería"}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground">No hay imágenes disponibles por el momento.</p>
        )}
      </div>
    </section>
  )
}
