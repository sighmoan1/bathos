import type { Article } from "@/lib/articles"
import { articleStructuredData, serializeJsonLd } from "@/lib/article-seo"

export function ArticleStructuredData({ article }: { article: Article }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleStructuredData(article)) }} />
}
