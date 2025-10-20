import { siteContent } from "@/lib/content"
import { Leaf, CheckCircle, Sun, Heart } from "lucide-react"

const iconMap = {
  leaf: Leaf,
  check: CheckCircle,
  sun: Sun,
  heart: Heart,
}

export function Benefits() {
  return (
    <section id="beneficios" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl font-bold text-balance text-foreground md:text-4xl">
            ¿Por qué elegir Yerbas Ejemplo?
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {siteContent.benefits.map((benefit, index) => {
            const Icon = iconMap[benefit.icon as keyof typeof iconMap]
            return (
              <div key={index} className="flex flex-col items-center space-y-3 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground">{benefit.title}</h3>
                <p className="text-sm text-pretty text-muted-foreground">{benefit.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
