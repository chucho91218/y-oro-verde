"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { siteContent } from "@/lib/content"
import Image from "next/image"
import clsx from "clsx"

export function Product() {
  const mlUrl = `${siteContent.mercadoLibre.url}?${siteContent.mercadoLibre.utmParams}`

  // Estado para alternar entre las imágenes
  const [hovered, setHovered] = useState<"uno" | "diez">("uno")

  return (
    <section id="producto" className="bg-secondary/20 py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          
          {/* Imagen dinámica del producto */}
          <div className="relative flex justify-center lg:justify-end h-[600px] w-full">
            {/* Imagen 1 kg */}
            <Image
              src="/images/unkiloo.png"
              alt="Paquete 1 kg Oro Verde"
              fill
              className={clsx(
                "object-contain transition-opacity duration-500 ease-in-out",
                hovered === "uno" ? "opacity-100" : "opacity-0"
              )}
              priority
            />
            {/* Imagen 10 kg */}
            <Image
              src="/images/diezkiloo.png"
              alt="Paquete Premium Oro Verde"
              fill
              className={clsx(
                "object-contain transition-opacity duration-500 ease-in-out",
                hovered === "diez" ? "opacity-100" : "opacity-0"
              )}
            />
          </div>

          {/* Información del producto */}
          <div className="flex flex-col justify-center space-y-6">
            <div className="space-y-4">
              <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
                Nuestra Yerba
              </h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                {siteContent.product.description}
              </p>
            </div>

            {/* Presentaciones */}
            <div className="space-y-4">
              <h3 className="font-serif text-xl font-semibold text-foreground">
                Presentaciones
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {/* Card — 1 kg */}
                <Card
                  className="border-border/50 hover:shadow-lg transition-all cursor-pointer"
                  onMouseEnter={() => setHovered("uno")}
                >
                  <CardContent className="p-6">
                    <h4 className="mb-2 font-semibold text-foreground">
                      Paquete Individual
                    </h4>
                    <p className="mb-1 text-sm text-muted-foreground">1 kg</p>
                    <p className="text-sm font-medium text-primary">Consultar precio</p>
                  </CardContent>
                </Card>

                {/* Card — 10 kg */}
                <Card
                  className="border-border/50 hover:shadow-lg transition-all cursor-pointer"
                  onMouseEnter={() => setHovered("diez")}
                >
                  <CardContent className="p-6">
                    <h4 className="mb-2 font-semibold text-foreground">
                      Paquete Premium
                    </h4>
                    <p className="mb-1 text-sm text-muted-foreground">
                      10 unidades × 1 kg
                    </p>
                    <p className="text-sm font-medium text-primary">Consultar precio</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Botón */}
            <Button
              asChild
              size="lg"
              className="w-full rounded-full bg-primary hover:bg-primary/90 sm:w-auto"
            >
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
