"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Scale } from "lucide-react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-navy/95 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Scale className="h-8 w-8 text-gold" />
            <span className="text-xl font-serif font-bold text-white">Sharon Lawruler, L.L.C.</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="#about" className="text-white/80 hover:text-gold transition-colors">
              About
            </Link>
            <Link href="#services" className="text-white/80 hover:text-gold transition-colors">
              Services
            </Link>
            <Link href="#faq" className="text-white/80 hover:text-gold transition-colors">
              FAQ
            </Link>
            <Link href="#testimonials" className="text-white/80 hover:text-gold transition-colors">
              Testimonials
            </Link>
            <Link href="#contact" className="text-white/80 hover:text-gold transition-colors">
              Contact
            </Link>
            <Link href="#booking" className="text-white/80 hover:text-gold transition-colors">
              Book
            </Link>
          </div>

          <Button asChild className="hidden md:flex bg-gold hover:bg-gold-light text-navy font-semibold">
            <Link href="#booking">Book a Consultation</Link>
          </Button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-2 border-t border-white/10 mt-4">
            <div className="flex flex-col gap-4">
              <Link href="#about" className="text-white/80 hover:text-gold transition-colors" onClick={() => setMobileMenuOpen(false)}>
                About
              </Link>
              <Link href="#services" className="text-white/80 hover:text-gold transition-colors" onClick={() => setMobileMenuOpen(false)}>
                Services
              </Link>
              <Link href="#faq" className="text-white/80 hover:text-gold transition-colors" onClick={() => setMobileMenuOpen(false)}>
                FAQ
              </Link>
              <Link href="#testimonials" className="text-white/80 hover:text-gold transition-colors" onClick={() => setMobileMenuOpen(false)}>
                Testimonials
              </Link>
              <Link href="#contact" className="text-white/80 hover:text-gold transition-colors" onClick={() => setMobileMenuOpen(false)}>
                Contact
              </Link>
              <Link href="#booking" className="text-white/80 hover:text-gold transition-colors" onClick={() => setMobileMenuOpen(false)}>
                Book
              </Link>
              <Button asChild className="bg-gold hover:bg-gold-light text-navy font-semibold w-full">
                <Link href="#booking" onClick={() => setMobileMenuOpen(false)}>Book a Consultation</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
