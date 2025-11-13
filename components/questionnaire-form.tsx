"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { QuestionnaireNavigation } from "@/components/questionnaire-navigation"
import { QuestionnaireProgress } from "@/components/questionnaire-progress"
import { useLanguage } from "@/components/language-provider"
import { ArrowLeft, ArrowRight, Send, AlertCircle } from "lucide-react"
import type { QuestionnaireConfig, QuestionnaireField } from "@/lib/questionnaire-data"

interface QuestionnaireFormProps {
  config: QuestionnaireConfig
  onSubmit: (data: Record<string, any>) => void
}

export function QuestionnaireForm({ config, onSubmit }: QuestionnaireFormProps) {
  const { t } = useLanguage()
  const [currentSection, setCurrentSection] = useState(0)
  const [formData, setFormData] = useState<Record<string, any>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [completedSections, setCompletedSections] = useState<number[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showNavigation, setShowNavigation] = useState(false)

  const totalSections = config.sections.length

  useEffect(() => {
    const savedData = localStorage.getItem(`questionnaire-${config.id}`)
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData)
        setFormData(parsed)
      } catch (error) {
        console.error("Failed to load saved data:", error)
      }
    }
  }, [config.id])

  useEffect(() => {
    const autoSave = setTimeout(() => {
      if (Object.keys(formData).length > 0) {
        localStorage.setItem(`questionnaire-${config.id}`, JSON.stringify(formData))
      }
    }, 2000)

    return () => clearTimeout(autoSave)
  }, [formData, config.id])

  const updateFormData = (fieldId: string, value: any) => {
    setFormData((prev) => ({ ...prev, [fieldId]: value }))
    // Clear error when user starts typing
    if (errors[fieldId]) {
      setErrors((prev) => ({ ...prev, [fieldId]: "" }))
    }
  }

  const validateField = (field: QuestionnaireField, value: any): string => {
    if (field.required && (!value || (Array.isArray(value) && value.length === 0))) {
      return t("validation.required")
    }

    if (field.validation) {
      if (field.validation.minLength && value && value.length < field.validation.minLength) {
        return t("validation.minLength").replace("{min}", field.validation.minLength.toString())
      }
      if (field.validation.maxLength && value && value.length > field.validation.maxLength) {
        return t("validation.maxLength").replace("{max}", field.validation.maxLength.toString())
      }
      if (field.validation.pattern && value && !new RegExp(field.validation.pattern).test(value)) {
        return t("validation.pattern")
      }
    }

    if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return t("validation.email")
    }

    return ""
  }

  const validateCurrentSection = (): boolean => {
    const currentSectionConfig = config.sections[currentSection]
    const newErrors: Record<string, string> = {}
    let isValid = true

    currentSectionConfig.fields.forEach((field) => {
      const error = validateField(field, formData[field.id])
      if (error) {
        newErrors[field.id] = error
        isValid = false
      }
    })

    setErrors(newErrors)
    return isValid
  }

  const handleSectionChange = (sectionIndex: number) => {
    if (sectionIndex === currentSection) return

    // Validate current section before moving
    if (sectionIndex > currentSection && !validateCurrentSection()) {
      return
    }

    // Mark current section as completed if moving forward
    if (sectionIndex > currentSection && !completedSections.includes(currentSection)) {
      setCompletedSections((prev) => [...prev, currentSection])
    }

    setCurrentSection(sectionIndex)
    setErrors({}) // Clear errors when changing sections
  }

  const handleNext = () => {
    if (validateCurrentSection()) {
      if (!completedSections.includes(currentSection)) {
        setCompletedSections((prev) => [...prev, currentSection])
      }
      if (currentSection < totalSections - 1) {
        setCurrentSection(currentSection + 1)
      }
    }
  }

  const handlePrevious = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1)
    }
  }

  const handleSubmit = async () => {
    if (validateCurrentSection()) {
      setIsSubmitting(true)
      try {
        await onSubmit(formData)
        // Clear saved draft after successful submission
        localStorage.removeItem(`questionnaire-${config.id}`)
      } finally {
        setIsSubmitting(false)
      }
    }
  }

  const renderField = (field: QuestionnaireField) => {
    const value = formData[field.id]
    const error = errors[field.id]

    const fieldWrapper = (children: React.ReactNode) => (
      <div key={field.id} className="space-y-2">
        <Label htmlFor={field.id} className="text-sm font-medium">
          {t(field.labelKey)}
          {field.required && <span className="text-destructive ml-1">*</span>}
        </Label>
        {children}
        {error && (
          <div className="flex items-center gap-2 text-sm text-destructive">
            <AlertCircle className="h-4 w-4" />
            <span>{error}</span>
          </div>
        )}
      </div>
    )

    switch (field.type) {
      case "text":
      case "email":
      case "tel":
        return fieldWrapper(
          <Input
            id={field.id}
            type={field.type}
            value={value || ""}
            onChange={(e) => updateFormData(field.id, e.target.value)}
            placeholder={field.placeholderKey ? t(field.placeholderKey) : ""}
            className={error ? "border-destructive" : ""}
          />,
        )

      case "textarea":
        return fieldWrapper(
          <Textarea
            id={field.id}
            value={value || ""}
            onChange={(e) => updateFormData(field.id, e.target.value)}
            placeholder={field.placeholderKey ? t(field.placeholderKey) : ""}
            className={`min-h-[100px] ${error ? "border-destructive" : ""}`}
            rows={4}
          />,
        )

      case "select":
        return fieldWrapper(
          <Select value={value || ""} onValueChange={(val) => updateFormData(field.id, val)}>
            <SelectTrigger className={error ? "border-destructive" : ""}>
              <SelectValue placeholder={field.placeholderKey ? t(field.placeholderKey) : t("common.select")} />
            </SelectTrigger>
            <SelectContent>
              {field.options?.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {t(option.labelKey)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>,
        )

      case "radio":
        return fieldWrapper(
          <RadioGroup value={value || ""} onValueChange={(val) => updateFormData(field.id, val)}>
            {field.options?.map((option) => (
              <div key={option.value} className="flex items-center space-x-2">
                <RadioGroupItem value={option.value} id={`${field.id}-${option.value}`} />
                <Label htmlFor={`${field.id}-${option.value}`} className="text-sm">
                  {t(option.labelKey)}
                </Label>
              </div>
            ))}
          </RadioGroup>,
        )

      case "checkbox":
      case "multiselect":
        return fieldWrapper(
          <div className="space-y-3">
            {field.options?.map((option) => (
              <div key={option.value} className="flex items-center space-x-2">
                <Checkbox
                  id={`${field.id}-${option.value}`}
                  checked={value?.includes(option.value) || false}
                  onCheckedChange={(checked) => {
                    const currentValues = value || []
                    if (checked) {
                      updateFormData(field.id, [...currentValues, option.value])
                    } else {
                      updateFormData(
                        field.id,
                        currentValues.filter((v: string) => v !== option.value),
                      )
                    }
                  }}
                />
                <Label htmlFor={`${field.id}-${option.value}`} className="text-sm">
                  {t(option.labelKey)}
                </Label>
              </div>
            ))}
            {value && value.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {value.map((val: string) => (
                  <Badge key={val} variant="secondary" className="text-xs">
                    {t(field.options?.find((opt) => opt.value === val)?.labelKey || val)}
                  </Badge>
                ))}
              </div>
            )}
          </div>,
        )

      default:
        return null
    }
  }

  const currentSectionConfig = config.sections[currentSection]

  return (
    <div className="max-w-7xl mx-auto">
      <div className="grid gap-6 lg:grid-cols-4">
        {/* Sidebar Navigation - Desktop */}
        <div className="hidden lg:block">
          <div className="sticky top-24 space-y-4">
            <QuestionnaireProgress
              currentSection={currentSection}
              totalSections={totalSections}
              completedSections={completedSections}
            />
            <QuestionnaireNavigation
              config={config}
              currentSection={currentSection}
              completedSections={completedSections}
              onSectionChange={handleSectionChange}
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Mobile Progress */}
          <div className="lg:hidden">
            <QuestionnaireProgress
              currentSection={currentSection}
              totalSections={totalSections}
              completedSections={completedSections}
            />
          </div>

          {/* Mobile Navigation Toggle */}
          <div className="lg:hidden">
            <Button variant="outline" onClick={() => setShowNavigation(!showNavigation)} className="w-full" size="sm">
              {showNavigation ? "Hide" : "Show"} Navigation
            </Button>
            {showNavigation && (
              <div className="mt-4">
                <QuestionnaireNavigation
                  config={config}
                  currentSection={currentSection}
                  completedSections={completedSections}
                  onSectionChange={handleSectionChange}
                />
              </div>
            )}
          </div>

          {/* Form Section */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <Badge variant="secondary">
                  {t("progress.step")} {currentSection + 1} {t("progress.of")} {totalSections}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  {Math.round(((currentSection + 1) / totalSections) * 100)}% {t("progress.complete")}
                </span>
              </div>
              <CardTitle className="text-xl">{t(currentSectionConfig.titleKey)}</CardTitle>
              {currentSectionConfig.descriptionKey && (
                <CardDescription>{t(currentSectionConfig.descriptionKey)}</CardDescription>
              )}
            </CardHeader>
            <CardContent className="space-y-6">
              {currentSectionConfig.fields.map((field) => renderField(field))}
            </CardContent>
          </Card>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between">
            <Button variant="outline" onClick={handlePrevious} disabled={currentSection === 0}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t("common.previous")}
            </Button>

            <div className="flex items-center gap-2">
              {currentSection < totalSections - 1 ? (
                <Button onClick={handleNext} className="gradient-primary text-primary-foreground">
                  {t("common.next")}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="gradient-primary text-primary-foreground"
                >
                  {isSubmitting ? (
                    t("common.loading")
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      {t("common.submit")}
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
