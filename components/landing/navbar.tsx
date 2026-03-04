"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

const navLinks = [
  { label: "О нас", href: "/#about" },
  { label: "Букеты", href: "/#catalog" },
  { label: "Галерея", href: "/#gallery" },
  { label: "Отзывы", href: "/#testimonials" },
  { label: "Контакты", href: "/#contact" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [mobileOpen])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    const hash = href.includes("#") ? href.split("#")[1] : null
    if (hash && window.location.pathname === "/") {
      const el = document.getElementById(hash)
      if (el) el.scrollIntoView({ behavior: "smooth" })
    } else {
      window.location.href = href
    }
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-sage-dark focus:text-white focus:rounded-lg focus:shadow-lg"
      >
        Перейти к содержанию
      </a>

      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-sage-dark/95 backdrop-blur-md shadow-[0_2px_16px_rgba(0,0,0,0.15)]"
            : "bg-transparent"
        }`}
        role="navigation"
        aria-label="Главная навигация"
      >
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group z-50">
              <span className="text-white font-serif font-bold text-xl md:text-2xl tracking-tight">
                Ф
              </span>
              <span className="text-white font-heading font-bold text-sm md:text-base tracking-tight">
                Флористика №1
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => handleNavClick(link.href)}
                  className="text-white/80 text-sm font-medium transition-colors duration-200 hover:text-white relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleNavClick("/#contact")}
                className="px-5 py-2 bg-gold text-ink font-semibold text-sm rounded-lg transition-all duration-300 hover:bg-gold-hover hover:-translate-y-0.5"
              >
                Заказать
              </button>
            </div>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden flex flex-col gap-1.5 p-2 z-50"
              aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
            >
              <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
              <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-sage-dark transition-all duration-400 lg:hidden ${
          mobileOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link, i) => (
            <button
              key={link.href}
              type="button"
              onClick={() => handleNavClick(link.href)}
              className={`text-white text-2xl font-heading font-bold transition-all duration-300 hover:text-gold ${
                mobileOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: mobileOpen ? `${i * 0.05 + 0.1}s` : "0s" }}
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNavClick("/#contact")}
            className={`mt-4 px-10 py-4 bg-gold text-ink font-semibold text-lg rounded-lg transition-all duration-300 hover:bg-gold-hover ${
              mobileOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: mobileOpen ? `${navLinks.length * 0.05 + 0.1}s` : "0s" }}
          >
            Заказать
          </button>
        </div>
      </div>
    </>
  )
}
