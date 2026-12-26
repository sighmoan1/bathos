import type { Metadata } from "next"
import { getAllArticles, getAllTags } from "@/lib/articles"
import { SwipeFeed } from "@/components/swipe-feed"

export const metadata: Metadata = {
  title: "Bathos | AI, public services and institutions",
  description: "Independent writing and experiments on AI agents, public services, institutions, software development and philosophy.",
  alternates: {
    canonical: "https://bathos.org/",
    types: { "application/rss+xml": "https://bathos.org/rss.xml", "application/json": "https://bathos.org/articles.json" },
  },
  openGraph: {
    title: "Bathos | AI, public services and institutions",
    description: "Independent writing and experiments on AI agents, public services, institutions, software development and philosophy.",
    url: "https://bathos.org/",
    siteName: "Bathos",
    type: "website",
  },
}

export default function Home() {
  const articles = getAllArticles()
  const allTags = getAllTags(articles)

  return (
    <>
      <noscript>
        <style>{`[data-swipe-reader] { display: none !important; }`}</style>
        <main className="mx-auto max-w-3xl p-6">
          <h1 className="text-3xl font-bold">Bathos</h1>
          <p className="mt-4"><a className="text-accent underline" href="/articles/">Browse all articles</a> and read them without JavaScript.</p>
        </main>
      </noscript>
      <div data-swipe-reader className="contents"><SwipeFeed initialArticles={articles} allTags={allTags} /></div>
    </>
  )
}
