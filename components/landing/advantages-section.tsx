"use client"

import { useEffect, useRef, useState } from "react"

const advantages = [
  {
    num: "01",
    title: "Только свежие цветы",
    description: "Ежедневные поставки напрямую с плантаций. Строгий контроль качества при температуре +4°C.",
  },
  {
    num: "02",
    title: "Доставка за 90 минут",
    description: "Бесплатно по городу от 3 000 ₽. Специальные боксы сохраняют свежесть в любую погоду.",
  },
  {
    num: "03",
    title: "Авторская флористика",
    description: "Наши флористы — профессионалы с опытом более 5 лет. Каждый букет уникален.",
  },
  {
    num: "04",
    title: "Гарантия 5 дней",
    description: "Если цветы завянут раньше — заменим бесплатно. Без вопросов и формальностей.",
  },
  {
    num: "05",
    title: "Фото перед отправкой",
    description: "Вы увидите готовый букет до того, как получатель. Открытка и лента — в подарок.",
  },
  {
    num: "06",
    title: "Без выходных",
    description: "С 8:00 до 22:00 каждый день. Срочные заказы — доставка от 60 минут.",
  },
]

export function AdvantagesSection() {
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
    <section ref={sectionRef} className="bg-sage-dark py-20 lg:py-28 relative overflow-hidden">
      {/* Decorative gradient orbs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-sage/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gold/10 rounded-full blur-[100px] translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="relative max-w-[1400px] mx-auto px-5 md:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-14 lg:mb-20">
          <div>
            <span
              className={`inline-block font-heading font-bold text-sm text-gold uppercase tracking-[3px] mb-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
            >
              Почему мы
            </span>
            <h2
              className={`font-heading font-extrabold text-white text-3xl md:text-4xl lg:text-5xl max-w-[500px] ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
              style={{ animationDelay: "0.1s" }}
            >
              <span className="text-balance">Что делает нас особенными</span>
            </h2>
          </div>
          <p
            className={`text-white/50 text-lg max-w-[380px] mt-4 lg:mt-0 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
            style={{ animationDelay: "0.15s" }}
          >
            Мы не просто продаём цветы — мы создаём эмоции и помогаем говорить без слов
          </p>
        </div>

        {/* Grid: 2 columns × 3 rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-16 gap-y-0">
          {advantages.map((item, i) => (
            <div
              key={item.num}
              className={`group flex gap-5 lg:gap-6 py-7 lg:py-8 border-t border-white/10 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
              style={{ animationDelay: `${0.08 * (i + 1)}s` }}
            >
              {/* Number */}
              <span className="font-serif font-bold text-3xl lg:text-4xl text-gold/30 group-hover:text-gold/60 transition-colors duration-500 shrink-0 leading-none pt-1">
                {item.num}
              </span>

              {/* Content */}
              <div>
                <h3 className="font-heading font-bold text-white text-lg lg:text-xl mb-2 group-hover:text-gold transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-white/50 text-sm lg:text-base leading-relaxed group-hover:text-white/65 transition-colors duration-300">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
