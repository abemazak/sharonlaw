import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import Link from "next/link"

export function FaqSection() {
  const faqs = [
    {
      question: "What types of legal services do you offer at Sharon L. Wigle?",
      answer: "We specialize in Employment Law and Contract Law, providing tailored legal solutions for individuals and businesses in these areas.",
    },
    {
      question: "How can I contact you for legal assistance?",
      answer: "You can reach out to our office directly through the AI voice agent on our website, contact form or by calling our phone number 724-420-0937.",
    },
    {
      question: "Do you focus on specific areas of employment law?",
      answer: "Sharon L. Wigle handles employment law matters, including workplace discrimination, contracts, and related disputes, offering expert guidance to employees and employers.",
    },
    {
      question: "Can you assist me with creating or reviewing contracts?",
      answer: "Absolutely, Sharon L. Wigle provides professional contract drafting and review services to ensure your agreements are legally sound and protect your interests.",
    },
  ]

  return (
    <section id="faq" className="py-20 bg-cream">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-gold font-medium mb-2 tracking-wider uppercase text-sm">
              Frequently Asked Questions
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-4 text-balance">
              Your questions answered by our experts
            </h2>
            <p className="text-muted-foreground">
              Find clear, honest answers to common questions from an experienced professional.
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white rounded-lg border border-border px-6"
              >
                <AccordionTrigger className="text-left font-medium text-navy hover:text-gold py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="text-center mt-10">
            <Button asChild className="bg-gold hover:bg-gold-light text-navy font-semibold">
              <Link href="#contact">Contact us</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
