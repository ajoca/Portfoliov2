
'use client'
import { useMemo, useState } from 'react'
import type { Repo } from '@/lib/github'
import RepoCard from './RepoCard'
import Filters from './Filters'
import { motion } from 'framer-motion'

export default function RepoGrid({ repos }: { repos: Repo[] }) {
  const [filters, setFilters] = useState<{q:string, lang:string}>({ q: '', lang: 'All' })
  const filtered = useMemo(() => {
    const q = filters.q.toLowerCase()
    return repos.filter(r => {
      const matchQ = !q || r.name.toLowerCase().includes(q) || (r.description || '').toLowerCase().includes(q)
      const matchLang = filters.lang === 'All' || r.language === filters.lang
      return matchQ && matchLang
    })
  }, [repos, filters])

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
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <div className="space-y-6">
      <Filters repos={repos} onChange={setFilters} />
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {filtered.map(repo => (
          <motion.div key={(repo.id || repo.html_url)} variants={item}>
            <RepoCard repo={repo} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
