import Link from "next/link"
import Image from "next/image"
import { Scale, Mail, Phone } from "lucide-react"

export function Footer() {
  const quickLinks = [
    { name: "Home", href: "#" },
    { name: "About us", href: "#about" },
    { name: "Our services", href: "#services" },
    { name: "Book consultation", href: "#booking" },
    { name: "Contact us", href: "#contact" },
  ]

  const businessHours = [
    { day: "Monday", hours: "9am - 7pm" },
    { day: "Tuesday", hours: "9am - 7pm" },
    { day: "Wednesday", hours: "9am - 7pm" },
    { day: "Thursday", hours: "9am - 7pm" },
    { day: "Friday", hours: "9am - 7pm" },
    { day: "Saturday", hours: "9am - 12pm" },
    { day: "Sunday", hours: "Closed" },
  ]

  return (
    <footer id="contact" className="bg-navy pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Scale className="h-8 w-8 text-gold" />
              <span className="text-xl font-serif font-bold text-white">Sharon Lawruler, L.L.C.</span>
            </Link>
            <p className="text-white/60 mb-6">
              Trusted legal support for legal services & corporate in commercial & family matters
            </p>
            <div className="space-y-3">
              <a href="mailto:Sharon@Lawruler.onmicrosoft.com" className="flex items-center gap-3 text-white/70 hover:text-gold transition-colors">
                <Mail className="h-5 w-5" />
                <span>Sharon@Lawruler.onmicrosoft.com</span>
              </a>
              <a href="tel:+17244200937" className="flex items-center gap-3 text-white/70 hover:text-gold transition-colors">
                <Phone className="h-5 w-5" />
                <span>+1-724-420-0937</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-white/60 hover:text-gold transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Hours */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-semibold mb-4">Business Hours</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {businessHours.map((item, index) => (
                <div key={index} className="text-sm">
                  <span className="text-white/80 font-medium">{item.day}:</span>{" "}
                  <span className="text-white/60">{item.hours}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 text-center">
          <p className="text-white/50 text-sm">
            Copyright 2026. Sharon Lawruler, L.L.C. All rights reserved.
          </p>
          <a
            href="https://lawtte.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-white/60 hover:text-gold transition-colors"
          >
            <span className="text-sm">by</span>
            <Image
              src="/lawtte-logo.webp"
              alt="lawtte.ai"
              width={96}
              height={28}
              className="h-6 w-auto"
            />
          </a>
        </div>
      </div>
    </footer>
  )
}
