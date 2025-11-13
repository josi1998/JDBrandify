"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageToggle } from "@/components/language-toggle"
import { LogoPlaceholder } from "@/components/logo-placeholder"
import { useLanguage } from "@/components/language-provider"
import { Palette, Code, TrendingUp, Share2, Video, Music, ArrowRight, Sparkles, Star, CheckCircle } from "lucide-react"
import Link from "next/link"

const services = [
  {
    id: "brand-identity",
    icon: Palette,
    titleKey: "services.brandIdentity",
    descKey: "services.brandIdentity.desc",
    color: "from-purple-500 to-blue-600",
    features: ["Logo Design", "Visual Identity", "Brand Guidelines", "Business Cards"],
  },
  {
    id: "web-development",
    icon: Code,
    titleKey: "services.webDev",
    descKey: "services.webDev.desc",
    color: "from-blue-500 to-cyan-600",
    features: ["Websites", "Mobile Apps", "Web Apps", "Software Systems"],
  },
  {
    id: "digital-marketing",
    icon: TrendingUp,
    titleKey: "services.digitalMarketing",
    descKey: "services.digitalMarketing.desc",
    color: "from-green-500 to-emerald-600",
    features: ["SEO", "Google Ads", "Content Marketing", "Analytics"],
  },
  {
    id: "social-media",
    icon: Share2,
    titleKey: "services.socialMedia",
    descKey: "services.socialMedia.desc",
    color: "from-pink-500 to-rose-600",
    features: ["Content Creation", "Community Management", "Strategy", "Analytics"],
  },
  {
    id: "video-photo",
    icon: Video,
    titleKey: "services.videoPhoto",
    descKey: "services.videoPhoto.desc",
    color: "from-orange-500 to-red-600",
    features: ["Video Editing", "Photo Retouching", "Motion Graphics", "Color Grading"],
  },
  {
    id: "music-podcast",
    icon: Music,
    titleKey: "services.musicPodcast",
    descKey: "services.musicPodcast.desc",
    color: "from-violet-500 to-purple-600",
    features: ["Audio Mixing", "Mastering", "Podcast Editing", "Sound Design"],
  },
]

export default function HomePage() {
  const { t } = useLanguage()
  const [selectedService, setSelectedService] = useState<string | null>(null)

  const scrollToServices = () => {
    const servicesSection = document.getElementById("services-section")
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <LogoPlaceholder size="sm" />
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <LanguageToggle />
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/modern-creative-studio-workspace-with-computers-an.jpg')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/80 to-background/90" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="mx-auto max-w-3xl">
            <Badge variant="secondary" className="mb-4 animate-pulse-glow">
              <Sparkles className="mr-1 h-3 w-3" />
              {t("home.subtitle")}
            </Badge>
            <h2 className="mb-6 text-4xl font-bold tracking-tight text-balance md:text-6xl">{t("home.title")}</h2>
            <p className="mb-8 text-lg text-muted-foreground text-pretty md:text-xl">{t("home.description")}</p>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button
                size="lg"
                className="gradient-primary text-primary-foreground shadow-lg hover:shadow-xl"
                onClick={scrollToServices}
              >
                {t("home.getStarted")}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Free consultation included</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Selection */}
      <section id="services-section" className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h3 className="mb-4 text-3xl font-bold text-balance">{t("home.selectService")}</h3>
            <p className="text-lg text-muted-foreground text-pretty">
              Choose the service you're interested in to get started with our tailored questionnaire
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon
              const isSelected = selectedService === service.id

              return (
                <Card
                  key={service.id}
                  className={`group relative cursor-pointer overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                    isSelected ? "ring-2 ring-primary shadow-lg" : ""
                  }`}
                  onClick={() => setSelectedService(service.id)}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-5 group-hover:opacity-10 transition-opacity`}
                  />

                  <CardHeader className="relative">
                    <div className="flex items-center gap-3">
                      <div className={`rounded-lg bg-gradient-to-br ${service.color} p-2 text-white shadow-md`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg">{t(service.titleKey)}</CardTitle>
                        {isSelected && (
                          <div className="flex items-center gap-1 text-primary">
                            <Star className="h-3 w-3 fill-current" />
                            <span className="text-xs font-medium">Selected</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <CardDescription className="text-pretty">{t(service.descKey)}</CardDescription>
                  </CardHeader>

                  <CardContent className="relative">
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-muted-foreground">Key Features:</p>
                      <div className="flex flex-wrap gap-1">
                        {service.features.map((feature) => (
                          <Badge key={feature} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {selectedService && (
            <div className="mt-12 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Card className="mx-auto max-w-md gradient-card border-primary/20">
                <CardContent className="p-6">
                  <div className="mb-4 flex items-center justify-center">
                    <div className="rounded-full bg-primary/10 p-3">
                      <CheckCircle className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <h4 className="mb-2 text-lg font-semibold">Ready to get started?</h4>
                  <p className="mb-4 text-sm text-muted-foreground">
                    You've selected{" "}
                    <span className="font-medium text-foreground">
                      {t(services.find((s) => s.id === selectedService)?.titleKey || "")}
                    </span>
                    . Let's begin with the questionnaire.
                  </p>
                  <Link href={`/questionnaire/${selectedService}`}>
                    <Button className="w-full gradient-primary text-primary-foreground">
                      Start Questionnaire
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/30 py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center mb-4">
            <LogoPlaceholder size="sm" />
          </div>
          <p className="text-sm text-muted-foreground">© 2025 JDBrandify Creative Studio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
