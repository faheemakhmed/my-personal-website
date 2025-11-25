import Link from "next/link"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t-4 border-foreground bg-background mt-16 md:mt-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-black mb-4">Fahim Ahmed</h3>
            <p className="text-muted-foreground">Building the tools I wish existed.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Navigation</h4>
            <div className="flex flex-col gap-3">
              <Link href="/" className="underline decoration-2 underline-offset-2 hover:text-accent transition-colors">
                Home
              </Link>
              <Link
                href="/about"
                className="underline decoration-2 underline-offset-2 hover:text-accent transition-colors"
              >
                About
              </Link>
              <Link
                href="/project"
                className="underline decoration-2 underline-offset-2 hover:text-accent transition-colors"
              >
                Project
              </Link>
              <Link
                href="/blog"
                className="underline decoration-2 underline-offset-2 hover:text-accent transition-colors"
              >
                Blog
              </Link>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-lg font-bold mb-4">Social</h4>
            <div className="flex flex-col gap-3">
              <a
                href="https://github.com/faheemakhmed"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-2 underline-offset-2 hover:text-accent transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://twitter.com/gitfahim"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-2 underline-offset-2 hover:text-accent transition-colors"
              >
                Twitter/X
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-2 underline-offset-2 hover:text-accent transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t-2 border-muted my-8 md:my-12"></div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">© {currentYear} Fahim Ahmed. All rights reserved.</p>
          <p className="text-sm text-muted-foreground">Built with Next.js. Designed raw.</p>
        </div>
      </div>
    </footer>
  )
}
