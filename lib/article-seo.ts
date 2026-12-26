import type { Metadata } from "next"
import type { Article } from "./articles"
import { publicationDate } from "./article-discovery"
import { postPath } from "./post-links"
import { SITE_URL } from "./site"

// Search-only titles. The published title, Markdown, RSS, and reader stay unchanged.
const searchTitles: Record<string, string> = {
  "agentic-flooding": "Agentic Flooding: AI Agents, Accessibility and State Capacity",
  "delusional-by-design": "Delusional by Design: AI Psychosis and Institutional Behaviour",
  "who-is-asking": "Who Is Asking? AI Agents, Privacy and Government Services",
  "Gassing": "Gassing: Steve Yegge and AI Software Factories",
  "a-brain-full-of-witnesses": "A Brain Full of Witnesses: A Public AI Second Brain",
  "architecture-the-easy-way": "Architecture the Easy Way: AI-assisted Prototyping",
  "multi-agent-easy": "Multiple Agents the Easy Way: GitHub Issues and Worktrees",
  "multi-agent-hard": "Multiple Agents the Hard Way: Software Factories",
  "multi-agent-agentic-way": "Multiple Agents the Agentic Way: ChatGPT and Coding Agents",
  "sufficiently-advanced-technology": "Any Sufficiently Advanced Technology: AI and Accelerationism",
}

export function articleMetadata(article: Article): Metadata {
  const url = `${SITE_URL}${postPath(article.slug)}`
  const date = publicationDate(article.date)
  return {
    title: `${Object.hasOwn(searchTitles, article.slug) ? searchTitles[article.slug] : article.title} | Bathos`,
    description: article.description,
    alternates: { canonical: url, types: { "text/markdown": `${url}index.md` } },
    openGraph: {
      title: article.title, description: article.description, url, type: "article",
      siteName: "Bathos", ...(date ? { publishedTime: date } : {}),
    },
    twitter: { card: "summary", title: article.title, description: article.description },
  }
}

export function articleStructuredData(article: Article) {
  const url = `${SITE_URL}${postPath(article.slug)}`
  const date = publicationDate(article.date)
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    headline: article.title,
    description: article.description,
    ...(date ? { datePublished: date } : {}),
    inLanguage: "en",
    ...(article.tags?.length ? { keywords: article.tags } : {}),
    // Do not invent author credits or modification dates; some posts explicitly
    // credit AI collaborators. Keep attribution in the original published text.
    publisher: { "@type": "Organization", name: "Bathos", url: SITE_URL },
  }
}

// JSON-LD is inert data, not a script that executes or contacts a third party.
// Escape '<' to prevent an authored title/description from closing the tag.
export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c")
}
