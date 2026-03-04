"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

function useCounter(end: number, duration: number, trigger: boolean) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!trigger) return
    let start: number | null = null
    let raf: number
    const step = (ts: number) => {
      if (!start) start = ts
      const p = Math.min((ts - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setCount(Math.floor(eased * end))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [end, duration, trigger])
  return count
}

function StatCounter({ value, suffix, label, trigger, delay, border }: {
  value: number; suffix?: string; label: string; trigger: boolean; delay: number; border?: boolean
}) {
  const count = useCounter(value, 2000 + delay, trigger)
  return (
    <div className={`text-center ${border ? "border-x border-border" : ""}`}>
      <p className="font-heading font-bold text-sage text-2xl lg:text-4xl tabular-nums">
        {count}{suffix}
      </p>
      <p className="text-graphite text-xs lg:text-sm mt-1">{label}</p>
    </div>
  )
}

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="about" className="bg-ivory py-20 lg:py-28">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-20 items-center">
          {/* Left — Content */}
          <div className={`lg:pr-10 ${isVisible ? "animate-fade-in-left" : "opacity-0"}`}>
            <span className="inline-block font-heading font-bold text-sm text-sage uppercase tracking-[3px] mb-6">
              О компании
            </span>

            <h2 className="font-heading font-extrabold text-ink text-3xl md:text-4xl lg:text-5xl leading-tight mb-8">
              <span className="text-balance">Цветочная мастерская с&nbsp;душой</span>
            </h2>

            <div className="space-y-5 mb-8">
              <p className="text-graphite text-lg leading-relaxed max-w-[600px]">
                Мы работаем с цветами каждый день, отбирая лучшие сорта у проверенных поставщиков. Каждый букет собирается вручную нашими флористами с&nbsp;вниманием к&nbsp;каждой детали.
              </p>
              <p className="text-graphite text-lg leading-relaxed max-w-[600px]">
                От классических роз до экзотических композиций — мы создаём букеты, которые вызывают эмоции и&nbsp;запоминаются надолго.
              </p>
              <p className="text-graphite text-lg leading-relaxed max-w-[600px]">
                Свежесть гарантирована: цветы поступают напрямую с&nbsp;плантаций и хранятся в&nbsp;специальных холодильных камерах.
              </p>
            </div>

          </div>

          {/* Right — Blob Image + Stats */}
          <div className={`relative ${isVisible ? "animate-fade-in-right" : "opacity-0"}`}>
            <svg width="0" height="0" className="absolute">
              <defs>
                <clipPath id="blob-clip" clipPathUnits="objectBoundingBox">
                  <path d="M0.44,0.02 C0.58,-0.01 0.78,0.04 0.89,0.13 C1.0,0.22 1.02,0.38 0.99,0.53 C0.96,0.68 0.97,0.82 0.88,0.91 C0.79,1.0 0.62,1.02 0.46,0.99 C0.3,0.96 0.16,0.95 0.08,0.84 C0.0,0.73 -0.02,0.56 0.03,0.41 C0.08,0.26 0.18,0.14 0.3,0.07 C0.35,0.04 0.39,0.03 0.44,0.02" />
                </clipPath>
              </defs>
            </svg>

            <div className="relative flex flex-col items-center">
              {/* Decorative dots */}
              <div className="absolute -top-3 -right-2 w-2 h-2 rounded-full bg-sage opacity-20" />
              <div className="absolute top-8 -right-5 w-3 h-3 rounded-full bg-gold opacity-25" />
              <div className="absolute -top-5 right-16 w-1.5 h-1.5 rounded-full bg-sage opacity-15" />
              <div className="absolute top-20 -left-4 w-2.5 h-2.5 rounded-full bg-gold opacity-20" />
              <div className="absolute -bottom-16 left-8 w-2 h-2 rounded-full bg-sage opacity-15" />
              <div className="absolute bottom-4 -right-3 w-1.5 h-1.5 rounded-full bg-gold opacity-20" />

              {/* Background accent blob */}
              <div
                className="absolute inset-0 translate-x-5 translate-y-5"
                style={{
                  clipPath: "url(#blob-clip)",
                  backgroundColor: "rgba(199, 196, 212, 0.2)",
                }}
              >
                <div className="w-full h-full" />
              </div>

              {/* Image blob */}
              <div
                className="relative h-[360px] lg:h-[460px] w-full"
                style={{ clipPath: "url(#blob-clip)" }}
              >
                <Image
                  src="/images/about.jpg"
                  alt="Флорист за работой"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  loading="lazy"
                  className="object-cover"
                />
              </div>

              {/* Stats Card */}
              <div className="relative -mt-6 z-10 w-[90%] mx-auto bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] px-6 py-5 lg:px-8 lg:py-6">
                <div className="grid grid-cols-3 gap-4 lg:gap-6">
                  <StatCounter value={150} suffix="+" label="букетов в наличии" trigger={isVisible} delay={0} />
                  <StatCounter value={90} label="мин доставка" trigger={isVisible} delay={200} border />
                  <StatCounter value={3} label="бренда" trigger={isVisible} delay={400} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
