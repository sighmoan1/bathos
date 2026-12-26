import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getAllArticles, getAllTags } from "@/lib/articles"
import { articleMetadata } from "@/lib/article-seo"
import { ArticleStructuredData } from "@/components/article-structured-data"
import { StaticArticle } from "@/components/static-article"
import { PostReaderEntry } from "@/components/post-reader-entry"

export const dynamicParams = false

export function generateStaticParams() {
  return getAllArticles().map(({ slug }) => ({ slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = getAllArticles().find((post) => post.slug === slug)
  if (!article) notFound()
  return articleMetadata(article)
}

export default async function Post({ params }: Props) {
  const { slug } = await params
  const articles = getAllArticles()
  const article = articles.find((post) => post.slug === slug)
  if (!article) notFound()
  return (
    <>
      <ArticleStructuredData article={article} />
      <PostReaderEntry articles={articles} allTags={getAllTags(articles)} article={article}>
        <StaticArticle article={article} canonicalEntry />
      </PostReaderEntry>
    </>
  )
}
