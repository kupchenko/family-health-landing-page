import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "Finally, a way to keep track of everyone's health in one place. No more digging through emails for lab results!",
    author: "Sarah M.",
    role: "Mother of Three",
    initials: "SM",
  },
  {
    quote: "The AI explanations are a game-changer. I actually understand what my test results mean now.",
    author: "David L.",
    role: "Health Enthusiast",
    initials: "DL",
  },
  {
    quote:
      "As a busy parent, the reminders for routine checkups are incredibly helpful. I never miss important tests anymore.",
    author: "Jessica P.",
    role: "Working Parent",
    initials: "JP",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl mb-4 text-balance">
            Loved by Families
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            See what early users are saying about Family Health
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border/50 bg-card">
              <CardContent className="p-6 flex flex-col gap-4">
                <Quote className="h-8 w-8 text-primary/30" />
                <p className="text-foreground leading-relaxed italic">"{testimonial.quote}"</p>
                <div className="flex items-center gap-3 mt-auto">
                  <Avatar>
                    <AvatarFallback className="bg-primary/10 text-primary">{testimonial.initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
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
