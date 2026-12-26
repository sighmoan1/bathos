import { StaticArticle } from "@/components/static-article"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getAllArticles } from "@/lib/articles"
import { articleMetadata } from "@/lib/article-seo"
import { ArticleStructuredData } from "@/components/article-structured-data"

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

export default async function Read({ params }: Props) {
  const { slug } = await params
  const article = getAllArticles().find((post) => post.slug === slug)
  if (!article) notFound()
  return <>
    <ArticleStructuredData article={article} />
    <StaticArticle article={article} />
  </>
}
