import { PROJECT_ORDER } from './project-order'
import type { HomeData, ProjectPage } from './types'

export interface CommandEntry {
  name: string
  href: string
  zh: string
  en: string
  tags: string[]
  copyZh: string
  copyEn: string
}

function copyText(source: string | { zh: string; en: string }): { zh: string; en: string } {
  return typeof source === 'string' ? { zh: source, en: source } : source
}

export function buildCommandIndex(projects: ProjectPage[], home: HomeData): CommandEntry[] {
  const cards = new Map(home.projects.groups.flatMap((group) => group.items.map((item) => [item.slug, item] as const)))
  const rank = new Map(PROJECT_ORDER.map((slug, index) => [slug, index] as const))

  return [...projects]
    .sort((a, b) => (rank.get(a.slug) ?? 99) - (rank.get(b.slug) ?? 99))
    .map((project) => {
      const card = cards.get(project.slug)
      const tab = project.hero.install.tabs?.[0]
      const copy = copyText(tab?.command || project.hero.install.copy || project.repo)
      return {
        name: project.name,
        href: `/projects/${project.slug}/`,
        zh: card?.desc.zh || project.description.zh,
        en: card?.desc.en || project.description.en,
        tags: [...(card?.meta ?? []).flatMap((meta) => (typeof meta === 'string' ? [meta] : [meta.zh, meta.en])), ...project.hero.badges.map((badge) => badge.text), ...project.slug.split('-')],
        copyZh: copy.zh,
        copyEn: copy.en,
      }
    })
}
