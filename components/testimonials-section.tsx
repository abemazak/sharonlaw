import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Holly Wright",
      role: "",
      content: "Very nice woman! I went to court with my old landlord for being a slumlord and not fixing the flooding that occurred in my apt everyday. Judges decision was that we got to keep our money in escrow but had to be out in 10 days. Could of been better but could have been worse as well. It was a pleasure to meet Sharon. Super kind, compassionate and patient woman who really cares to help you in any way she can.",
    },
    {
      name: "Kailah Stephanie Jenkins",
      role: "",
      content: "Sharon was very understanding of my situation and listened thoroughly to help any way she could. She is very professional and I would recommend her services.",
    },
    {
      name: "Jose Veintimilla",
      role: "",
      content: "Sharon was very helpful with a problem I had with a prior landlord. I lived in an apartment complex, which was owned by a multi-state corporate leasing company, and received an egregious carpet replacement fee from the company upon move out. Sharon was quick to respond to the company and had most of the charge removed without even going to court. She is kind, professional and efficient. I highly recommend her as an attorney.",
    },
    {
      name: "Randy Byrd",
      role: "Entrepreneur",
      content: "Sharon is very experienced in business law and was great in helping me get my new business up and running.",
    },
  ]

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-gold font-medium mb-2 tracking-wider uppercase text-sm">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-4 text-balance">
            What our clients say about us
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our clients appreciate clear communication, dependable guidance, and a smooth, 
            stress-free legal experience from start to finish.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-cream border-border">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed line-clamp-4">
                  {testimonial.content}
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-navy">{testimonial.name}</p>
                    {testimonial.role && (
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
