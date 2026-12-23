import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const DEC = new Date('2026-12-15T12:00:00');
const JUL = new Date('2026-07-15T12:00:00');

test('in winter the site turns wintry and snow falls, with a switch to turn it off', async ({ page }) => {
  await page.clock.setFixedTime(DEC);
  await page.goto('./');
  await expect(page.locator('html')).toHaveClass(/\bwinter\b/);
  await expect(page.locator('canvas#snow')).toHaveCount(1);
  const toggle = page.getByRole('button', { name: /snow/i });
  await expect(toggle).toBeVisible();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.snow-ctl')).toHaveText('Snow on'); // just the switch, no instructions
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await page.reload();
  await expect(page.getByRole('button', { name: /snow/i })).toHaveAttribute('aria-pressed', 'false'); // remembered
});

test('outside winter the site looks as usual, with no snow', async ({ page }) => {
  await page.clock.setFixedTime(JUL);
  await page.goto('./');
  await expect(page.locator('html')).not.toHaveClass(/\bwinter\b/);
  await expect(page.getByRole('button', { name: /snow/i })).toBeHidden();
});

test('visitors who prefer less motion get no falling snow unless they turn it on', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.clock.setFixedTime(DEC);
  await page.goto('./');
  await expect(page.getByRole('button', { name: /snow/i })).toHaveAttribute('aria-pressed', 'false');
});

for (const scheme of ['light', 'dark'] as const) {
  test(`winter colors pass the accessibility check (${scheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme });
    await page.clock.setFixedTime(DEC);
    for (const route of ['', 'about']) {
      await page.goto(route);
      await page.waitForTimeout(900);
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      const bad = violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
      expect(bad, bad.join('\n')).toEqual([]);
    }
  });
}
