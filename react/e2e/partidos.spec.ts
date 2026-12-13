import { expect, test } from '@playwright/test'

test('HU-1: la portada muestra cada partido en una tarjeta con quién ganó', async ({ page }) => {
  await page.goto('/')

  const tarjetas = page.getByRole('list', { name: 'Partidos' }).getByRole('article')
  await expect(tarjetas.first()).toContainText('Fecha 1')
  await expect(tarjetas.first()).toContainText('Camba Cuá FC 2 - 1 River Plate')
  await expect(tarjetas.first()).toContainText('Ganó Camba Cuá FC')
})
