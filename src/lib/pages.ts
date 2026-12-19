import { home } from '../data/home'
import { page as hermesWindowsMigration } from '../data/projects/hermes-windows-migration'
import { page as hermesWechatIntegration } from '../data/projects/hermes-wechat-integration'
import { page as rinaHermesAcp } from '../data/projects/rina-hermes-acp'
import { page as axureUtilities } from '../data/projects/axure-utilities'
import { page as rinovaPlayground } from '../data/projects/rinova-playground'
import { page as rinovaDevtools } from '../data/projects/rinova-devtools'
import { page as rinovaVoid } from '../data/projects/rinova-void'
import { page as rinovaSkills } from '../data/projects/rinova-skills'
import { buildCommandIndex } from './command-index'
import { renderHome } from './render-home'
import { renderProject } from './render-project'
import type { ProjectPage } from './types'

const projects: ProjectPage[] = [
  hermesWindowsMigration,
  hermesWechatIntegration,
  rinaHermesAcp,
  axureUtilities,
  rinovaPlayground,
  rinovaDevtools,
  rinovaVoid,
  rinovaSkills,
]

const commands = buildCommandIndex(projects, home)

export const projectSlugs = projects.map((project) => project.slug)

export function resolvePage(relativePath: string): {
  title: string
  titleEn: string
  descriptionEn: string
  description: string
  markup: string | null
} | null {
  if (relativePath === 'index.html') {
    const { markup } = renderHome(home, commands)
    return {
      title: home.brand + ' — 开源工坊',
      titleEn: home.brand + ' — Open Source Atelier',
      description: home.about.desc.zh,
      descriptionEn: home.about.desc.en,
      markup,
    }
  }

  const match = /^projects\/([^/]+)\/index\.html$/.exec(relativePath)
  if (!match) return null
  const index = projects.findIndex((project) => project.slug === match[1])
  if (index === -1) return null
  const project = projects[index]
  const at = (i: number) => {
    const item = projects[(i + projects.length) % projects.length]
    return { name: item.name, href: `/projects/${item.slug}/` }
  }
  const { markup } = renderProject(project, { prev: at(index - 1), next: at(index + 1) }, commands)
  return {
    title: project.title + ' | ' + home.brand,
    titleEn: project.name + ' | ' + home.brand,
    description: project.description.zh,
    descriptionEn: project.description.en,
    markup,
  }
}
