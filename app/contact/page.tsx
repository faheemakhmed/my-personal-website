import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function Contact() {
  return (
    <>
      <Navigation />

      <main className="min-h-screen">
        {/* Hero */}
        <section className="max-w-4xl mx-auto px-6 md:px-8 py-16 md:py-24">
          <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight mb-8">Get In Touch</h1>
          <p className="text-xl md:text-2xl text-muted-foreground">
            Building in public. Always open to feedback, collaboration, and conversation.
          </p>
        </section>

        {/* Divider */}
        <div className="border-t-4 border-foreground"></div>

        {/* Contact Grid */}
        <section className="max-w-4xl mx-auto px-6 md:px-8 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Email */}
            <div className="neo-border p-8 border-4">
              <h3 className="text-2xl font-bold mb-4">Email</h3>
              <p className="text-muted-foreground mb-6">Best for longer-form thoughts and structured inquiries.</p>
              <a
                href="mailto:ahmedfahimwork@gmail.com"
                className="text-lg font-bold underline decoration-2 underline-offset-2 hover:text-accent transition-colors"
              >
                ahmedfahimwork@gmail.com
              </a>
            </div>

            {/* Twitter */}
            <div className="neo-border p-8 border-4">
              <h3 className="text-2xl font-bold mb-4">Twitter/X</h3>
              <p className="text-muted-foreground mb-6">For quick thoughts, updates, and conversations.</p>
              <a
                href="https://twitter.com/gitfahim"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-bold underline decoration-2 underline-offset-2 hover:text-accent transition-colors"
              >
                @gitfahim
              </a>
            </div>

            {/* GitHub */}
            <div className="neo-border p-8 border-4">
              <h3 className="text-2xl font-bold mb-4">GitHub</h3>
              <p className="text-muted-foreground mb-6">Code, projects, and open source contributions.</p>
              <a
                href="https://github.com/faheemakhmed"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-bold underline decoration-2 underline-offset-2 hover:text-accent transition-colors"
              >
                github.com/faheemakhmed
              </a>
            </div>

            {/* LinkedIn */}
            <div className="neo-border p-8 border-4">
              <h3 className="text-2xl font-bold mb-4">LinkedIn</h3>
              <p className="text-muted-foreground mb-6">Professional background and career journey.</p>
              <a
                href="https://www.linkedin.com/in/fahim-ahmed-580a0a319/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-bold underline decoration-2 underline-offset-2 hover:text-accent transition-colors"
              >
                linkedin.com/fahimahmed
              </a>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t-4 border-foreground my-16"></div>

          {/* Quick Message Section */}
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 tracking-tight">Quick Message</h2>

            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-lg font-bold mb-3">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your name"
                  className="w-full p-4 border-3 border-foreground bg-background text-foreground font-base text-lg placeholder-muted-foreground focus:outline-none focus:ring-0"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-lg font-bold mb-3">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="your@email.com"
                  className="w-full p-4 border-3 border-foreground bg-background text-foreground font-base text-lg placeholder-muted-foreground focus:outline-none focus:ring-0"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-lg font-bold mb-3">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="What's on your mind?"
                  rows={6}
                  className="w-full p-4 border-3 border-foreground bg-background text-foreground font-base text-lg placeholder-muted-foreground focus:outline-none focus:ring-0 resize-none"
                  required
                ></textarea>
              </div>

              <button type="submit" className="neo-button-accent w-full">
                Send Message
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
