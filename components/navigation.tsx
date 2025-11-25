import Link from "next/link"

export function Navigation() {
  return (
    <nav className="border-b-4 border-foreground bg-background sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-6 md:py-8">
        <div className="flex items-center justify-between gap-8">
          {/* Logo/Home Link */}
          <Link
            href="/"
            className="text-2xl md:text-3xl font-black tracking-tight underline-none hover:text-accent transition-colors"
          >
            Fahim Ahmed
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-3.5 md:gap-12">
            <Link
              href="/about"
              className="font-bold text-base md:text-lg underline decoration-2 underline-offset-2 hover:text-accent transition-colors"
            >
              About
            </Link>
            <Link
              href="/project"
              className="font-bold text-base md:text-lg underline decoration-2 underline-offset-2 hover:text-accent transition-colors"
            >
              Project
            </Link>
            <Link
              href="/blog"
              className="font-bold text-base md:text-lg underline decoration-2 underline-offset-2 hover:text-accent transition-colors"
            >
              Blog
            </Link>
            <Link
              href="/contact"
              className="font-bold text-base md:text-lg underline decoration-2 underline-offset-2 hover:text-accent transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
