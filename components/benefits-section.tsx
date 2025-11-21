import { Card, CardContent } from "@/components/ui/card"
import { FileText, TrendingUp, Users, Shield } from "lucide-react"

const benefits = [
  {
    icon: FileText,
    title: "Effortless Test Tracking",
    description: "Upload or connect lab results. We organize and store everything securely in one place.",
  },
  {
    icon: TrendingUp,
    title: "Personalized Insights",
    description: "See trends over time. Get AI-powered explanations of what your results mean—no medical jargon.",
  },
  {
    icon: Users,
    title: "Built for Families",
    description: "Manage health records for every family member. See how everyone's doing at a glance.",
  },
  {
    icon: Shield,
    title: "Privacy First",
    description: "Your data is encrypted and never shared. You control who sees what.",
  },
]

export function BenefitsSection() {
  return (
    <section id="benefits" className="py-20 md:py-32 bg-card">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl mb-4 text-balance">
            Why Family Health?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Healthcare made simple, transparent, and accessible for your entire family
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => (
            <Card key={index} className="border-border/50 hover:border-primary/50 transition-colors">
              <CardContent className="p-6 flex flex-col gap-4">
                <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <benefit.icon className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
