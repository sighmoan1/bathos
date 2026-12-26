import { test, expect } from '@playwright/test'
import { getAllArticles } from '../../lib/articles'
import { publicationDate } from '../../lib/article-discovery'
import { articleMetadata, serializeJsonLd } from '../../lib/article-seo'

test('home metadata describes the site and does not add tracking', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle('Bathos | AI, public services and institutions')
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://bathos.org/')
  await expect(page.locator('meta[name=description]')).toHaveAttribute('content', /AI agents, public services/)
  await expect(page.locator('script[src*="cloudflareinsights"], script[src*="googletagmanager"], script[src*="google-analytics"]')).toHaveCount(0)
})

test('both article routes expose consistent metadata and inert structured data', async ({ page }) => {
  for (const article of getAllArticles()) {
    const url = `https://bathos.org/posts/${encodeURIComponent(article.slug)}/`
    for (const route of ['posts', 'read']) {
      await page.goto(`/${route}/${encodeURIComponent(article.slug)}/`)
      await expect(page).toHaveTitle(articleMetadata(article).title as string)
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', url)
      await expect(page.locator('article h1')).toHaveText(article.title)
      const data = page.locator('script[type="application/ld+json"]')
      await expect(data).toHaveCount(1)
      const json = JSON.parse((await data.textContent())!)
      expect(json['@type']).toBe('BlogPosting')
      expect(json.url).toBe(url)
      expect(json.headline).toBe(article.title)
      expect(json.description).toBe(article.description)
      expect(json.dateModified).toBeUndefined()
      expect(json.datePublished).toBe(publicationDate(article.date) ?? undefined)
    }
  }
})

test('structured data escapes markup without changing the underlying JSON', () => {
  const value = { headline: '</script><script>alert(1)</script>' }
  expect(serializeJsonLd(value)).not.toContain('<')
  expect(JSON.parse(serializeJsonLd(value))).toEqual(value)
})
