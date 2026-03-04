"use client"

import { useEffect, useCallback, useState } from "react"
import Image from "next/image"

const FLOWERS = [
  "Розы", "Тюльпаны", "Пионы", "Гортензии", "Хризантемы",
  "Авторские букеты", "Монобукеты", "Композиции", "Корзины", "Свадебные",
]

export function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => { setIsLoaded(true) }, [])

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }, [])

  return (
    <section className="relative h-screen min-h-[600px] max-h-[1080px] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="Авторские букеты — Флористика №1"
          fill
          priority
          quality={80}
          sizes="100vw"
          className="object-cover brightness-90"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.55) 100%)" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full max-w-[1400px] mx-auto px-5 md:px-10 lg:px-16 flex flex-col justify-center items-center text-center">
        <div className="max-w-4xl">
          {/* Caption */}
          <p
            className={`text-white/70 text-xs md:text-sm font-heading font-bold uppercase tracking-[4px] mb-6 ${isLoaded ? "animate-fade-in-up" : "opacity-0"}`}
            style={{ animationDelay: "0.15s" }}
          >
            <span className="inline-block w-8 h-px bg-gold align-middle mr-3" />
            Доставка букетов по городу
            <span className="inline-block w-8 h-px bg-gold align-middle ml-3" />
          </p>

          {/* Main Heading */}
          <h1
            className={`font-serif font-bold text-white text-5xl md:text-7xl lg:text-[5.5rem] tracking-tight leading-[1.05] mb-6 ${isLoaded ? "animate-fade-in-up" : "opacity-0"}`}
            style={{
              textShadow: "0 4px 20px rgba(0,0,0,0.3)",
              letterSpacing: "-1.5px",
              animationDelay: "0.3s",
            }}
          >
            <span className="text-balance">Свежие цветы каждый день</span>
          </h1>

          {/* Subtitle */}
          <p
            className={`text-white/85 text-lg md:text-xl lg:text-2xl font-sans font-normal leading-relaxed mb-12 max-w-[640px] mx-auto ${isLoaded ? "animate-fade-in-up" : "opacity-0"}`}
            style={{ animationDelay: "0.45s" }}
          >
            Авторские букеты от профессиональных флористов.
            <br className="hidden md:block" />
            Бесплатная доставка от 3 000 ₽
          </p>

          {/* CTA */}
          <div
            className={`flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center ${isLoaded ? "animate-fade-in-up" : "opacity-0"}`}
            style={{ animationDelay: "0.6s" }}
          >
            <button
              onClick={() => scrollTo("catalog")}
              className="px-10 py-4 bg-sage-dark text-white font-semibold text-lg rounded-lg transition-all duration-300 hover:bg-[#6E6B87] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(125,122,150,0.4)] active:translate-y-0"
            >
              Выбрать букет
            </button>
            <button
              onClick={() => scrollTo("about")}
              className="px-10 py-4 bg-transparent text-white font-semibold text-lg rounded-lg border-2 border-white/60 transition-all duration-300 hover:bg-white/10 hover:border-gold"
            >
              О компании
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        type="button"
        className="absolute bottom-20 left-1/2 -translate-x-1/2 animate-bounce-scroll cursor-pointer z-10"
        onClick={() => scrollTo("about")}
        aria-label="Прокрутить вниз"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-60 hover:opacity-100 transition-opacity">
          <path d="M12 5v14" />
          <path d="M19 12l-7 7-7-7" />
        </svg>
      </button>

      {/* Marquee */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <div className="relative bg-black/20 backdrop-blur-sm py-3 overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-16 md:w-24 bg-gradient-to-r from-black/50 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 md:w-24 bg-gradient-to-l from-black/50 to-transparent z-10 pointer-events-none" />
          <div className="animate-marquee flex w-max">
            {[...FLOWERS, ...FLOWERS, ...FLOWERS, ...FLOWERS].map((f, i) => (
              <span key={i} className="flex items-center">
                <span className="text-white/55 font-heading font-medium text-sm uppercase tracking-widest whitespace-nowrap px-4 md:px-6">
                  {f}
                </span>
                <span className="text-white/25 text-xs select-none" aria-hidden="true">&#x25C6;</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
