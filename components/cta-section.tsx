import { Button } from "@/components/ui/button"
import Link from "next/link"

export function CtaSection() {
  return (
    <section className="py-20 bg-gold">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-6 text-balance">
            Ready to Protect Your Work and Future?
          </h2>
          <p className="text-navy/80 mb-8 text-lg">
            Schedule a consultation today and get clear, reliable legal guidance for your legal needs. 
            Our team is ready to help.
          </p>
          <Button asChild size="lg" className="bg-navy hover:bg-navy-light text-white font-semibold text-lg px-8">
            <Link href="#booking">Book a Consultation</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
