"use client"

import { useEffect, useRef, useState } from "react"

const contactCards = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
      </svg>
    ),
    label: "Позвоните нам",
    value: "+7 (986) 168-35-02",
    sub: "Ежедневно с 8:00 до 21:00",
    href: "tel:+79861683502",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    label: "Наш адрес",
    value: "г. Выкса, ул. Островского, д. 52А",
    sub: "Самовывоз и шоурум",
    href: null,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.864-.525-2.05-1.727-1.033-1-1.49-1.135-1.744-1.135-.356 0-.458.102-.458.593v1.575c0 .424-.135.678-1.253.678-1.846 0-3.896-1.12-5.335-3.202C4.624 10.857 4.03 8.57 4.03 8.096c0-.254.102-.491.593-.491h1.744c.44 0 .61.203.78.678.847 2.46 2.274 4.617 2.86 4.617.22 0 .322-.102.322-.66V9.721c-.068-1.186-.695-1.287-.695-1.71 0-.204.17-.407.44-.407h2.744c.373 0 .508.203.508.643v3.473c0 .372.17.508.271.508.22 0 .407-.136.813-.542 1.253-1.406 2.148-3.574 2.148-3.574.119-.254.322-.491.763-.491h1.744c.525 0 .644.27.525.643-.22 1.017-2.354 4.031-2.354 4.031-.186.305-.254.44 0 .78.186.254.796.779 1.203 1.253.745.847 1.32 1.558 1.473 2.05.17.491-.085.745-.576.745z"/>
      </svg>
    ),
    label: "Мы ВКонтакте",
    value: "Оптовая база цветов # 1",
    sub: "Пишите в сообщения группы",
    href: "https://vk.com/optbazacvetov1",
  },
]

const socials: never[] = []

export function ContactSection() {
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
    <section ref={sectionRef} id="contact" className="bg-ivory py-20 lg:py-28">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-16">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <span
            className={`inline-block font-heading font-bold text-sm text-sage uppercase tracking-[3px] mb-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
          >
            Контакты
          </span>
          <h2
            className={`font-heading font-extrabold text-ink text-3xl md:text-4xl lg:text-5xl mb-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
            style={{ animationDelay: "0.1s" }}
          >
            Свяжитесь с нами
          </h2>
          <p
            className={`text-graphite text-lg lg:text-xl max-w-[600px] mx-auto ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
            style={{ animationDelay: "0.15s" }}
          >
            Выберите удобный способ связи — ответим за 5 минут
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 mb-12 lg:mb-14">
          {contactCards.map((card, i) => {
            const Inner = (
              <>
                <div className="w-12 h-12 rounded-xl bg-sage-light flex items-center justify-center text-sage mb-5 group-hover:bg-sage group-hover:text-white transition-all duration-300">
                  {card.icon}
                </div>
                <p className="text-stone text-sm mb-1">{card.label}</p>
                <p className="font-heading font-bold text-ink text-lg mb-1">{card.value}</p>
                <p className="text-stone text-sm">{card.sub}</p>
              </>
            )

            return card.href ? (
              <a
                key={card.label}
                href={card.href}
                className={`group block bg-white rounded-2xl p-6 lg:p-8 shadow-[0_2px_16px_rgba(54,62,79,0.06)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-300 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
                style={{ animationDelay: `${0.1 * (i + 2)}s` }}
              >
                {Inner}
              </a>
            ) : (
              <div
                key={card.label}
                className={`group bg-white rounded-2xl p-6 lg:p-8 shadow-[0_2px_16px_rgba(54,62,79,0.06)] transition-all duration-300 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
                style={{ animationDelay: `${0.1 * (i + 2)}s` }}
              >
                {Inner}
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
