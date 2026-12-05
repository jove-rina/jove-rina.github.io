import type { SchematicKind } from './types'

const OPEN = `<svg class="schematic-svg" viewBox="0 0 640 162" fill="none" aria-hidden="true">`
const CLOSE = `</svg>`

const FRAMES: Record<SchematicKind, string> = {
  playground: `${OPEN}
    <rect x="10" y="10" width="620" height="142" rx="8" stroke="currentColor"/>
    <path d="M10 32 H630" stroke="currentColor"/>
    <circle cx="26" cy="21" r="2.4" fill="#E8A855"/>
    <circle cx="38" cy="21" r="2.2" stroke="currentColor"/>
    <circle cx="50" cy="21" r="2.2" stroke="currentColor"/>
    <path d="M148 32 V152" stroke="currentColor"/>
    <path d="M24 50 H128 M24 66 H112 M24 82 H120 M24 98 H96" stroke="currentColor" stroke-linecap="round"/>
    <rect x="166" y="46" width="292" height="62" rx="6" stroke="currentColor"/>
    <path d="M182 68 H332 M182 84 H286" stroke="currentColor" stroke-linecap="round"/>
    <rect x="166" y="118" width="140" height="22" rx="5" stroke="currentColor"/>
    <rect x="314" y="118" width="144" height="22" rx="5" stroke="currentColor"/>
    <rect x="474" y="46" width="140" height="94" rx="6" stroke="currentColor"/>
    <path d="M490 66 H590 M490 82 H560 M490 98 H578 M490 114 H540" stroke="currentColor" stroke-linecap="round"/>
  ${CLOSE}`,
  'ide-acp': `${OPEN}
    <rect x="10" y="10" width="620" height="142" rx="8" stroke="currentColor"/>
    <path d="M10 32 H630" stroke="currentColor"/>
    <circle cx="26" cy="21" r="2.4" fill="#E8A855"/>
    <path d="M54 32 V152" stroke="currentColor"/>
    <path d="M230 32 V152" stroke="currentColor"/>
    <rect x="68" y="48" width="148" height="28" rx="6" stroke="currentColor"/>
    <rect x="68" y="84" width="148" height="28" rx="6" stroke="#E8A855"/>
    <path d="M82 98 H168" stroke="#E8A855" stroke-linecap="round"/>
    <rect x="68" y="120" width="120" height="18" rx="5" stroke="currentColor"/>
    <path d="M250 52 H600 M250 70 H540 M250 88 H580 M250 106 H500 M250 124 H560" stroke="currentColor" stroke-linecap="round"/>
  ${CLOSE}`,
  desktop: `${OPEN}
    <rect x="10" y="10" width="620" height="142" rx="8" stroke="currentColor"/>
    <path d="M10 32 H630" stroke="currentColor"/>
    <circle cx="26" cy="21" r="2.4" fill="#E8A855"/>
    <circle cx="38" cy="21" r="2.2" stroke="currentColor"/>
    <circle cx="50" cy="21" r="2.2" stroke="currentColor"/>
    <rect x="36" y="48" width="150" height="64" rx="8" stroke="currentColor"/>
    <rect x="204" y="48" width="150" height="64" rx="8" stroke="currentColor"/>
    <rect x="372" y="48" width="150" height="64" rx="8" stroke="#E8A855"/>
    <path d="M180 128 H460" stroke="currentColor" stroke-linecap="round"/>
    <rect x="292" y="118" width="56" height="18" rx="5" stroke="#E8A855"/>
  ${CLOSE}`,
  devtools: `${OPEN}
    <rect x="10" y="10" width="620" height="142" rx="8" stroke="currentColor"/>
    <path d="M10 32 H630 M10 92 H630" stroke="currentColor"/>
    <circle cx="26" cy="21" r="2.4" fill="#E8A855"/>
    <path d="M36 56 H280 M36 72 H220" stroke="currentColor" stroke-linecap="round"/>
    <rect x="28" y="104" width="72" height="18" rx="5" stroke="#E8A855"/>
    <rect x="108" y="104" width="72" height="18" rx="5" stroke="currentColor"/>
    <rect x="188" y="104" width="72" height="18" rx="5" stroke="currentColor"/>
    <path d="M300 112 H600 M300 128 H520" stroke="currentColor" stroke-linecap="round"/>
  ${CLOSE}`,
}

export function schematic(kind: SchematicKind): string {
  return FRAMES[kind]
}
