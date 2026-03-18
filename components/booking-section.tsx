export function BookingSection() {
  return (
    <section id="booking" className="relative py-20 bg-cream scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-gold font-medium mb-2 tracking-wider uppercase text-sm">
              Schedule a consultation
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-4 text-balance">
              Book a 1-Hour Meeting with Sharon L. Wigle, Esq.
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Choose a time that works for you. We&apos;ll send a confirmation and calendar invite.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden border-2 border-navy/20 bg-white shadow-xl ring-1 ring-navy/10">
            <div className="h-1 w-full bg-gold" aria-hidden />
            <iframe
              title="Book a 1-hour meeting with Sharon L. Wigle, Esq."
              src="https://cal.com/sharon-wigle-9jrwvl/1-hour-meeting"
              className="w-full min-h-[700px] border-0 bg-white"
              style={{ minHeight: "700px" }}
            />
          </div>
          <p className="text-center mt-6 text-sm text-muted-foreground">
            Prefer to book in a new tab?{" "}
            <a
              href="https://cal.com/sharon-wigle-9jrwvl/1-hour-meeting"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold font-medium hover:text-gold-light transition-colors underline-offset-4 hover:underline"
            >
              Open Cal.com
            </a>
          </p>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gold" aria-hidden />
    </section>
  )
}
