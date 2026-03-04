import Link from "next/link"

const navLinks = [
  { label: "О нас", href: "/#about" },
  { label: "Каталог", href: "/#catalog" },
  { label: "Галерея", href: "/#gallery" },
  { label: "Отзывы", href: "/#testimonials" },
  { label: "Контакты", href: "/#contact" },
]

const serviceLinks = [
  { label: "Букеты", href: "/catalog" },
  { label: "Свадебная флористика", href: "/wedding" },
  { label: "Подарочные наборы", href: "/gifts" },
  { label: "Корпоративным клиентам", href: "/corporate" },
  { label: "Оформление мероприятий", href: "/events" },
]

export function Footer() {
  return (
    <footer className="bg-sage-dark pt-10 md:pt-16 pb-8">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-16">
        {/* Mobile: compact 2-column layout */}
        <div className="md:hidden">
          {/* Logo */}
          <div className="flex items-center gap-2 mb-6">
            <span className="text-white font-serif font-bold text-xl">Ф</span>
            <span className="text-white font-heading font-bold text-base tracking-tight">
              Флористика №1
            </span>
          </div>

          {/* Two columns: Nav + Services */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <p className="text-white font-heading font-semibold text-xs uppercase tracking-wider mb-3">
                Навигация
              </p>
              <ul className="flex flex-col gap-1.5">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-white/55 text-sm hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-white font-heading font-semibold text-xs uppercase tracking-wider mb-3">
                Услуги
              </p>
              <ul className="flex flex-col gap-1.5">
                {serviceLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-white/55 text-sm hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact row */}
          <div className="flex flex-col gap-1 text-white/55 text-sm mb-2">
            <a href="tel:+79001234567" className="hover:text-white transition-colors">+7 (900) 123-45-67</a>
            <span>Ежедневно 8:00 — 22:00</span>
          </div>
        </div>

        {/* Desktop: original 4-column grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Logo + Description */}
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="text-white font-serif font-bold text-xl">Ф</span>
              <span className="text-white font-heading font-bold text-base tracking-tight">
                Флористика №1
              </span>
            </Link>
            <p className="text-white/55 text-sm mt-4 leading-relaxed max-w-[280px]">
              Авторские букеты и свежие цветы каждый день. Доставка по городу за 90 минут.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="text-white font-heading font-semibold text-sm uppercase tracking-wider mb-4">
              Навигация
            </p>
            <ul className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/55 text-sm hover:text-white hover:translate-x-1 transition-all duration-200 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-white font-heading font-semibold text-sm uppercase tracking-wider mb-4">
              Услуги
            </p>
            <ul className="flex flex-col gap-2.5">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/55 text-sm hover:text-white hover:translate-x-1 transition-all duration-200 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white font-heading font-semibold text-sm uppercase tracking-wider mb-4">
              Контакты
            </p>
            <ul className="flex flex-col gap-2.5 text-white/55 text-sm">
              <li>г. Выкса, ул. Островского, д. 17</li>
              <li>
                <a href="tel:+79001234567" className="hover:text-white transition-colors">
                  +7 (900) 123-45-67
                </a>
              </li>
              <li>
                <a href="mailto:info@floristika1.ru" className="hover:text-white transition-colors">
                  info@floristika1.ru
                </a>
              </li>
              <li>Ежедневно 8:00 — 22:00</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-8 md:mt-12 pt-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/35 text-sm">
            &copy; {new Date().getFullYear()} Флористика №1. Все права защищены.
          </p>

          {/* Social */}
          <div className="flex gap-3">
            {[
              { label: "Instagram", href: "#", d: "M2 2h20v20H2zM12 7a5 5 0 100 10 5 5 0 000-10z" },
              { label: "WhatsApp", href: "https://wa.me/79001234567", d: "M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" },
              { label: "Telegram", href: "https://t.me/floristika1", d: "M21.2 4.4L2.4 10.8c-.6.2-.6 1.1 0 1.3l4.6 1.7 1.7 5.5c.1.4.6.6.9.3l2.5-2 4.9 3.6c.5.4 1.2.1 1.3-.5l3-14.9c.2-.6-.4-1.2-1.1-.9z" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/50 transition-all duration-300 hover:bg-gold hover:text-white"
                aria-label={s.label}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={s.d} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
