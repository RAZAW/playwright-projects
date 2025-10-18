import { test, expect, APIResponse } from '@playwright/test';

test('call users endpoint', async ({ page, baseURL, request }, testInfo) => {
  let response: APIResponse
  await page.goto('/')

  const pageUrl = page.url()
  const pageTitle = await page.title()

  console.log('Page url is: ' + pageUrl)
  console.log('Page title is: ' + pageTitle)
  expect(page).toHaveTitle(/(Reqres|JSONPlaceholder|DummyJSON)/)

  await page.waitForTimeout(5000)

  if (testInfo.project.name === 'test') {
    response = await request.get(`${baseURL}/api/users`)
  } else {
    response = await request.get(`${baseURL}/users`)
  }

  const data = await response.json()

  console.log('The respoded url is: ' + response.url())
  console.log('The requested response is: ' + JSON.stringify(data, null, 2))
  expect(response.ok()).toBeTruthy()
});

test.skip('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
