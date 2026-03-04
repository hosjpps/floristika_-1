"use client"

import { useEffect, useRef, useState } from "react"

const steps = [
  {
    num: "01",
    title: "Выберите букет",
    description: "Выберите из каталога или опишите пожелания — наш флорист подберёт идеальный вариант.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.35-4.35" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Оформите заказ",
    description: "Напишите в WhatsApp, Telegram или позвоните. Укажите адрес, дату и время доставки.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Фото готового букета",
    description: "Перед отправкой мы пришлём фото собранного букета для вашего подтверждения.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
        <circle cx="12" cy="13" r="4" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Доставка за 90 мин",
    description: "Курьер доставит букет в специальном термобоксе. Бесплатно по городу от 3 000 ₽.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <rect x="1" y="3" width="15" height="13" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
]

export function ProcessSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="bg-white py-20 lg:py-28 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-16">
        {/* Header */}
        <div className="text-center mb-14 lg:mb-20">
          <span
            className={`inline-block font-heading font-bold text-sm text-sage uppercase tracking-[3px] mb-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
          >
            Как заказать
          </span>
          <h2
            className={`font-heading font-extrabold text-ink text-3xl md:text-4xl lg:text-5xl mb-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
            style={{ animationDelay: "0.1s" }}
          >
            <span className="text-balance">Четыре простых шага</span>
          </h2>
          <p
            className={`text-graphite text-lg max-w-[500px] mx-auto ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
            style={{ animationDelay: "0.15s" }}
          >
            От выбора до доставки — быстро, удобно, с заботой о каждой детали
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 relative">
          {/* Connecting line (desktop only) */}
          <div className="absolute top-12 left-[12.5%] right-[12.5%] h-px bg-border hidden lg:block" />

          {steps.map((step, i) => (
            <div
              key={step.num}
              className={`relative text-center ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
              style={{ animationDelay: `${0.1 * (i + 2)}s` }}
            >
              {/* Icon circle */}
              <div className="relative z-10 w-24 h-24 mx-auto mb-6 rounded-full bg-sage-light flex items-center justify-center text-sage transition-all duration-500 hover:bg-sage hover:text-white hover:shadow-[0_8px_30px_rgba(199,196,212,0.3)] hover:scale-105 cursor-default">
                {step.icon}
              </div>

              {/* Number */}
              <span className="font-serif text-gold/60 text-2xl md:text-3xl font-bold tracking-widest mb-2 block">
                {step.num}
              </span>

              {/* Title */}
              <h3 className="font-heading font-bold text-ink text-lg mb-2">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-stone text-sm leading-relaxed max-w-[260px] mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
