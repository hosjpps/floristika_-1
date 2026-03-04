"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

const galleryItems = [
  { src: "/images/gallery/workshop.jpg", title: "Мастерская", description: "Где рождаются букеты", span: "md:col-span-2 md:row-span-2" },
  { src: "/images/gallery/daily.jpg", title: "Букет дня", description: "Ежедневное вдохновение", span: "" },
  { src: "/images/gallery/wedding.jpg", title: "Свадьбы", description: "Оформление торжеств", span: "" },
  { src: "/images/gallery/gifts.jpg", title: "Подарки", description: "Цветы + сладости", span: "" },
  { src: "/images/gallery/decor.jpg", title: "Декор", description: "Для интерьера", span: "col-span-2 md:col-span-1" },
]

export function GallerySection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.08 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="gallery" className="bg-cream py-20 lg:py-28">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 lg:mb-16">
          <div>
            <span
              className={`inline-block font-heading font-bold text-sm text-sage uppercase tracking-[3px] mb-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
            >
              Галерея
            </span>
            <h2
              className={`font-heading font-extrabold text-ink text-3xl md:text-4xl lg:text-5xl ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
              style={{ animationDelay: "0.1s" }}
            >
              Наши работы
            </h2>
          </div>
          <p
            className={`text-graphite text-lg max-w-[400px] mt-4 md:mt-0 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
            style={{ animationDelay: "0.15s" }}
          >
            Каждый букет — маленькое произведение искусства. Вдохновляйтесь нашими работами
          </p>
        </div>

        {/* Masonry-like Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[200px] lg:auto-rows-[220px]">
          {galleryItems.map((item, i) => (
            <div
              key={item.title}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer ${item.span} ${isVisible ? "animate-fade-in-scale" : "opacity-0"}`}
              style={{ animationDelay: `${0.08 * (i + 1)}s` }}
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                loading="lazy"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

              {/* Content — always visible */}
              <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-5">
                <h3 className="font-heading font-bold text-white text-sm lg:text-base">
                  {item.title}
                </h3>
                <p className="text-white/75 text-xs lg:text-sm mt-0.5">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <div
          className={`mt-10 text-center ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
          style={{ animationDelay: "0.6s" }}
        >
          <a
            href="https://instagram.com/floristika.no1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-ink font-heading font-semibold text-base hover:text-sage transition-colors duration-300 group"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            Больше работ в Instagram
            <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
