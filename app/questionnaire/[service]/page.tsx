"use client"

import { useParams, useRouter } from "next/navigation"
import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageToggle } from "@/components/language-toggle"
import { LogoPlaceholder } from "@/components/logo-placeholder"
import { QuestionnaireForm } from "@/components/questionnaire-form"
import { useLanguage } from "@/components/language-provider"
import { questionnaireConfigs } from "@/lib/questionnaire-data"
import { ArrowLeft, CheckCircle, Download } from "lucide-react"
import Link from "next/link"
import { generateQuestionnaireResponsePDF } from "@/lib/pdf-generator"

export default function QuestionnairePage() {
  const params = useParams()
  const router = useRouter()
  const { t } = useLanguage()
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submittedData, setSubmittedData] = useState<Record<string, any> | null>(null)

  const serviceId = params.service as string
  const config = questionnaireConfigs[serviceId]

  if (!config) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Service Not Found</h1>
          <p className="text-muted-foreground mb-6">The requested questionnaire service could not be found.</p>
          <Link href="/">
            <Button>Return Home</Button>
          </Link>
        </div>
      </div>
    )
  }

  const handleSubmit = async (data: Record<string, any>) => {
    try {
      const response = await fetch("/api/send-notification", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          formData: data,
          serviceType: config.title || serviceId,
        }),
      })

      if (!response.ok) {
        console.warn("Failed to send notifications")
      }
    } catch (error) {
      console.error("Notification error:", error)
    }

    // Simulate API submission
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setSubmittedData(data)
    setIsSubmitted(true)
  }

  const downloadData = () => {
    if (submittedData) {
      const letterheadConfig = {
        companyName: "JBrand Creative Studio",
        address: "China, Zhenjiang city\nComing soon",
        phone: "+8613275119361",
        email: "jtech0576@gmail.com",
      }

      const pdf = generateQuestionnaireResponsePDF(submittedData, config, letterheadConfig)
      pdf.save(`questionnaire-${serviceId}-${new Date().toISOString().split("T")[0]}.pdf`)
    }
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
        {/* Header */}
        <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
          <div className="container mx-auto flex h-16 items-center justify-between px-4">
            <LogoPlaceholder size="sm" />
            <div className="flex items-center gap-2">
              <LanguageToggle />
              <ThemeToggle />
            </div>
          </div>
        </header>

        {/* Success Message */}
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <Card className="gradient-card border-primary/20">
              <CardContent className="p-8">
                <div className="mb-6 flex items-center justify-center">
                  <div className="rounded-full bg-green-100 dark:bg-green-900/20 p-4">
                    <CheckCircle className="h-12 w-12 text-green-600 dark:text-green-400" />
                  </div>
                </div>
                <h2 className="mb-4 text-2xl font-bold">Questionnaire Submitted Successfully!</h2>
                <p className="mb-6 text-muted-foreground">
                  Thank you for completing our questionnaire. We'll review your requirements and get back to you within
                  24-48 hours with a detailed proposal.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <Button onClick={downloadData} variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Download Responses
                  </Button>
                  <Link href="/">
                    <Button className="gradient-primary text-primary-foreground">Return Home</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <LogoPlaceholder size="sm" />
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Questionnaire Header */}
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6 flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Services
            </Button>
          </Link>
        </div>

        <div className="mb-8 text-center">
          <h2 className="mb-2 text-3xl font-bold text-balance">{t(config.titleKey)}</h2>
          <p className="text-lg text-muted-foreground text-pretty">{t(config.descriptionKey)}</p>
        </div>

        {/* Questionnaire Form */}
        <QuestionnaireForm config={config} onSubmit={handleSubmit} />
      </div>
    </div>
  )
}
