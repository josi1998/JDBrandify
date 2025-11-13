"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/components/language-provider"
import { Clock, Target, CheckCircle } from "lucide-react"

interface QuestionnaireProgressProps {
  currentSection: number
  totalSections: number
  completedSections: number[]
  estimatedTime?: number
  className?: string
}

export function QuestionnaireProgress({
  currentSection,
  totalSections,
  completedSections,
  estimatedTime = 10,
  className,
}: QuestionnaireProgressProps) {
  const { t } = useLanguage()
  const progress = ((currentSection + 1) / totalSections) * 100
  const completionProgress = (completedSections.length / totalSections) * 100

  return (
    <Card className={`gradient-card border-primary/20 ${className}`}>
      <CardContent className="p-4 space-y-4">
        {/* Overall Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Overall Progress</span>
            <span className="text-sm text-muted-foreground">{Math.round(completionProgress)}%</span>
          </div>
          <Progress value={completionProgress} className="h-2" />
        </div>

        {/* Current Step Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Current Step</span>
            <Badge variant="secondary" className="text-xs">
              {currentSection + 1} / {totalSections}
            </Badge>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 pt-2">
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <CheckCircle className="h-4 w-4 text-green-500" />
            </div>
            <div className="text-xs font-medium">{completedSections.length}</div>
            <div className="text-xs text-muted-foreground">Completed</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Target className="h-4 w-4 text-primary" />
            </div>
            <div className="text-xs font-medium">{totalSections - completedSections.length}</div>
            <div className="text-xs text-muted-foreground">Remaining</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Clock className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="text-xs font-medium">~{estimatedTime}min</div>
            <div className="text-xs text-muted-foreground">Est. Time</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
