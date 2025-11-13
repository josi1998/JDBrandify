"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/components/language-provider"
import { CheckCircle, Circle, ArrowRight } from "lucide-react"
import type { QuestionnaireConfig } from "@/lib/questionnaire-data"

interface QuestionnaireNavigationProps {
  config: QuestionnaireConfig
  currentSection: number
  completedSections: number[]
  onSectionChange: (sectionIndex: number) => void
  className?: string
}

export function QuestionnaireNavigation({
  config,
  currentSection,
  completedSections,
  onSectionChange,
  className,
}: QuestionnaireNavigationProps) {
  const { t } = useLanguage()

  return (
    <Card className={`gradient-card border-primary/20 ${className}`}>
      <CardContent className="p-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-sm">{t("nav.questionnaire")}</h3>
            <Badge variant="secondary" className="text-xs">
              {completedSections.length}/{config.sections.length} {t("progress.complete")}
            </Badge>
          </div>

          <div className="space-y-2">
            {config.sections.map((section, index) => {
              const isCompleted = completedSections.includes(index)
              const isCurrent = currentSection === index
              const isAccessible = index === 0 || completedSections.includes(index - 1)

              return (
                <Button
                  key={section.id}
                  variant={isCurrent ? "default" : "ghost"}
                  size="sm"
                  onClick={() => isAccessible && onSectionChange(index)}
                  disabled={!isAccessible}
                  className={`w-full justify-start h-auto p-3 ${
                    isCurrent ? "gradient-primary text-primary-foreground" : ""
                  } ${!isAccessible ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  <div className="flex items-center gap-3 w-full">
                    <div className="flex-shrink-0">
                      {isCompleted ? (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      ) : (
                        <Circle
                          className={`h-4 w-4 ${isCurrent ? "text-primary-foreground" : "text-muted-foreground"}`}
                        />
                      )}
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium">
                          {t("progress.step")} {index + 1}
                        </span>
                        {isCurrent && <ArrowRight className="h-3 w-3" />}
                      </div>
                      <div className={`text-xs ${isCurrent ? "text-primary-foreground/90" : "text-muted-foreground"}`}>
                        {t(section.titleKey)}
                      </div>
                    </div>
                  </div>
                </Button>
              )
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
