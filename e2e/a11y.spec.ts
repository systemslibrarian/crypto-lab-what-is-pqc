import { expect, test } from '@playwright/test'
import { assertThisLab } from './identity'

import {
  boot,
  driveAllStates,
  expectBaselineNotStale,
  NARROW,
  PHONE,
  reportCollected,
  watchPageErrors,
  WIDE,
} from './gate'

/**
 * WCAG 2.1 A/AA regression gate.
 *
 * The lab is driven along everything it teaches: the arrival state with both
 * exchanges already run and every disclosure shut; the shared skip link focused;
 * each of the eight disclosures opened through its own `<summary>` and shut again,
 * then all eight open at once; the intro's primary action focused; panel 1 and
 * panel 2 re-run; panel 3 untouched, broken, put back, broken again and then
 * retired by a fresh run of panel 2 — driven from the KEYBOARD, because this
 * panel's defect was a keyboard defect; panel 4 on the honest key, on the impostor
 * fixture, and with the impostor radio focused inside that alarm-toned region; a
 * primary button and a shared top bar control hovered; a button and an outbound
 * link focused; and both prediction prompts guessed wrong, graded, then corrected and
 * re-graded, which is the only place the `open` and prediction-`trap` tones are
 * painted at all. Thirty states, each scanned by nine oracles, at three widths.
 *
 * THE DISCLOSURES ARE OPENED THROUGH THEIR SUMMARIES, one at a time, and the shut
 * state is scanned too. The fleet gate this replaces stripped every `[hidden]` and
 * set every `<details>.open` from script before its only scan, which measures a
 * rendering no reader can reach and never measures the one every reader arrives at.
 * That the content inside them is genuinely measured was checked rather than
 * assumed: degrading a colour used ONLY inside a closed disclosure
 * (`.glossary dd`) made this gate fail naming `.glossary > dd:nth-child(2)`, with
 * the build still succeeding.
 *
 * THREE WIDTHS, AND THE THIRD IS THE ONE THAT MATTERS. 1280 is desktop. 390 is a
 * current phone, which is where most readers of a beginner on-ramp will actually
 * arrive. 320 is the width WCAG 1.4.10 names — 320 CSS pixels, equivalent to
 * 1280px at 400% zoom — and it is the only one of the three that exercises this
 * lab's `auto-fit` grids at their minimum, where an unbreakable monospace run
 * pushes the document sideways.
 *
 * See `gate.ts` for why nothing is injected into the page (the old fleet gate's
 * `addStyleTag` motion kill bypassed the stylesheet's own reduced-motion block,
 * so the rendering reduced-motion readers get was never the one scanned), why the
 * lab's defaults are asserted rather than assumed, and why `violations` is not the
 * whole oracle.
 */
for (const [name, viewport] of [
  ['1280px desktop', WIDE],
  ['390px phone', PHONE],
  ['320px, the WCAG 1.4.10 floor', NARROW],
] as const) {
  test(`keyboard entry reaches the first exchange at ${name}`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await assertThisLab(page)

    await page.keyboard.press('Tab')
    await expect(page.locator('a.cl-skip-link')).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.locator('#app')).toBeFocused()

    // Dismissing the notice returns focus to the student's starting action.
    await page.locator('#curve-status-dismiss').click()
    await expect(page.locator('#start-here')).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.locator('#panel-classical')).toBeFocused()
    await expect(page).toHaveURL(/#panel-classical$/)

    const heading = await page.locator('#classical-title').boundingBox()
    const header = await page.locator('.cl-topbar').boundingBox()
    expect(heading).not.toBeNull()
    expect(header).not.toBeNull()
    expect(heading!.y).toBeGreaterThanOrEqual(header!.y + header!.height)

    await page.keyboard.press('Tab')
    await expect(page.locator('#classical-run')).toBeFocused()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width)
  })

  test(`no WCAG A/AA violations at ${name}`, async ({ page }) => {
    const errors = watchPageErrors(page)
    await page.setViewportSize(viewport)
    await boot(page)
    await driveAllStates(page, `${viewport.width}px`)
    expect(errors, errors.join('\n')).toEqual([])
    expectBaselineNotStale()
    reportCollected()
  })
}
