import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Briefcase, FileText, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function ServicesSection() {
  const services = [
    {
      icon: Briefcase,
      title: "Employment Law",
      description: "Ensuring smooth, legally compliant employment relations and work place environment.",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&q=80",
    },
    {
      icon: FileText,
      title: "Contract Law",
      description: "Reviewing and negotiating contracts before the courts and mediators.",
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&q=80",
    },
  ]

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <p className="text-gold font-medium mb-2 tracking-wider uppercase text-sm">
              What We Do
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy text-balance">
              Our Legal Services
            </h2>
          </div>
          <Button asChild variant="outline" className="mt-4 md:mt-0 border-navy text-navy hover:bg-navy hover:text-white">
            <Link href="#services">
              View All Services
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-lg transition-shadow border-border bg-card overflow-hidden">
              <div className="relative h-48 w-full">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <CardHeader>
                <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors">
                  <service.icon className="h-7 w-7 text-gold" />
                </div>
                <CardTitle className="text-xl font-serif text-navy">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
