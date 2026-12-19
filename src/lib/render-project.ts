import { renderSkills } from './render-skills'
import { dictScript, Loc } from './loc'
import type { CommandEntry } from './command-index'
import {
  renderCommandDock,
  renderFooter,
  renderMotionChrome,
  renderProjectNav,
  renderProjectSwitch,
  renderSection,
  renderDetailHero,
  renderInspectSection,
  sharedDict,
} from './sections'
import type { ProjectPage } from './types'

export interface ProjectNeighbour {
  name: string
  href: string
}

export function renderProject(
  page: ProjectPage,
  neighbours?: { prev?: ProjectNeighbour; next?: ProjectNeighbour },
  commands: CommandEntry[] = [],
): { markup: string; dict: Record<string, { zh: string; en: string }> } {
  const loc = new Loc()
  const sections = page.sections.map((section, index) => renderSection(section, loc, index)).join('\n')
  const markup = `${renderMotionChrome()}
<div class="page" id="page">
${renderProjectNav(loc, page.name)}
<main id="main" class="page-main">
${renderDetailHero(loc, page)}
${renderInspectSection(loc, page)}
${page.slug === 'rinova-skills' ? renderSkills(loc, page) : sections}
${renderProjectSwitch(loc, neighbours)}
${renderFooter(loc, { repo: page.footer?.repo || page.repo, license: page.footer?.license })}
</main>
</div>
${renderCommandDock(loc, commands)}
${dictScript({ ...sharedDict(), ...loc.dict })}`
  return { markup, dict: { ...sharedDict(), ...loc.dict } }
}
