"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"

/* ═══ DATA ═══ */

const categories = [
  { id: "all", label: "Все" },
  { id: "roses", label: "Розы" },
  { id: "peonies", label: "Пионы" },
  { id: "tulips", label: "Тюльпаны" },
  { id: "hydrangeas", label: "Гортензии" },
  { id: "chrysanthemums", label: "Хризантемы" },
  { id: "exotic", label: "Экзотика" },
  { id: "mono", label: "Монобукеты" },
  { id: "author", label: "Авторские" },
  { id: "wedding", label: "Свадебные" },
]

const allBouquets = [
  // Розы
  { id: 1, name: "Классика роз", desc: "25 красных роз Эквадор, атласная лента", price: 4200, oldPrice: null, image: "/images/bouquets/bouquet-5.jpg", badge: "Хит", category: "roses" },
  { id: 2, name: "Розовый закат", desc: "19 розовых роз, эвкалипт, гипсофила", price: 3800, oldPrice: null, image: "/images/bouquets/bouquet-1.jpg", badge: null, category: "roses" },
  { id: 3, name: "Кремовый бархат", desc: "15 кремовых роз, питтоспорум, лента", price: 3200, oldPrice: 3800, image: "/images/bouquets/bouquet-7.jpg", badge: "Скидка", category: "roses" },
  { id: 4, name: "Микс роз", desc: "21 роза: белые, розовые, красные", price: 4500, oldPrice: null, image: "/images/bouquets/bouquet-3.jpg", badge: null, category: "roses" },

  // Пионы
  { id: 5, name: "Нежный рассвет", desc: "7 розовых пионов, эвкалипт, упаковка", price: 5200, oldPrice: null, image: "/images/bouquets/bouquet-1.jpg", badge: "Премиум", category: "peonies" },
  { id: 6, name: "Пионовое облако", desc: "9 белых пионов Sarah Bernhardt", price: 6800, oldPrice: null, image: "/images/bouquets/bouquet-7.jpg", badge: null, category: "peonies" },
  { id: 7, name: "Коралловый пион", desc: "5 коралловых пионов с зеленью", price: 4100, oldPrice: null, image: "/images/bouquets/bouquet-4.jpg", badge: null, category: "peonies" },

  // Тюльпаны
  { id: 8, name: "Весенний микс", desc: "25 тюльпанов: красные, жёлтые, белые", price: 2400, oldPrice: null, image: "/images/bouquets/bouquet-6.jpg", badge: null, category: "tulips" },
  { id: 9, name: "Фиолетовый бриз", desc: "19 фиолетовых тюльпанов, лента", price: 2100, oldPrice: 2500, image: "/images/bouquets/bouquet-3.jpg", badge: "Скидка", category: "tulips" },
  { id: 10, name: "Солнечное утро", desc: "15 жёлтых тюльпанов с зеленью", price: 1800, oldPrice: null, image: "/images/bouquets/bouquet-2.jpg", badge: null, category: "tulips" },

  // Гортензии
  { id: 11, name: "Белое облако", desc: "3 белых гортензии, лизиантус, эвкалипт", price: 6800, oldPrice: null, image: "/images/bouquets/bouquet-7.jpg", badge: "Премиум", category: "hydrangeas" },
  { id: 12, name: "Голубая мечта", desc: "2 голубых гортензии, матиола, зелень", price: 5500, oldPrice: null, image: "/images/bouquets/bouquet-4.jpg", badge: null, category: "hydrangeas" },

  // Хризантемы
  { id: 13, name: "Солнечный день", desc: "Кустовые хризантемы, зелень", price: 1900, oldPrice: null, image: "/images/bouquets/bouquet-2.jpg", badge: null, category: "chrysanthemums" },
  { id: 14, name: "Осенний вальс", desc: "Хризантемы микс, гиперикум, колоски", price: 2300, oldPrice: null, image: "/images/bouquets/bouquet-8.jpg", badge: null, category: "chrysanthemums" },

  // Экзотика
  { id: 15, name: "Тропический сад", desc: "Орхидеи, антуриум, стрелиция, монстера", price: 5900, oldPrice: null, image: "/images/bouquets/bouquet-4.jpg", badge: "Новинка", category: "exotic" },
  { id: 16, name: "Орхидея Вандер", desc: "Ветка орхидеи фаленопсис в вазе", price: 4200, oldPrice: null, image: "/images/bouquets/bouquet-3.jpg", badge: null, category: "exotic" },

  // Монобукеты
  { id: 17, name: "51 роза", desc: "51 красная роза Эквадор 60 см, лента", price: 8500, oldPrice: 9200, image: "/images/bouquets/bouquet-5.jpg", badge: "Скидка", category: "mono" },
  { id: 18, name: "Полевой букет", desc: "Ромашки, васильки, колоски, лаванда", price: 1900, oldPrice: null, image: "/images/bouquets/bouquet-8.jpg", badge: null, category: "mono" },
  { id: 19, name: "101 роза", desc: "101 красная роза Эквадор 70 см", price: 16500, oldPrice: null, image: "/images/bouquets/bouquet-5.jpg", badge: "Премиум", category: "mono" },

  // Авторские
  { id: 20, name: "Лавандовый вечер", desc: "Лаванда, розы, маттиола, лизиантус", price: 3800, oldPrice: null, image: "/images/bouquets/bouquet-3.jpg", badge: null, category: "author" },
  { id: 21, name: "Дикий сад", desc: "Пионовидные розы, ранункулюсы, ягоды", price: 5400, oldPrice: null, image: "/images/bouquets/bouquet-1.jpg", badge: "Новинка", category: "author" },
  { id: 22, name: "Бохо шик", desc: "Сухоцветы, пампасная трава, протея", price: 4700, oldPrice: null, image: "/images/bouquets/bouquet-8.jpg", badge: null, category: "author" },

  // Свадебные
  { id: 23, name: "Букет невесты «Классик»", desc: "Белые розы, эвкалипт, атласная лента", price: 4500, oldPrice: null, image: "/images/bouquets/bouquet-7.jpg", badge: null, category: "wedding" },
  { id: 24, name: "Букет невесты «Романтика»", desc: "Пионы, ранункулюсы, лизиантус", price: 7200, oldPrice: null, image: "/images/bouquets/bouquet-1.jpg", badge: "Премиум", category: "wedding" },
]

