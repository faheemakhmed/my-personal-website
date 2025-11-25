import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function Project() {
  return (
    <>
      <Navigation />

      <main className="min-h-screen">
        {/* Hero */}
        <section className="max-w-4xl mx-auto px-6 md:px-8 py-16 md:py-24">
          <div className="mb-8">
            <span className="text-sm font-mono text-accent font-bold tracking-widest">SIGNATURE PROJECT</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight mb-6">Git for LLM Prompts</h1>
          <p className="text-2xl md:text-3xl text-accent font-bold mb-6">Versioning, Cost Insights, Collaboration</p>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl">
            Version control for your prompt engineering. Track changes, collaborate with your team, understand your
            costs, and iterate faster.
          </p>
        </section>

        {/* Divider */}
        <div className="border-t-4 border-foreground"></div>

        {/* Problem Section */}
        <section className="max-w-4xl mx-auto px-6 md:px-8 py-16 md:py-24">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 tracking-tight">The Problem</h2>

          <div className="space-y-6 text-lg leading-relaxed">
            <p>
              AI teams are shipping faster than ever. But they're doing it blind. Prompts are scattered across Slack,
              Google Docs, and half a dozen notebooks. When something breaks, nobody knows what changed. When costs
              skyrocket, there's no visibility.
            </p>

            <p>
              Version control exists for code. It revolutionized software development. But prompts? Prompts are still in
              the dark ages. Copy-paste, "v2_final_REAL_final", hoping someone remembers what they changed three weeks
              ago.
            </p>

            <p>This is the gap. And it's expensive.</p>
          </div>
        </section>

        {/* Divider */}
        <div className="border-t-4 border-foreground"></div>

        {/* For Whom Section */}
        <section className="max-w-4xl mx-auto px-6 md:px-8 py-16 md:py-24">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 tracking-tight">For Whom</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="neo-box">
              <h3 className="text-2xl font-bold mb-4">AI/ML Startups</h3>
              <p className="text-muted-foreground">
                Shipping AI features. Iterating on prompts. Need to track experiments, manage versions, and stay sane.
              </p>
            </div>

            <div className="neo-box">
              <h3 className="text-2xl font-bold mb-4">Enterprise AI Teams</h3>
              <p className="text-muted-foreground">
                Building internal AI infrastructure. Need governance, cost tracking, and audit trails.
              </p>
            </div>

            <div className="neo-box">
              <h3 className="text-2xl font-bold mb-4">Prompt Engineers</h3>
              <p className="text-muted-foreground">
                Professionals optimizing prompts for production. Need to experiment, compare, and document everything.
              </p>
            </div>

            <div className="neo-box">
              <h3 className="text-2xl font-bold mb-4">Dev Tool Builders</h3>
              <p className="text-muted-foreground">
                Building on top of LLM APIs. Need better tooling to manage their prompts at scale.
              </p>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="border-t-4 border-foreground"></div>

        {/* Why It Matters */}
        <section className="max-w-4xl mx-auto px-6 md:px-8 py-16 md:py-24">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 tracking-tight">Why It Matters</h2>

          <div className="space-y-8">
            <div className="neo-border p-6 md:p-8 border-4">
              <h3 className="text-2xl font-bold mb-4">Faster Iteration</h3>
              <p className="text-lg text-muted-foreground">
                Experiment with confidence. Roll back in seconds. Compare versions side-by-side. Ship improvements, not
                regressions.
              </p>
            </div>

            <div className="neo-border p-6 md:p-8 border-4">
              <h3 className="text-2xl font-bold mb-4">Cost Visibility</h3>
              <p className="text-lg text-muted-foreground">
                See exactly where your money goes. Track costs by model, by prompt, by team. Identify waste. Optimize
                relentlessly.
              </p>
            </div>

            <div className="neo-border p-6 md:p-8 border-4">
              <h3 className="text-2xl font-bold mb-4">Team Collaboration</h3>
              <p className="text-lg text-muted-foreground">
                Work together without chaos. Code reviews for prompts. Shared knowledge. History that actually makes
                sense.
              </p>
            </div>

            <div className="neo-border p-6 md:p-8 border-4">
              <h3 className="text-2xl font-bold mb-4">Production Reliability</h3>
              <p className="text-lg text-muted-foreground">
                Know exactly what's running in production. Audit trails. Rollback capability. Compliance-ready.
              </p>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="border-t-4 border-foreground"></div>

        {/* Core Features */}
        <section className="max-w-4xl mx-auto px-6 md:px-8 py-16 md:py-24">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 tracking-tight">Core Features</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="neo-box">
              <h4 className="text-xl font-bold mb-3">Prompt Versioning</h4>
              <p className="text-muted-foreground text-sm">
                Automatic version tracking, branching, and diff visualization
              </p>
            </div>

            <div className="neo-box">
              <h4 className="text-xl font-bold mb-3">Cost Tracking</h4>
              <p className="text-muted-foreground text-sm">Real-time cost insights, breakdown by model and endpoint</p>
            </div>

            <div className="neo-box">
              <h4 className="text-xl font-bold mb-3">Team Collaboration</h4>
              <p className="text-muted-foreground text-sm">Code reviews, comments, approval workflows</p>
            </div>

            <div className="neo-box">
              <h4 className="text-xl font-bold mb-3">Rollback & Recovery</h4>
              <p className="text-muted-foreground text-sm">Instant rollback to any previous version</p>
            </div>

            <div className="neo-box">
              <h4 className="text-xl font-bold mb-3">Analytics</h4>
              <p className="text-muted-foreground text-sm">Performance metrics, cost trends, usage patterns</p>
            </div>

            <div className="neo-box">
              <h4 className="text-xl font-bold mb-3">API Integration</h4>
              <p className="text-muted-foreground text-sm">Seamless integration with OpenAI, Anthropic, and more</p>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="border-t-4 border-foreground"></div>

        {/* Vision & Roadmap */}
        <section className="max-w-4xl mx-auto px-6 md:px-8 py-16 md:py-24">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 tracking-tight">Vision & Roadmap</h2>

          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Now (Beta)</h3>
              <p className="text-lg text-muted-foreground">
                Versioning, basic cost tracking, team collaboration, API integration
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4">Soon (v1.0)</h3>
              <p className="text-lg text-muted-foreground">
                Advanced analytics, performance benchmarking, automated optimization suggestions, compliance and audit
                trails
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4">Future</h3>
              <p className="text-lg text-muted-foreground">
                AI-powered prompt optimization, multimodal support, federation and self-hosted options for enterprises
              </p>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="border-t-4 border-foreground"></div>

        {/* CTA Section */}
        <section className="max-w-4xl mx-auto px-6 md:px-8 py-16 md:py-24">
          <div className="neo-border p-8 md:p-12 border-4 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Early Access</h2>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Building in public. Early adopters get lifetime discounts and direct input on the product roadmap.
            </p>
            <Link href="/contact" className="neo-button-accent">
              Request Early Access
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
