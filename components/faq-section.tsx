import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "How do I upload my test results?",
    answer:
      "You can upload PDFs or images of your lab results directly through our app. We also support direct integration with major lab portals for automatic syncing.",
  },
  {
    question: "Is my health data secure?",
    answer:
      "Absolutely. We use bank-level encryption to protect your data. Your information is never shared with third parties without your explicit consent, and you have complete control over who can access it.",
  },
  {
    question: "Can I manage multiple family members?",
    answer:
      "Yes! Family Health is designed for families. You can create profiles for each family member and manage all health records from a single account.",
  },
  {
    question: "What kind of insights will I get?",
    answer:
      "Our AI analyzes your test results to identify trends, flag abnormal values, and provide clear explanations in plain language. You'll also get personalized recommendations for follow-up tests or lifestyle changes.",
  },
  {
    question: "When will the app be available?",
    answer:
      "We're currently in the final stages of development. Join our waiting list to be notified when we launch and get early access to the platform.",
  },
  {
    question: "How much will it cost?",
    answer:
      "We'll announce pricing details closer to launch. Early waiting list members will receive special launch pricing and exclusive benefits.",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="py-20 md:py-32 bg-card">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl mb-4 text-balance">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about Family Health
          </p>
        </div>
        <Accordion type="single" collapsible className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-foreground">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
