const OUTER = `<circle class="solaris-outer" cx="16" cy="16" r="12.5" stroke="#F4F4F6" stroke-width="1.8"/>`
const BEAM = `<path class="slingshot-outer-beam" d="M16 3.5 A12.5 12.5 0 1 1 15.999 3.5" stroke-width="2.1" stroke-linecap="round"/>`
const ORBIT_PATH = `<path d="M16 8.5 A7.5 7.5 0 1 1 8.5 16" stroke="#F4F4F6" stroke-width="1.75" stroke-linecap="round"/>`
const SATELLITE = `<circle cx="9.6" cy="11.2" r="1.7" fill="#E8A855"/>`

export function solaris(size = 24, motion: 'still' | 'slingshot' = 'still'): string {
  const beam = motion === 'slingshot' ? BEAM : ''
  const orbit = motion === 'slingshot' ? 'solaris-orbit slingshot-inner' : 'solaris-orbit nav-orbit'
  const core = motion === 'slingshot' ? 'solaris-core slingshot-core' : 'solaris-core nav-core'
  return `<svg class="solaris" width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" aria-hidden="true">${OUTER}${beam}<g class="${orbit}">${ORBIT_PATH}${SATELLITE}</g><circle class="${core}" cx="16" cy="16" r="3.4" fill="#E8A855"/></svg>`
}

export function solarisNav(): string {
  return `<svg class="solaris" width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true">${OUTER}<path class="nav-beam" d="M16 3.5 A12.5 12.5 0 1 1 15.999 3.5" stroke-width="2.1" stroke-linecap="round"/><g class="solaris-orbit nav-orbit">${ORBIT_PATH}${SATELLITE}</g><circle class="solaris-core nav-core" cx="16" cy="16" r="3.4" fill="#E8A855"/></svg>`
}

export function solarisMini(): string {
  return `<svg class="solaris-mini" viewBox="0 0 32 32" fill="none" aria-hidden="true"><circle class="mini-shock" cx="16" cy="16" r="13" stroke="#5EEAD4" stroke-width="1.5"/><circle cx="16" cy="16" r="12.5" stroke="currentColor" stroke-opacity="0.35" stroke-width="2"/><path class="mini-beam" d="M16 3.5 A12.5 12.5 0 1 1 15.999 3.5" stroke-width="2.4" stroke-linecap="round"/><g class="mini-orbit"><path d="M16 8.5 A7.5 7.5 0 1 1 8.5 16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="9.6" cy="11.2" r="2" fill="#E8A855"/></g><circle class="mini-core" cx="16" cy="16" r="3.6" fill="#E8A855"/></svg>`
}

export function solarisSlingshot(): string {
  return `<svg class="slingshot-svg" viewBox="0 0 32 32" fill="none" aria-hidden="true"><circle cx="16" cy="16" r="12.5" stroke="rgba(244,244,246,0.14)" stroke-width="1.6"/><path class="slingshot-outer-beam" d="M16 3.5 A12.5 12.5 0 1 1 15.999 3.5" stroke-width="2.1" stroke-linecap="round"/><g class="slingshot-inner"><path d="M16 8.5 A7.5 7.5 0 1 1 8.5 16" stroke="#F4F4F6" stroke-width="1.75" stroke-linecap="round"/><circle cx="9.6" cy="11.2" r="1.8" fill="#E8A855"/></g><circle class="slingshot-core" cx="16" cy="16" r="3.4" fill="#E8A855"/></svg>`
}

export function solarisGyro(mini = false): string {
  const scene = mini ? 'gyro-scene is-mini' : 'gyro-scene'
  return `<div class="${scene}" aria-hidden="true"><div class="gyro-plane-1"><svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="12.5" stroke="rgba(244,244,246,0.78)" stroke-width="1.7"/></svg></div><div class="gyro-plane-2"><svg viewBox="0 0 32 32" fill="none"><path d="M16 8.5 A7.5 7.5 0 1 1 8.5 16" stroke="#E8A855" stroke-width="1.8" stroke-linecap="round"/><circle cx="9.6" cy="11.2" r="1.8" fill="#F7D49C"/></svg></div><div class="gyro-plane-core"><svg viewBox="0 0 32 32" fill="none"><circle class="radar-ping" cx="16" cy="16" r="11" stroke="#E8A855" stroke-width="1"/><circle cx="16" cy="16" r="3.4" fill="#E8A855"/></svg></div></div>`
}

export function introCelestial(): string {
  return `<div class="intro-celestial" data-intro aria-hidden="true">
  <div class="intro-flare"></div>
  <div class="intro-shock intro-shock-1"></div>
  <div class="intro-shock intro-shock-2"></div>
  <div class="intro-stage">
    <div class="intro-corona"></div>
    <div class="intro-layer intro-outer"><svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="12.5" stroke="#F4F4F6" stroke-width="1.8"/></svg></div>
    <div class="intro-layer intro-inner"><svg viewBox="0 0 32 32" fill="none"><path d="M16 8.5 A7.5 7.5 0 1 1 8.5 16" stroke="#F4F4F6" stroke-width="1.75" stroke-linecap="round"/><circle cx="9.6" cy="11.2" r="1.7" fill="#E8A855"/></svg></div>
    <div class="intro-layer intro-core"><svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="3.4" fill="#E8A855"/></svg></div>
  </div>
  <div class="intro-wordmark">JOVE RINA ATELIER</div>
</div>`
}
