import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Navigation />

      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-24">
          <div className="grid gap-12 md:gap-16">
            {/* Tagline */}
            <div>
              <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight mb-6">Hi, I'm Fahim</h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl">
                Full-stack dev.
                Still learning. Still figuring things out.
                Currently building "Git for LLM Prompts" - a platform that fixes how teams manage LLM prompts : versioning,cost and collaboration. 
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <Link href="/project" className="neo-button-accent">
                View Project
              </Link>
              <Link href="/contact" className="neo-button-outline">
                Get In Touch
              </Link>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="border-t-4 border-foreground"></div>

        {/* What I'm Building Section */}
        <section className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-24">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 tracking-tight">What I'm Building</h2>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {/* Card 1 */}
            <div className="neo-box">
              <h3 className="text-xl font-bold mb-4">Version Control for Prompts</h3>
              <p className="text-muted-foreground">
                Git but for LLM prompts. Track changes, collaborate, roll back. For AI teams shipping at scale.
              </p>
            </div>

            {/* Card 2 */}
            <div className="neo-box">
              <h3 className="text-xl font-bold mb-4">Cost Tracking & Insights</h3>
              <p className="text-muted-foreground">
                Understand exactly what your AI operations cost. Break down by model, endpoint, team. Optimize
                ruthlessly.
              </p>
            </div>

            {/* Card 3 */}
            <div className="neo-box">
              <h3 className="text-xl font-bold mb-4">Team Collaboration</h3>
              <p className="text-muted-foreground">
                Work together on prompts. Review changes. Maintain consistency. No more chaos.
              </p>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="border-t-4 border-foreground"></div>

        {/* Philosophy Section */}
        <section className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-24">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 tracking-tight">My Philosophy</h2>

          <div className="grid md:grid-cols-2 gap-12 md:gap-16">
            <div>
              <h3 className="text-2xl font-bold mb-6">Ruthless Simplicity</h3>
              <p className="text-lg text-muted-foreground mb-6">
                Every feature must earn its weight. No bloat. No "nice to haves." Just what matters. Real builders don't
                need flashy UI—they need tools that work.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-6">Built for Builders</h3>
              <p className="text-lg text-muted-foreground mb-6">
                I'm building this for people like me. People who care about efficiency, debugging, and getting things
                done. No hand-holding. Just power.
              </p>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="border-t-4 border-foreground"></div>

        {/* Journey Updates Section */}
        <section className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-24">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 tracking-tight">Latest Updates</h2>

          <div className="space-y-8">
            <div className="neo-border p-6 md:p-8 border-4">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                <h3 className="text-2xl font-bold">I'm currently building.</h3>
                <span className="text-sm font-mono text-muted-foreground">Nov 2024</span>
              </div>
              <p className="text-lg text-muted-foreground">
                I'll try to ship it soon, i'll be posting updates here.
              </p>
            </div>
{/* 
            <div className="neo-border p-6 md:p-8 border-4">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                <h3 className="text-2xl font-bold">Proof of concept complete</h3>
                <span className="text-sm font-mono text-muted-foreground">Oct 2024</span>
              </div>
              <p className="text-lg text-muted-foreground">The core concept works. Users immediately see the value.</p>
            </div> */}
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
