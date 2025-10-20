import Link from "next/link"
import { Button } from "@/components/ui/button"
import { siteContent } from "@/lib/content"

export function Header() {
  const mlUrl = `${siteContent.mercadoLibre.url}?${siteContent.mercadoLibre.utmParams}`

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center space-x-2">
          <span className="font-serif text-xl font-bold text-foreground md:text-2xl">{siteContent.brand.name}</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link
            href="#beneficios"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Beneficios
          </Link>
          <Link
            href="#producto"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Producto
          </Link>
          <Link
            href="#galeria"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Galería
          </Link>
        </nav>

        <Button asChild className="rounded-full bg-primary hover:bg-primary/90">
          <a href={mlUrl} target="_blank" rel="noopener noreferrer">
            Comprar
          </a>
        </Button>
      </div>
    </header>
  )
}
