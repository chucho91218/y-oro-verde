import { siteContent } from "@/lib/content"
import { Instagram, Mail, MessageCircle } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold">{siteContent.brand.name}</h3>
            <p className="text-sm leading-relaxed text-pretty text-primary-foreground/80">
              {siteContent.brand.description}
            </p>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold">Contacto</h4>
            <div className="space-y-3">
              <a
                href={siteContent.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm transition-colors hover:text-accent"
              >
                <Instagram className="h-5 w-5" />
                <span>Instagram</span>
              </a>
              <a
                href={siteContent.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm transition-colors hover:text-accent"
              >
                <MessageCircle className="h-5 w-5" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`mailto:${siteContent.contact.email}`}
                className="flex items-center gap-2 text-sm transition-colors hover:text-accent"
              >
                <Mail className="h-5 w-5" />
                <span>{siteContent.contact.email}</span>
              </a>
            </div>
          </div>

          {/* Location */}
          <div className="space-y-4">
            <h4 className="font-semibold">Ubicación</h4>
            <p className="text-sm text-primary-foreground/80">Misiones, Argentina</p>
          </div>
        </div>

        <div className="mt-12 border-t border-primary-foreground/20 pt-8 text-center">
          <p className="text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} {siteContent.brand.name}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