const sortOptions = [
  { id: "popular", label: "Популярные" },
  { id: "price-asc", label: "Сначала дешёвые" },
  { id: "price-desc", label: "Сначала дорогие" },
  { id: "new", label: "Новинки" },
]

/* ═══ COMPONENTS ═══ */

function CatalogCard({ item }: { item: typeof allBouquets[0] }) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-[0_2px_16px_rgba(54,62,79,0.06)] hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-300">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          loading="lazy"
          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-105"
        />

        {item.badge && (
          <span className={`absolute top-3 left-3 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
            item.badge === "Скидка"
              ? "bg-rose/15 text-rose"
              : "bg-gold-light text-gold"
          }`}>
            {item.badge}
          </span>
        )}

        <button
          type="button"
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center transition-all duration-200 hover:bg-white hover:scale-110"
          aria-label="В избранное"
        >
          <svg className="w-4 h-4 text-stone hover:text-rose transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>

      <div className="p-4 lg:p-5">
        <h3 className="font-heading font-bold text-ink text-base lg:text-lg truncate">{item.name}</h3>
        <p className="text-stone text-sm mt-1 line-clamp-1">{item.desc}</p>

        <div className="flex items-center gap-2 mt-3">
          <span className="text-gold font-semibold text-lg tabular-nums">
            {item.price.toLocaleString("ru-RU")} ₽
          </span>
          {item.oldPrice && (
            <span className="text-stone text-sm line-through tabular-nums">
              {item.oldPrice.toLocaleString("ru-RU")} ₽
            </span>
          )}
        </div>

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

/* ═══ PAGE ═══ */

export default function CatalogPage() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [activeSort, setActiveSort] = useState("popular")
  const [isVisible, setIsVisible] = useState(false)
  const headerRef = useRef<HTMLDivElement>(null)

  useEffect(() => { setIsVisible(true) }, [])

  const filtered = activeCategory === "all"
    ? allBouquets
    : allBouquets.filter((b) => b.category === activeCategory)

  const sorted = [...filtered].sort((a, b) => {
    if (activeSort === "price-asc") return a.price - b.price
    if (activeSort === "price-desc") return b.price - a.price
    if (activeSort === "new") return b.id - a.id
    return 0
  })

  const activeLabel = categories.find((c) => c.id === activeCategory)?.label || "Все"

  return (
    <>
      <Navbar />

      {/* Hero Banner */}
      <div className="relative bg-sage-dark pt-28 pb-16 lg:pt-36 lg:pb-20 overflow-hidden">
        <Image
          src="/images/hero.jpg"
          alt=""
          fill
          priority
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-sage-dark/80 to-sage-dark/50" />
        <div className="relative max-w-[1400px] mx-auto px-5 md:px-10 lg:px-16">
          <div ref={headerRef}>
            <nav className={`flex items-center gap-2 text-white/40 text-sm mb-6 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
              <Link href="/" className="hover:text-white transition-colors">Главная</Link>
              <span>/</span>
              <span className="text-white/70">Каталог</span>
            </nav>

            <h1
              className={`font-heading font-extrabold text-white text-4xl md:text-5xl lg:text-6xl mb-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
              style={{ animationDelay: "0.1s" }}
            >
              Каталог букетов
            </h1>
            <p
              className={`text-white/60 text-lg max-w-[500px] ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
              style={{ animationDelay: "0.15s" }}
            >
              {sorted.length} {sorted.length === 1 ? "букет" : sorted.length < 5 ? "букета" : "букетов"} в категории «{activeLabel}»
            </p>
          </div>
        </div>
      </div>

      <main id="main-content" className="bg-ivory py-10 lg:py-14">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-16">
          {/* Filters bar */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8 lg:mb-10">
            {/* Category Pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => { setActiveCategory(cat.id); }}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    activeCategory === cat.id
                      ? "bg-sage-dark text-white shadow-[0_2px_8px_rgba(125,122,150,0.2)]"
                      : "bg-white text-graphite border border-border hover:border-sage hover:text-sage"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Sort */}
            <select
              value={activeSort}
              onChange={(e) => setActiveSort(e.target.value)}
              className="px-4 py-2.5 rounded-lg border border-border bg-white text-ink text-sm appearance-none focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/20 transition-all duration-200 bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%239090A8%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M6%209l6%206%206-6%22/%3E%3C/svg%3E')] bg-[length:20px] bg-[right_12px_center] bg-no-repeat pr-10 w-full lg:w-auto"
            >
              {sortOptions.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </div>

          {/* Grid */}
          {sorted.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
              {sorted.map((item) => (
                <CatalogCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-stone text-lg">В этой категории пока нет букетов</p>
              <button
                onClick={() => setActiveCategory("all")}
                className="mt-4 text-sage font-semibold hover:text-gold transition-colors"
              >
                Показать все
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  )
}
