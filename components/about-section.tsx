import { Button } from "@/components/ui/button"
import { ArrowRight, Award, BriefcaseBusiness, Users } from "lucide-react"
import Link from "next/link"

export function AboutSection() {
  const strengths = [
    {
      icon: BriefcaseBusiness,
      title: "Employment Law",
    },
    {
      icon: Award,
      title: "Contract Law",
    },
    {
      icon: Users,
      title: "Client Satisfaction",
    },
  ]

  return (
    <section id="about" className="py-20 bg-cream">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-gold font-medium mb-2 tracking-wider uppercase text-sm">
              About Our Firm
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-6 text-balance">
              We&apos;re a Trusted Partner for Business and Employment Legal Support
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              We provide clear, practical legal guidance for employers, employees, and business owners. From
              workplace disputes to contract protection, we help you make confident legal decisions with less
              stress.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Our approach is direct, strategic, and built around your real-world goals. You get experienced
              counsel, strong advocacy, and support that keeps your business protected.
            </p>

            <div className="space-y-4 mb-8">
              {strengths.map((item, index) => (
                <div key={index} className="rounded-xl border border-navy/10 bg-white p-4">
                  <div className="flex items-center gap-2">
                    <item.icon className="h-5 w-5 text-gold" />
                    <p className="text-navy font-semibold">{item.title}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button asChild size="lg" className="bg-navy hover:bg-navy-light text-white font-semibold">
              <Link href="#booking">
                Book a Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="rounded-2xl overflow-hidden border-2 border-navy/15 bg-navy shadow-xl">
            <div className="h-1 w-full bg-gold" aria-hidden />
            <div className="aspect-video">
              <iframe
                className="h-full w-full border-0"
                src="https://www.youtube.com/embed/Cd3ibJnx45M"
                title="About our law firm"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <div className="p-6">
              <p className="text-gold text-sm uppercase tracking-wider mb-2">Founder</p>
              <h3 className="text-white font-serif text-2xl font-bold mb-1">Sharon L. Wigle, Esq.</h3>
              <p className="text-white/70">Employment and Contract Law Counsel</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
