"use client"

import Link from "next/link"
import Image from "next/image"
import { siteContent } from "@/lib/content"
import { useState, useEffect } from "react"
import clsx from "clsx"

export function Header() {
  const [activeSection, setActiveSection] = useState("")

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["beneficios", "producto", "historia"]
      let current = ""

      for (const id of sections) {
        const section = document.getElementById(id)
        if (section) {
          const rect = section.getBoundingClientRect()
          if (rect.top <= 120 && rect.bottom >= 120) {
            current = id
          }
        }
      }

      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 50) {
        current = "historia"
      }

      setActiveSection(current)
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    const section = document.querySelector(id)
    section?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/90 backdrop-blur">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        
        {/* Logo izquierdo */}
        <Link href="/" className="flex items-center space-x-2">
          <span className="font-serif text-2xl font-bold text-foreground md:text-3xl">
            {siteContent.brand.name}
          </span>
        </Link>

        {/* Nav centrado */}
        <nav className="absolute left-1/2 transform -translate-x-1/2 hidden md:flex items-center gap-10">
          {[
            { href: "#beneficios", label: "Beneficios" },
            { href: "#producto", label: "Producto" },
            { href: "#historia", label: "Historia" },
          ].map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={(e) => handleSmoothScroll(e, href)}
              className={clsx(
                "relative text-base font-semibold text-muted-foreground transition-colors hover:text-foreground px-2 py-1",
                activeSection === href.replace("#", "") && "text-foreground"
              )}
            >
              {label}
              <span
                className={clsx(
                  "absolute left-0 -bottom-1 h-[2px] bg-primary transition-all duration-300",
                  activeSection === href.replace("#", "") ? "w-full" : "w-0"
                )}
              />
            </a>
          ))}
        </nav>

     
      </div>
    </header>
  )
}
