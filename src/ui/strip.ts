/**
 * The exhibit strip underlines the exhibit being read: the last one whose top has
 * passed just under the sticky top bar, where a strip link lands it. The landing
 * line is the page's `scroll-padding-block-start` (6rem, 96px); a few pixels more
 * absorb fractional scroll positions.
 */
const LANDING_LINE = 104

export function trackExhibitStrip(): void {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.exhibit-strip-item'))
  const targets = links.map((link) => document.getElementById(link.hash.slice(1)))
  let frame = 0
  const update = (): void => {
    frame = 0
    let current = -1
    targets.forEach((target, index) => {
      if (target && target.getBoundingClientRect().top <= LANDING_LINE) current = index
    })
    links.forEach((link, index) => {
      if (index === current) link.setAttribute('aria-current', 'true')
      else link.removeAttribute('aria-current')
    })
  }
  window.addEventListener(
    'scroll',
    () => {
      if (!frame) frame = requestAnimationFrame(update)
    },
    { passive: true },
  )
  update()
}
