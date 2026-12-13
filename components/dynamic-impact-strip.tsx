"use client"

import React, { useEffect, useState, useRef } from "react"
import { Users, MapPin, Award, Calendar, Sparkles } from "lucide-react"

interface Metric {
  id: string
  label: string
  endValue: number
  suffix: string
  icon: React.ComponentType<{ className?: string }>
  sublabel: string
}

const metrics: Metric[] = [
  {
    id: "people",
    label: "People Helped",
    endValue: 15000,
    suffix: "+",
    icon: Users,
    sublabel: "Across healthcare, education & recovery",
  },
  {
    id: "communities",
    label: "Communities Served",
    endValue: 48,
    suffix: "",
    icon: MapPin,
    sublabel: "Across Rivers State & FCT Abuja",
  },
  {
    id: "years",
    label: "Years of Service",
    endValue: 19,
    suffix: "+",
    icon: Calendar,
    sublabel: "Continuous community impact since 2006",
  },
  {
    id: "students",
    label: "Students Certified",
    endValue: 3000,
    suffix: "+",
    icon: Award,
    sublabel: "Tuition-free computer & digital labs",
  },
]

function CountItem({ metric, isVisible }: { metric: Metric; isVisible: boolean }) {
  const [count, setCount] = useState(metric.endValue)
  const hasAnimatedRef = useRef(false)
  const Icon = metric.icon

  useEffect(() => {
    if (!isVisible || hasAnimatedRef.current) return
    hasAnimatedRef.current = true

    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(metric.endValue)
      return
    }

    const duration = 700
    const start = performance.now()
    const endTime = start + duration
    let rafId = 0

    setCount(0)

    const step = (now: number) => {
      if (now >= endTime) {
        setCount(metric.endValue)
        return
      }
      const progress = Math.min((now - start) / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(ease * metric.endValue))
      rafId = requestAnimationFrame(step)
    }

    rafId = requestAnimationFrame(step)

    const fallbackTimer = window.setTimeout(() => {
      setCount(metric.endValue)
    }, duration + 150)

    return () => {
      cancelAnimationFrame(rafId)
      window.clearTimeout(fallbackTimer)
    }
  }, [isVisible, metric.endValue])

  return (
    <div className="flex flex-col items-center text-center p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-[#c7ed9f]/30 hover:bg-white/10 transition-all duration-300">
      <div className="w-10 h-10 rounded-full bg-[#f6ce40]/10 text-[#f6ce40] flex items-center justify-center mb-3">
        <Icon className="h-5 w-5" />
      </div>
      <div className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f6ce40] tracking-tight leading-none mb-1.5" suppressHydrationWarning>
        {count.toLocaleString()}{metric.suffix}
      </div>
      <p className="text-xs sm:text-sm uppercase tracking-wider text-[#c7ed9f] font-bold">
        {metric.label}
      </p>
      <p className="text-[11px] text-[#faf7f0]/65 mt-1 leading-snug">
        {metric.sublabel}
      </p>
    </div>
  )
}

export default function DynamicImpactStrip() {
  const [isVisible, setIsVisible] = useState(false)
  const stripRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )

    if (stripRef.current) {
      observer.observe(stripRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={stripRef}
      className="bg-[#173421] text-[#faf7f0] py-12 sm:py-16 px-6 border-y border-[#c7ed9f]/20 relative overflow-hidden"
      aria-label="Key Impact Statistics"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {metrics.map((m) => (
            <CountItem key={m.id} metric={m} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  )
}
