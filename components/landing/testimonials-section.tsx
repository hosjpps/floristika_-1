"use client"

import { useEffect, useRef, useState, useCallback } from "react"

const testimonials = [
  {
    text: "Заказывала букет маме на юбилей — она была в восторге! Цветы свежайшие, простояли больше недели. Флорист перезвонил, уточнил пожелания. Очень приятный сервис.",
    author: "Анна К.",
    role: "Постоянный клиент",
    rating: 5,
  },
  {
    text: "Срочно нужен был букет — доставили за час! Красивая упаковка, открытка в подарок. Девушка была счастлива. Теперь только здесь заказываю.",
    author: "Дмитрий М.",
    role: "Клиент",
    rating: 5,
  },
  {
    text: "Оформляли свадьбу — всё было идеально. От букета невесты до композиций на столах. Команда профессионалов, которые слышат клиента.",
    author: "Елена П.",
    role: "Свадебная флористика",
    rating: 5,
  },
  {
    text: "Подписка на еженедельный букет в офис — лучшее решение! Каждый понедельник — новые цветы, новое настроение. Рекомендую всем.",
    author: "Ольга С.",
    role: "Корпоративный клиент",
    rating: 5,
  },
  {
    text: "Заказывал на 8 марта букеты для всех сотрудниц. Сделали скидку, каждый букет уникальный. Девчонки были в восторге!",
    author: "Игорь В.",
    role: "Корпоративный заказ",
    rating: 5,
  },
  {
    text: "Покупаю тут цветы себе каждую пятницу — отличный способ порадовать себя. Качество всегда на высоте, цены адекватные.",
    author: "Марина Л.",
    role: "Постоянный клиент",
    rating: 4,
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 mt-2">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${star <= rating ? "text-gold" : "text-stone/30"}`}
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  )
}

export function TestimonialsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentPage, setCurrentPage] = useState(0)
  const [perPage, setPerPage] = useState(3)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setPerPage(1)
      else if (window.innerWidth < 1024) setPerPage(2)
      else setPerPage(3)
    }
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])

  const totalPages = Math.ceil(testimonials.length / perPage)
  const safePage = Math.min(currentPage, totalPages - 1)

  const prev = useCallback(() => setCurrentPage((p) => Math.max(0, p - 1)), [])
  const next = useCallback(() => setCurrentPage((p) => Math.min(totalPages - 1, p + 1)), [totalPages])

  const visibleItems = testimonials.slice(safePage * perPage, safePage * perPage + perPage)

  return (
    <section ref={sectionRef} id="testimonials" className="bg-ivory py-20 lg:py-28">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 lg:mb-16">
          <div>
            <span
              className={`inline-block font-heading font-bold text-sm text-sage uppercase tracking-[3px] mb-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
            >
              Отзывы клиентов
            </span>
            <h2
              className={`font-heading font-extrabold text-ink text-3xl md:text-4xl lg:text-5xl ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
              style={{ animationDelay: "0.1s" }}
            >
              Нам доверяют
            </h2>
          </div>

          {/* Desktop Arrows */}
          <div className="hidden md:flex items-center gap-3 mt-6 md:mt-0">
            <button
              onClick={prev}
              disabled={safePage === 0}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center transition-all duration-200 hover:bg-sage-light disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Предыдущий"
            >
              <svg className="w-5 h-5 text-ink" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              onClick={next}
              disabled={safePage >= totalPages - 1}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center transition-all duration-200 hover:bg-sage-light disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Следующий"
            >
              <svg className="w-5 h-5 text-ink" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {visibleItems.map((item, i) => (
            <div
              key={`${safePage}-${i}`}
              className={`bg-white rounded-2xl p-6 lg:p-8 shadow-[0_2px_16px_rgba(54,62,79,0.06)] border border-border ${isVisible ? "animate-fade-in-scale" : "opacity-0"}`}
              style={{ animationDelay: `${0.1 * i}s` }}
            >
              <span className="text-4xl text-gold font-serif leading-none select-none">&laquo;</span>
              <p className="text-graphite text-base leading-relaxed mt-2 min-h-[100px]">
                {item.text}
              </p>

              <div className="border-t border-border mt-4 pt-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-sage-light flex items-center justify-center">
                    <span className="font-heading font-bold text-sm text-sage">
                      {item.author.split(" ").map(n => n[0]).join("")}
                    </span>
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-sm text-ink">{item.author}</p>
                    <p className="text-stone text-xs">{item.role}</p>
                  </div>
                </div>
                <StarRating rating={item.rating} />
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Dots + Mobile Arrows */}
        <div className="flex flex-col items-center mt-8 gap-4">
          <div className="flex gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === safePage ? "bg-gold scale-110" : "bg-stone/30"
                }`}
                aria-label={`Страница ${i + 1}`}
              />
            ))}
          </div>

          {/* Mobile Arrows */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={prev}
              disabled={safePage === 0}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center disabled:opacity-30"
              aria-label="Предыдущий"
            >
              <svg className="w-5 h-5 text-ink" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              onClick={next}
              disabled={safePage >= totalPages - 1}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center disabled:opacity-30"
              aria-label="Следующий"
            >
              <svg className="w-5 h-5 text-ink" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
