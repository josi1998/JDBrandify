"use client"

import { motion } from "framer-motion"
import { useTheme } from "next-themes"
import Link from "next/link"
import { useEffect, useState } from "react"

const itemVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0 },
}

export function LogoPlaceholder({
  size = "md",
  showText = true,
  className = "",
}: {
  size?: "sm" | "md" | "lg"
  showText?: boolean
  className?: string
}) {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Size-based adjustments
  const sizeConfig = {
    sm: { fontSize: "24", subtitleSize: "10", logoSize: "h-12 md:h-14 w-auto" },
    md: { fontSize: "28", subtitleSize: "12", logoSize: "h-14 md:h-16 w-auto" },
    lg: { fontSize: "36", subtitleSize: "14", logoSize: "h-16 md:h-20 w-auto" },
  }

  const config = sizeConfig[size]

  if (!mounted) {
    // Return a placeholder while theme is loading to avoid hydration mismatch
    return (
      <div className={`flex items-center ${className}`}>
        <div className={`${config.logoSize} bg-gradient-to-br from-primary to-primary/60 rounded-lg`} />
      </div>
    )
  }

  return (
    <motion.div
      variants={itemVariants}
      initial="hidden"
      animate="visible"
      className={`flex items-center ${className}`}
    >
      <Link href="/" className="group flex items-center">
        <motion.div
          className="relative"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <svg
            width="180"
            height="56"
            viewBox="0 0 180 56"
            className={`${config.logoSize} transition-all duration-300 group-hover:drop-shadow-lg`}
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Definitions for gradients and effects */}
            <defs>
              {/* Main gradient for the logo box */}
              <linearGradient id="boxGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: "#3B82F6", stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: "#9333EA", stopOpacity: 1 }} />
              </linearGradient>

              {/* Text gradient */}
              <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{ stopColor: "#2563EB", stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: "#9333EA", stopOpacity: 1 }} />
              </linearGradient>

              {/* Drop shadow filter */}
              <filter id="dropShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#000000" floodOpacity="0.25" />
              </filter>

              {/* Glow effect filter */}
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Background glow effect */}
            <rect
              x="5"
              y="5"
              width="40"
              height="40"
              rx="10"
              ry="10"
              fill="url(#boxGradient)"
              opacity="0.2"
              filter="url(#glow)"
            />

            {/* Main logo container */}
            <rect
              x="5"
              y="5"
              width="40"
              height="40"
              rx="10"
              ry="10"
              fill="url(#boxGradient)"
              filter="url(#dropShadow)"
            />

            {/* Star icon with animation */}
            <g transform="translate(25, 25)">
              <motion.path
                d="M0,-10 L3,-3 L10,0 L3,3 L0,10 L-3,3 L-10,0 L-3,-3 Z"
                fill="white"
                opacity="1"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "center" }}
              />
            </g>

            {/* Main text "JBrand" */}
            {showText && (
              <>
                <text
                  x="50"
                  y="32"
                  fontFamily="Arial, sans-serif"
                  fontSize={config.fontSize}
                  fontWeight="bold"
                  fill="url(#textGradient)"
                >
                  JDBrandify
                </text>

                {/* Subtitle "Creative Studio" */}
                <text
                  x="55"
                  y="44"
                  fontFamily="Arial, sans-serif"
                  fontSize={config.subtitleSize}
                  fill={theme === "dark" ? "#9CA3AF" : "#6B7280"}
                >
                  Creative Studio
                </text>
              </>
            )}
          </svg>
        </motion.div>
      </Link>
    </motion.div>
  )
}
