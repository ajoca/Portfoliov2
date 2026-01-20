import HeroGSAP from '@/components/HeroGSAP'
import { getRepos, getUser, getPinnedRepos } from '@/lib/github'
import Container from '@/components/Container'
import KPIs from '@/components/KPIs'
import RepoGrid from '@/components/RepoGrid'
import FeaturedGrid from '@/components/FeaturedGrid'
import SectionTitle from '@/components/SectionTitle'
import { getTranslations } from 'next-intl/server'

export default async function Page() {
  const t = await getTranslations('home')
  const user = await getUser('ajoca')
  const repos = await getRepos('ajoca')
  const pinned = await getPinnedRepos('ajoca')
  const sorted = [...repos].sort((a,b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
  const featured = pinned?.length ? pinned : sorted.slice(0, 10) // Show pinned or top 10 recent if no pinned

  return (
    <main>
      <HeroGSAP avatar={user?.avatar_url} name={user?.name || user?.login || 'Alan Canto'} bio={user?.bio || null} />
      <section className="py-10">
        <Container>
          <KPIs repos={user.public_repos} followers={user.followers} following={user.following} />
          <FeaturedGrid repos={featured} />
          <div className="mt-10">
            <SectionTitle>{t('projects')}</SectionTitle>
            <RepoGrid repos={sorted} />
          </div>
        </Container>
      </section>
    </main>
  )
}