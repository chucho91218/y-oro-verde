import { siteContent } from "@/lib/content"
import Image from "next/image"

export function Gallery() {
  const images = siteContent.gallery?.images || []

  return (
    <section id="historia" className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        {/* Título principal */}
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
            {siteContent.gallery.title}
          </h2>
        </div>

        {/* Cards con efecto flip */}
        {images.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-3">
            {images.map((image, index) => (
              <div
                key={index}
                className="group relative h-[360px] perspective cursor-pointer"
              >
                {/* Contenedor giratorio */}
                <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                  
                  {/* Cara frontal */}
                  <div className="absolute inset-0 [backface-visibility:hidden]">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={800}
                      height={600}
                      className="h-full w-full object-cover rounded-2xl shadow-md ring-1 ring-border/10"
                    />
                    {/* Título elegante sobre la imagen */}
                    <div className="absolute bottom-8 left-6">
                      <h3 className="font-serif text-2xl md:text-3xl font-bold text-white drop-shadow-lg">
                        {image.title}
                      </h3>
                      {/* Línea decorativa */}
                      <div className="mt-2 h-[3px] w-16 bg-white rounded-full shadow-sm"></div>
                    </div>
                  </div>

                  {/* Cara trasera */}
                  <div className="absolute inset-0 [transform:rotateY(180deg)] [backface-visibility:hidden] bg-primary text-white rounded-2xl p-6 flex flex-col justify-center shadow-lg">
                    <p className="text-sm md:text-base leading-relaxed opacity-95">
                      {image.text}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground">No hay imágenes.</p>
        )}
      </div>
    </section>
  )
}
