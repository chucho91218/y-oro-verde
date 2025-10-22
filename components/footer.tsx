import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-[#153B6D] text-white py-12">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-white/20 pb-8">
          {/* Logo + descripción */}
          <div className="flex flex-col items-center md:items-start space-y-3">
            <Image
              src="/images/logoo.png"
              alt="Logo Oro Verde"
              width={85}
              height={85}
              className="rounded-full"
            />
          </div>

          {/* Contacto */}
          <div className="space-y-2 text-center md:text-left">
            <h3 className="font-semibold">Contacto</h3>
            <ul className="space-y-1 text-sm text-gray-200">
              <li><a href="#" className="hover:underline">Instagram</a></li>
              <li><a href="#" className="hover:underline">WhatsApp</a></li>
              <li><a href="mailto:contacto@yerbasejemplo.com" className="hover:underline">oroverde@ejemplo.com</a></li>
            </ul>
          </div>

          {/* Ubicación */}
          <div className="space-y-2 text-center md:text-left">
            <h3 className="font-semibold">Ubicación</h3>
            <p className="text-sm text-gray-200">Córdoba, Argentina</p>
          </div>
        </div>

        {/* Derechos */}
        <div className="pt-6 text-center text-xs text-gray-400">
          © 2025 Oro Verde. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  )
}
