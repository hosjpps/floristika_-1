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
            <span className="text-white font-heading font-bold text-base tracking-tight">
              Оптовая база цветов # 1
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
            <a href="tel:+79861683502" className="hover:text-white transition-colors">+7 (986) 168-35-02</a>
            <span>Ежедневно 8:00 — 21:00</span>
          </div>
        </div>

        {/* Desktop: original 4-column grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Logo + Description */}
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="text-white font-heading font-bold text-base tracking-tight">
                Оптовая база цветов # 1
              </span>
            </Link>
            <p className="text-white/55 text-sm mt-4 leading-relaxed max-w-[280px]">
              Оптовая база цветов. Розы от 149 ₽, хризантемы от 180 ₽. Доставка за 60 минут.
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
              <li>г. Выкса, ул. Островского, д. 52А</li>
              <li>
                <a href="tel:+79861683502" className="hover:text-white transition-colors">
                  +7 (986) 168-35-02
                </a>
              </li>
              <li>
                <a href="https://vk.com/optbazacvetov1" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  ВКонтакте
                </a>
              </li>
              <li>Ежедневно 8:00 — 21:00</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-8 md:mt-12 pt-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/35 text-sm">
            &copy; {new Date().getFullYear()} Оптовая база цветов # 1. Все права защищены.
          </p>

          {/* Social */}
          <div className="flex gap-3">
            {/* Telegram */}
            <a href="https://t.me/optbazacvetov1" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/50 transition-all duration-300 hover:bg-[#0088cc] hover:text-white" aria-label="Telegram">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
            </a>
            {/* MAX */}
            <a href="https://max.me/optbazacvetov1" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/50 transition-all duration-300 hover:bg-[#168DE2] hover:text-white" aria-label="MAX">
              <span className="text-xs font-bold">M</span>
            </a>
            {/* VK */}
            <a href="https://vk.com/optbazacvetov1" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/50 transition-all duration-300 hover:bg-[#0077FF] hover:text-white" aria-label="ВКонтакте">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.864-.525-2.05-1.727-1.033-1-1.49-1.135-1.744-1.135-.356 0-.458.102-.458.593v1.575c0 .424-.135.678-1.253.678-1.846 0-3.896-1.12-5.335-3.202C4.624 10.857 4.03 8.57 4.03 8.096c0-.254.102-.491.593-.491h1.744c.44 0 .61.203.78.678.847 2.46 2.274 4.617 2.86 4.617.22 0 .322-.102.322-.66V9.721c-.068-1.186-.695-1.287-.695-1.71 0-.204.17-.407.44-.407h2.744c.373 0 .508.203.508.643v3.473c0 .372.17.508.271.508.22 0 .407-.136.813-.542 1.253-1.406 2.148-3.574 2.148-3.574.119-.254.322-.491.763-.491h1.744c.525 0 .644.27.525.643-.22 1.017-2.354 4.031-2.354 4.031-.186.305-.254.44 0 .78.186.254.796.779 1.203 1.253.745.847 1.32 1.558 1.473 2.05.17.491-.085.745-.576.745z"/></svg>
            </a>
            {/* Телефон */}
            <a href="tel:+79861683502" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/50 transition-all duration-300 hover:bg-gold hover:text-white" aria-label="Позвонить">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
