import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function About() {
  return (
    <>
      <Navigation />

      <main className="min-h-screen">
        {/* Hero */}
        <section className="max-w-4xl mx-auto px-6 md:px-8 py-16 md:py-24">
          <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight mb-8">About Me</h1>
          <p className="text-xl md:text-2xl text-muted-foreground">
            I'm a software builder obsessed with creating tools that actually solve problems.
          </p>
        </section>

        {/* Divider */}
        <div className="border-t-4 border-foreground"></div>

        {/* Story Section */}
        <section className="max-w-4xl mx-auto px-6 md:px-8 py-16 md:py-24">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 tracking-tight">The Story</h2>

          <div className="space-y-8 text-lg leading-relaxed">
            <p>
              I didn’t get into software as an expert—I got into it because I was curious, frustrated, and genuinely excited to learn. I kept running into tools that felt over-engineered, bloated, or just didn’t respect the user. Instead of complaining, I decided to teach myself how to build something better.
            </p>

            <p>
              I’m not a senior engineer or a startup veteran. I’m a learner. A builder-in-progress.
              But I believe strongly that great products can come from people who stay close to the problem, stay curious, and improve step by step.
            </p>

            <p>
              That’s why I’ve committed to building my current project fully in public. Every idea, every mistake, every breakthrough—I'm documenting it all across my website, X, LinkedIn, and GitHub. Not for hype, and not for praise, but because I believe learning openly is the fastest way to grow
            </p>

            <p>
              This journey isn’t about being an expert. It’s about learning — by building something real, from scratch, with intention and transparency.
            </p>
          </div>
        </section>

        {/* Divider */}
        <div className="border-t-4 border-foreground"></div>

        {/* Philosophy Section */}
        <section className="max-w-4xl mx-auto px-6 md:px-8 py-16 md:py-24">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 tracking-tight">What I Believe In</h2>

          <div className="space-y-8">
            <div className="neo-box">
              <h3 className="text-2xl font-bold mb-4">Simplicity Over Everything</h3>
              <p className="text-lg text-muted-foreground">
                The best tools are simple. Not dumb. Not incomplete. Intentionally ruthless about what gets included.
                Every pixel, every feature, every line of code has to justify its existence.
              </p>
            </div>

            <div className="neo-box">
              <h3 className="text-2xl font-bold mb-4">Shipping Wins</h3>
              <p className="text-lg text-muted-foreground">
                Perfect is the enemy of done. I'd rather ship 80% of something great than spend years perfecting
                vaporware. Real feedback from real users beats endless planning.
              </p>
            </div>

            <div className="neo-box">
              <h3 className="text-2xl font-bold mb-4">Built for Power Users</h3>
              <p className="text-lg text-muted-foreground">
                I'm not building for casual users. I'm building for people who live and breathe their tools. People who
                want power, efficiency, and control. No hand-holding.
              </p>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="border-t-4 border-foreground"></div>

        {/* Long-term Vision */}
        <section className="max-w-4xl mx-auto px-6 md:px-8 py-16 md:py-24">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 tracking-tight">The Long Game</h2>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8">
            Five years from now, I don’t expect to be “the person who built Git for LLM Prompts.”
            But I do hope that what I’m building today grows into something genuinely useful—something that helps AI teams stay organized, think more clearly, and work a little faster. If it becomes a standard, great. If it helps even a handful of builders do better work, that’s already a win.
          </p>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8">
            Beyond this project, my goal is simple: to keep learning and to keep creating. I want to build a small body of work that reflects real problems I’ve run into—tools I’d actually want to use, and that might help others in the process. That’s the direction I’m aiming for. That’s the north star.
          </p>
        </section>
      </main>

      <Footer />
    </>
  )
}
