"use client"

import { cn } from "@/lib/utils"

interface ToxnilLionLogoProps {
  variant?: "icon" | "horizontal" | "stacked"
  size?: "sm" | "md" | "lg" | "xl"
  theme?: "light" | "dark"
  className?: string
  animated?: boolean
}

export function ToxnilLionLogo({
  variant = "horizontal",
  size = "md",
  theme = "light",
  className,
  animated = true,
}: ToxnilLionLogoProps) {
  const sizes = {
    sm: { icon: 32, text: 12, spacing: 6 },
    md: { icon: 48, text: 16, spacing: 8 },
    lg: { icon: 64, text: 22, spacing: 10 },
    xl: { icon: 96, text: 32, spacing: 14 },
  }

  const { icon: iconSize, text: textSize, spacing } = sizes[size]

  const colors = {
    light: {
      primary: "#1a4d3e",
      secondary: "#5A7A77",
      accent: "#D4AF37",
      text: "#1a4d3e",
      mane: "#2d6b5a",
    },
    dark: {
      primary: "#3d9d85",
      secondary: "#7da39f",
      accent: "#F0C75E",
      text: "#ffffff",
      mane: "#4eb896",
    },
  }

  const c = colors[theme]

  const LionIcon = ({ size: s }: { size: number }) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(animated && "group")}
    >
      {/* Background circle with subtle pattern */}
      <defs>
        <linearGradient id="maneGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={c.primary} />
          <stop offset="100%" stopColor={c.mane} />
        </linearGradient>
        <linearGradient id="faceGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={c.primary} />
          <stop offset="50%" stopColor={c.mane} />
          <stop offset="100%" stopColor={c.primary} />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="1" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Outer mane - geometric triangular shapes */}
      <g className={cn(animated && "origin-center transition-transform duration-500 group-hover:scale-105")}>
        {/* Top mane spikes */}
        <polygon points="50,5 45,20 55,20" fill={c.primary} />
        <polygon points="35,8 35,22 45,18" fill={c.mane} />
        <polygon points="65,8 65,22 55,18" fill={c.mane} />
        <polygon points="22,15 28,28 38,22" fill={c.primary} />
        <polygon points="78,15 72,28 62,22" fill={c.primary} />

        {/* Side mane spikes */}
        <polygon points="12,28 22,38 28,28" fill={c.mane} />
        <polygon points="88,28 78,38 72,28" fill={c.mane} />
        <polygon points="8,42 18,48 22,38" fill={c.primary} />
        <polygon points="92,42 82,48 78,38" fill={c.primary} />
        <polygon points="5,55 15,58 18,48" fill={c.mane} />
        <polygon points="95,55 85,58 82,48" fill={c.mane} />

        {/* Bottom mane */}
        <polygon points="10,68 20,65 22,75" fill={c.primary} />
        <polygon points="90,68 80,65 78,75" fill={c.primary} />
        <polygon points="18,80 28,75 32,82" fill={c.mane} />
        <polygon points="82,80 72,75 68,82" fill={c.mane} />
      </g>

      {/* Lion face - shield shape */}
      <path
        d="M50 22 C30 22 20 35 20 50 C20 70 35 85 50 85 C65 85 80 70 80 50 C80 35 70 22 50 22"
        fill="url(#faceGradient)"
        className={cn(animated && "transition-all duration-300")}
      />

      {/* Inner face detail */}
      <path
        d="M50 28 C35 28 26 38 26 50 C26 66 38 78 50 78 C62 78 74 66 74 50 C74 38 65 28 50 28"
        fill={theme === "light" ? "#f8faf9" : "#1a3a32"}
        opacity="0.15"
      />

      {/* Eyes */}
      <g>
        {/* Left eye */}
        <ellipse cx="38" cy="48" rx="7" ry="5" fill={theme === "light" ? "#0f2f26" : "#e8f0ed"} />
        <ellipse cx="39" cy="47" rx="3" ry="2" fill={c.accent} />
        <circle cx="40" cy="46" r="1" fill="#ffffff" />

        {/* Right eye */}
        <ellipse cx="62" cy="48" rx="7" ry="5" fill={theme === "light" ? "#0f2f26" : "#e8f0ed"} />
        <ellipse cx="61" cy="47" rx="3" ry="2" fill={c.accent} />
        <circle cx="60" cy="46" r="1" fill="#ffffff" />
      </g>

      {/* Nose */}
      <path d="M50 55 L45 62 Q50 66 55 62 Z" fill={theme === "light" ? "#0f2f26" : "#e8f0ed"} />

      {/* Mouth/chin lines */}
      <path
        d="M50 66 L50 72"
        stroke={theme === "light" ? "#0f2f26" : "#e8f0ed"}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M42 72 Q50 78 58 72"
        stroke={theme === "light" ? "#0f2f26" : "#e8f0ed"}
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />

      {/* Eyebrows - fierce look */}
      <path d="M30 42 Q38 38 44 42" stroke={c.primary} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M70 42 Q62 38 56 42" stroke={c.primary} strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* Nano-particles orbiting - gold circles */}
      <g filter="url(#glow)">
        <circle cx="15" cy="35" r="3" fill={c.accent} className={cn(animated && "animate-pulse")} />
        <circle
          cx="85"
          cy="35"
          r="3"
          fill={c.accent}
          className={cn(animated && "animate-pulse")}
          style={{ animationDelay: "0.3s" }}
        />
        <circle
          cx="10"
          cy="55"
          r="2.5"
          fill={c.accent}
          className={cn(animated && "animate-pulse")}
          style={{ animationDelay: "0.5s" }}
        />
        <circle
          cx="90"
          cy="55"
          r="2.5"
          fill={c.accent}
          className={cn(animated && "animate-pulse")}
          style={{ animationDelay: "0.7s" }}
        />
        <circle
          cx="25"
          cy="18"
          r="2"
          fill={c.accent}
          className={cn(animated && "animate-pulse")}
          style={{ animationDelay: "0.2s" }}
        />
        <circle
          cx="75"
          cy="18"
          r="2"
          fill={c.accent}
          className={cn(animated && "animate-pulse")}
          style={{ animationDelay: "0.4s" }}
        />
        <circle
          cx="50"
          cy="8"
          r="2.5"
          fill={c.accent}
          className={cn(animated && "animate-pulse")}
          style={{ animationDelay: "0.6s" }}
        />
      </g>

      {/* Molecular connection lines - dashed */}
      <g stroke={c.accent} strokeWidth="0.8" strokeDasharray="2,2" opacity="0.7">
        <line x1="15" y1="35" x2="25" y2="18" />
        <line x1="25" y1="18" x2="50" y2="8" />
        <line x1="50" y1="8" x2="75" y2="18" />
        <line x1="75" y1="18" x2="85" y2="35" />
        <line x1="10" y1="55" x2="15" y2="35" />
        <line x1="90" y1="55" x2="85" y2="35" />
      </g>

      {/* Crown/strength symbol above head */}
      <g fill={c.accent} opacity="0.9">
        <polygon points="50,2 48,6 52,6" />
      </g>

      {/* Small nano dots in mane */}
      <g fill={c.accent} opacity="0.6">
        <circle cx="28" cy="30" r="1.5" />
        <circle cx="72" cy="30" r="1.5" />
        <circle cx="18" cy="50" r="1.5" />
        <circle cx="82" cy="50" r="1.5" />
        <circle cx="22" cy="70" r="1.5" />
        <circle cx="78" cy="70" r="1.5" />
      </g>
    </svg>
  )

  const LogoText = ({ fontSize }: { fontSize: number }) => (
    <svg height={fontSize * 1.2} viewBox="0 0 120 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text
        x="0"
        y="20"
        fontFamily="'Playfair Display', Georgia, serif"
        fontSize="24"
        fontWeight="700"
        fill={c.text}
        letterSpacing="3"
      >
        TOXNIL
      </text>
      {/* Nano dot accent on the I */}
      <circle cx="103" cy="4" r="2" fill={c.accent} />
    </svg>
  )

  const Tagline = ({ fontSize }: { fontSize: number }) => (
    <svg height={fontSize * 0.6} viewBox="0 0 140 12" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text
        x="0"
        y="10"
        fontFamily="'Inter', 'Montserrat', sans-serif"
        fontSize="8"
        fontWeight="500"
        fill={c.secondary}
        letterSpacing="2"
      >
        NANO WELLNESS
      </text>
    </svg>
  )

  if (variant === "icon") {
    return (
      <div className={cn("inline-flex items-center justify-center", className)}>
        <LionIcon size={iconSize} />
      </div>
    )
  }

  if (variant === "horizontal") {
    return (
      <div className={cn("inline-flex items-center", className)} style={{ gap: spacing }}>
        <LionIcon size={iconSize} />
        <div className="flex flex-col">
          <LogoText fontSize={textSize} />
          {size !== "sm" && <Tagline fontSize={textSize} />}
        </div>
      </div>
    )
  }

  // Stacked variant
  return (
    <div className={cn("inline-flex flex-col items-center", className)} style={{ gap: spacing / 2 }}>
      <LionIcon size={iconSize * 1.2} />
      <LogoText fontSize={textSize} />
      <Tagline fontSize={textSize} />
    </div>
  )
}
