"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

export function CtaSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="bg-cream py-20 lg:py-28">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-16">
        <div
          className={`rounded-2xl bg-sage-dark overflow-hidden ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
          style={{ animationDelay: "0.1s" }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr]">
            {/* Left — Content */}
            <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
              <span className="inline-block font-heading font-bold text-sm text-gold uppercase tracking-[3px] mb-4">
                Остались вопросы?
              </span>
              <h2 className="font-heading font-extrabold text-white text-3xl md:text-4xl lg:text-5xl leading-tight mb-6">
                <span className="text-balance">Свяжитесь с нами любым удобным способом</span>
              </h2>
              <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-[500px]">
                Наши флористы помогут подобрать идеальный букет, учитывая повод, бюджет и предпочтения получателя.
              </p>

              <div className="flex flex-wrap gap-3">
                {/* MAX */}
                <a
                  href="https://max.me/optbazacvetov1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 flex-1 min-w-[120px] md:flex-none px-6 py-3 bg-[#168DE2] text-white font-medium rounded-lg transition-all duration-300 hover:bg-[#1278c4] hover:-translate-y-0.5"
                >
                  <span className="text-sm font-bold">M</span>
                  MAX
                </a>

                {/* Telegram */}
                <a
                  href="https://t.me/optbazacvetov1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 flex-1 min-w-[120px] md:flex-none px-6 py-3 bg-[#0088cc] text-white font-medium rounded-lg transition-all duration-300 hover:bg-[#0077b5] hover:-translate-y-0.5"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                  </svg>
                  Telegram
                </a>

                {/* VK */}
                <a
                  href="https://vk.com/optbazacvetov1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 flex-1 min-w-[120px] md:flex-none px-6 py-3 bg-[#0077FF] text-white font-medium rounded-lg transition-all duration-300 hover:bg-[#0066dd] hover:-translate-y-0.5"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.864-.525-2.05-1.727-1.033-1-1.49-1.135-1.744-1.135-.356 0-.458.102-.458.593v1.575c0 .424-.135.678-1.253.678-1.846 0-3.896-1.12-5.335-3.202C4.624 10.857 4.03 8.57 4.03 8.096c0-.254.102-.491.593-.491h1.744c.44 0 .61.203.78.678.847 2.46 2.274 4.617 2.86 4.617.22 0 .322-.102.322-.66V9.721c-.068-1.186-.695-1.287-.695-1.71 0-.204.17-.407.44-.407h2.744c.373 0 .508.203.508.643v3.473c0 .372.17.508.271.508.22 0 .407-.136.813-.542 1.253-1.406 2.148-3.574 2.148-3.574.119-.254.322-.491.763-.491h1.744c.525 0 .644.27.525.643-.22 1.017-2.354 4.031-2.354 4.031-.186.305-.254.44 0 .78.186.254.796.779 1.203 1.253.745.847 1.32 1.558 1.473 2.05.17.491-.085.745-.576.745z"/></svg>
                  ВКонтакте
                </a>

                {/* Phone */}
                <a
                  href="tel:+79861683502"
                  className="inline-flex items-center justify-center gap-2 w-full md:w-auto px-6 py-3 bg-white/10 text-white border border-white/20 font-medium rounded-lg transition-all duration-300 hover:bg-white/20 hover:-translate-y-0.5"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                  </svg>
                  Позвонить
                </a>
              </div>
            </div>

            {/* Right — Image */}
            <div className="relative hidden lg:block min-h-[400px]">
              <Image
                src="/images/cta.jpg"
                alt="Флорист с букетом"
                fill
                sizes="40vw"
                loading="lazy"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
