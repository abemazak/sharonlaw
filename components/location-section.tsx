import { Button } from "@/components/ui/button"
import { MapPin } from "lucide-react"
import Link from "next/link"

export function LocationSection() {
  const locations = [
    "Greensburg",
    "Mount Pleasant",
    "Derry",
    "Ligonier",
    "Youngstown",
    "Jeannette",
  ]

  return (
    <section className="py-20 bg-navy">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gold font-medium mb-2 tracking-wider uppercase text-sm">
              Our Location
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6 text-balance">
              Serving Pennsylvania & Surrounding Areas
            </h2>
            <p className="text-white/70 mb-8 leading-relaxed">
              We proudly serve clients across Pennsylvania, providing local insight and legal support 
              tailored to the region&apos;s dynamic law market.
            </p>
            <Button asChild className="bg-gold hover:bg-gold-light text-navy font-semibold">
              <Link href="#contact">Contact us</Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {locations.map((location, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-4 flex items-center gap-3 hover:bg-white/15 transition-colors"
              >
                <MapPin className="h-5 w-5 text-gold flex-shrink-0" />
                <span className="text-white font-medium">{location}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
