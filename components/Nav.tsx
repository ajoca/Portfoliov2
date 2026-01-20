'use client'
import Link from 'next/link'
import { useTheme } from 'next-themes'
import { Github, Moon, SunMedium, Mail, Home, BookOpenText, User, Languages } from 'lucide-react'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { usePathname } from 'next/navigation'

export default function Nav() {
  const { theme, setTheme } = useTheme()
  const t = useTranslations('nav')
  const pathname = usePathname()

  const currentLocale = pathname.startsWith('/es') ? 'es' : 'en'
  const newLocale = currentLocale === 'en' ? 'es' : 'en'
  const newPath = pathname.replace(`/${currentLocale}`, `/${newLocale}`) || `/${newLocale}`

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-white/10 bg-black/60 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-white">
            <Home className="h-4 w-4" /> <span>Alan Canto</span>
          </Link>

          {/* Links SIEMPRE visibles (mobile + desktop) */}
          <div className="flex items-center gap-4 text-sm text-white/80 overflow-x-auto no-scrollbar">
            <Link href="/about" className="hover:text-white flex items-center gap-1"><User className="h-4 w-4" /> <span>{t('about')}</span></Link>
            <Link href="/blog" className="hover:text-white flex items-center gap-1"><BookOpenText className="h-4 w-4" /> <span>{t('blog')}</span></Link>
            <Link href="/contact" className="hover:text-white flex items-center gap-1"><Mail className="h-4 w-4" /> <span>{t('contact')}</span></Link>
          </div>
        </div>

        {/* Acciones (íconos en mobile) */}
        <div className="flex items-center gap-2">
          <Link
            href={newPath}
            className="rounded-xl border border-white/10 px-3 py-1.5 text-sm hover:bg-white/5 flex items-center gap-2"
            aria-label="Cambiar idioma"
            title="Cambiar idioma"
          >
            <Languages className="h-4 w-4" />
            <span className="hidden sm:inline">{newLocale.toUpperCase()}</span>
          </Link>
          <a
            href="https://github.com/ajoca"
            target="_blank"
            className="rounded-xl border border-white/10 px-3 py-1.5 text-sm hover:bg-white/5 flex items-center gap-2"
            aria-label="GitHub"
            title="GitHub"
          >
            <Github className="h-4 w-4" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <button
            className="rounded-xl border border-white/10 px-3 py-1.5 text-sm hover:bg-white/5 flex items-center gap-2"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Cambiar tema"
            title="Cambiar tema"
          >
            {theme === 'dark' ? <SunMedium className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </div>

      <motion.div className="h-px w-full bg-gradient-to-r from-transparent via-white/30 to-transparent" layoutId="nav-underline" />
    </nav>
  )
}
