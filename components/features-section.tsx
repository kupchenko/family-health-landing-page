import { Card, CardContent } from "@/components/ui/card"
import { Upload, Calendar, Bell, FileText, Share2, LineChart } from "lucide-react"

const features = [
  {
    icon: Upload,
    title: "Quick Upload",
    description: "Upload PDFs, images, or connect directly to your lab portal.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Calendar,
    title: "Smart Scheduling",
    description: "Set reminders for routine tests so you never miss important checkups.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: LineChart,
    title: "AI Insights",
    description: "Get simple, clear explanations of your results powered by advanced AI.",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    icon: Bell,
    title: "Proactive Alerts",
    description: "Get notified when results are out of range or when it's time for follow-ups.",
    gradient: "from-red-500 to-rose-500",
  },
  {
    icon: Share2,
    title: "Easy Sharing",
    description: "Share specific results with your doctor or family members instantly.",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: FileText,
    title: "Complete History",
    description: "Access your complete health history anytime, anywhere.",
    gradient: "from-indigo-500 to-blue-500",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-12 md:py-20 bg-background">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl mb-4 text-balance">
            Powerful Features
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Everything you need to take control of your family's health journey
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group border-border/50 bg-card hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              <CardContent className="p-6">
                <div className="flex flex-col items-center text-center gap-4">
                  <div
                    className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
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
