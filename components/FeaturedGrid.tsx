
'use client'
import type { Repo } from '@/lib/github'
import RepoCard from './RepoCard'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'

export default function FeaturedGrid({ repos }: { repos: Repo[] }) {
  const t = useTranslations('home')
  if (!repos?.length) return null

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const item = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1 }
  }

  return (
    <div className="mt-8">
      <h3 className="text-lg font-semibold mb-3">{t('featured')}</h3>
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {repos.map((r, i) => (
          <motion.div key={r.html_url + i} variants={item}>
            <RepoCard repo={r} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
