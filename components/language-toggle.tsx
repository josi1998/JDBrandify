"use client"

import { Button } from "@/components/ui/button"
import { useLanguage } from "@/components/language-provider"
import { Languages } from "lucide-react"

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage()

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => setLanguage(language === "en" ? "fr" : "en")}
      className="h-9 px-3 gap-2"
    >
      <Languages className="h-4 w-4" />
      <span className="text-sm font-medium">{language === "en" ? "FR" : "EN"}</span>
    </Button>
  )
}
