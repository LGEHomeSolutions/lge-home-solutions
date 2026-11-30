import { blogPage } from '../config/blog'
import type {
  BlogArticleContent,
  BlogCategory,
  BlogCategoryId,
  BlogFilter,
  BlogPost,
} from '../types/blog'

export function getBlogPostPath(slug: string): string {
  return `${blogPage.path}/${encodeURIComponent(slug)}`
}

export function getArticleBreadcrumbs(post: BlogPost) {
  return [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: blogPage.path },
    { name: post.title, path: getBlogPostPath(post.slug) },
  ]
}

export function parseBlogFilter(
  value: string | null,
  categories: readonly BlogCategory[],
): BlogFilter {
  return categories.find((category) => category.id === value)?.id ?? 'tutti'
}

export function getBlogFilterPath(filter: BlogFilter): string {
  return filter === 'tutti' ? blogPage.path : `${blogPage.path}?argomento=${filter}`
}

export function hasBlogCategory(post: BlogPost, category: BlogCategoryId): boolean {
  return post.category === category || post.otherCategories?.includes(category) === true
}

export function getBlogPostFromPath(
  pathname: string,
  posts: readonly BlogPost[],
): BlogPost | undefined {
  const path = pathname.replace(/\/+$/, '')
  return posts.find((post) => getBlogPostPath(post.slug) === path)
}

export function getRelatedBlogPosts(
  post: BlogPost,
  posts: readonly BlogPost[],
  articles: Readonly<Record<string, BlogArticleContent>>,
  limit = 3,
): readonly BlogPost[] {
  const topics = [post.category, ...(post.otherCategories ?? [])]
  const solution = articles[post.slug]?.solution.path
  const unique = new Map(posts.map((item) => [item.slug, item]))
  unique.delete(post.slug)
  return [...unique.values()]
    .map((item) => {
      const sameSolution = Boolean(solution && articles[item.slug]?.solution.path === solution)
      // The broad "porte" filter groups entrances and interior doors with different uses.
      const shared = topics.filter(
        (topic) => (topic !== 'porte' || sameSolution) && hasBlogCategory(item, topic),
      ).length
      return { item, shared, sameSolution, sameCategory: item.category === post.category }
    })
    .filter(({ shared, sameSolution }) => shared > 0 || sameSolution)
    .sort(
      (a, b) =>
        Number(b.sameCategory) - Number(a.sameCategory) ||
        b.shared - a.shared ||
        Number(b.sameSolution) - Number(a.sameSolution),
    )
    .slice(0, Math.max(0, limit))
    .map(({ item }) => item)
}
