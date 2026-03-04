"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

const bouquets = [
  { id: 1, name: "Нежный рассвет", desc: "Розовые пионы, эвкалипт, гипсофила", price: 3200, image: "/images/bouquets/bouquet-1.jpg", badge: null },
  { id: 2, name: "Солнечный день", desc: "Подсолнухи, хризантемы, зелень", price: 4500, image: "/images/bouquets/bouquet-2.jpg", badge: "Хит" },
  { id: 3, name: "Лавандовый вечер", desc: "Лаванда, розы, маттиола", price: 2800, image: "/images/bouquets/bouquet-3.jpg", badge: null },
  { id: 4, name: "Тропический сад", desc: "Орхидеи, антуриум, стрелиция", price: 5900, image: "/images/bouquets/bouquet-4.jpg", badge: "Новинка" },
  { id: 5, name: "Классика роз", desc: "25 красных роз Эквадор, лента", price: 4200, image: "/images/bouquets/bouquet-5.jpg", badge: null },
  { id: 6, name: "Весенний микс", desc: "Тюльпаны, нарциссы, фрезия", price: 2400, image: "/images/bouquets/bouquet-6.jpg", badge: null },
  { id: 7, name: "Белое облако", desc: "Белые гортензии, лизиантус, эвкалипт", price: 6800, image: "/images/bouquets/bouquet-7.jpg", badge: "Премиум" },
  { id: 8, name: "Полевой букет", desc: "Ромашки, васильки, колоски", price: 1900, image: "/images/bouquets/bouquet-8.jpg", badge: null },
]

function BouquetCard({ item, isVisible, delay }: {
  item: typeof bouquets[0]; isVisible: boolean; delay: number
}) {
  return (
    <div
      className={`group bg-white rounded-2xl overflow-hidden shadow-[0_2px_16px_rgba(54,62,79,0.06)] hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-300 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
      style={{ animationDelay: `${delay}s` }}
    >
      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          loading="lazy"
          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-105"
        />

        {/* Badge */}
        {item.badge && (
          <span className="absolute top-3 left-3 bg-gold-light text-gold text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            {item.badge}
          </span>
        )}

      </div>

      {/* Content */}
      <div className="p-4 lg:p-5">
        <h3 className="font-heading font-bold text-ink text-base lg:text-lg truncate">
          {item.name}
        </h3>
        <p className="text-stone text-sm mt-1 line-clamp-1">
          {item.desc}
        </p>
        <p className="text-gold font-semibold text-lg mt-3 tabular-nums">
          {item.price.toLocaleString("ru-RU")} ₽
        </p>

        {/* CTA — hidden on desktop, shows on hover; always visible on mobile */}
        <button
          type="button"
          className="mt-3 w-full py-2.5 bg-sage-dark text-white text-sm font-medium rounded-lg transition-all duration-300 hover:bg-[#6E6B87] opacity-100 translate-y-0 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0"
        >
          Заказать
        </button>
      </div>
    </div>
  )
}

export function CatalogSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.05 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="catalog" className="bg-white py-20 lg:py-28">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-16">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <span
            className={`inline-block font-heading font-bold text-sm text-sage uppercase tracking-[3px] mb-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
          >
            Каталог
          </span>
          <h2
            className={`font-heading font-extrabold text-ink text-3xl md:text-4xl lg:text-5xl mb-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
            style={{ animationDelay: "0.1s" }}
          >
            <span className="text-balance">Популярные букеты</span>
          </h2>
          <p
            className={`text-graphite text-lg lg:text-xl max-w-[600px] mx-auto ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
            style={{ animationDelay: "0.15s" }}
          >
            Выберите идеальный букет для любого повода
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
          {bouquets.map((item, i) => (
            <BouquetCard key={item.id} item={item} isVisible={isVisible} delay={0.05 * (i + 1)} />
          ))}
        </div>

        {/* View All */}
        <div className="text-center mt-10 lg:mt-14">
          <a
            href="/catalog"
            className={`inline-flex items-center gap-2 text-ink font-semibold text-base border-b-2 border-transparent hover:border-gold hover:text-gold transition-all duration-300 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
            style={{ animationDelay: "0.5s" }}
          >
            Смотреть весь каталог
            <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
