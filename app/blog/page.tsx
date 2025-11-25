import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function Blog() {
  const posts = [
    {
      id: 1,
      title: "Coming soon",
      excerpt: "i will be sharing my build-journey, architecture-decisions, problems-faced.",
      date: "Nov 22, 2025",
      readTime: "8 min read",
      slug: "why-version-control-prompts",
    },
    /*{
      id: 2,
      title: "The Hidden Cost of LLM Operations",
      excerpt:
        "How to actually track, understand, and optimize your AI infrastructure spending. Most teams have no idea.",
      date: "Nov 15, 2024",
      readTime: "12 min read",
      slug: "hidden-cost-llm-operations",
    }, */
  ]

  return (
    <>
      <Navigation />

      <main className="min-h-screen">
        {/* Hero */}
        <section className="max-w-4xl mx-auto px-6 md:px-8 py-16 md:py-24">
          <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight mb-6">Blog</h1>
          <p className="text-xl md:text-2xl text-muted-foreground">
            Thoughts on building, shipping, and the future of developer tools.
          </p>
        </section>

        {/* Divider */}
        <div className="border-t-4 border-foreground"></div>

        {/* Blog Posts */}
        <section className="max-w-4xl mx-auto px-6 md:px-8 py-16 md:py-24">
          <div className="space-y-8">
            {posts.map((post) => (
              <article key={post.id} className="neo-border p-8 md:p-10 border-4 hover:bg-muted transition-colors group">
                <Link href={`/blog/${post.slug}`} className="block">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-6">
                    <div>
                      <h2 className="text-3xl md:text-4xl font-black mb-4 group-hover:text-accent transition-colors underline-none">
                        {post.title}
                      </h2>
                      <p className="text-lg md:text-xl text-muted-foreground">{post.excerpt}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 text-sm md:text-base font-mono text-muted-foreground">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
