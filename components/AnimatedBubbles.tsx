'use client'

import { useEffect, useRef, useState } from 'react'

interface Bubble {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  radius: number
}

interface AnimatedBubblesProps {
  children: React.ReactNode
  bubbleCount?: number
}

export default function AnimatedBubbles({ children, bubbleCount = 8 }: AnimatedBubblesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [bubbles, setBubbles] = useState<Bubble[]>([])
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const animationRef = useRef<number>()

  // Initialize bubbles
  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    const newBubbles: Bubble[] = []

    for (let i = 0; i < bubbleCount; i++) {
      newBubbles.push({
        id: i,
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        radius: Math.random() * 15 + 10,
      })
    }
    setBubbles(newBubbles)
  }, [bubbleCount])

  // Handle mouse move
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!canvasRef.current) return
      const rect = canvasRef.current.getBoundingClientRect()
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Animation loop
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const animate = () => {
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width
      canvas.height = rect.height

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      setBubbles((prevBubbles) => {
        const updated = prevBubbles.map((bubble) => {
          let newBubble = { ...bubble }

          // Update position
          newBubble.x += newBubble.vx
          newBubble.y += newBubble.vy

          // Bounce off walls
          if (newBubble.x - newBubble.radius < 0 || newBubble.x + newBubble.radius > canvas.width) {
            newBubble.vx *= -1
            newBubble.x = Math.max(newBubble.radius, Math.min(canvas.width - newBubble.radius, newBubble.x))
          }
          if (newBubble.y - newBubble.radius < 0 || newBubble.y + newBubble.radius > canvas.height) {
            newBubble.vy *= -1
            newBubble.y = Math.max(newBubble.radius, Math.min(canvas.height - newBubble.radius, newBubble.y))
          }

          // Repel from mouse
          const dx = newBubble.x - mousePos.x
          const dy = newBubble.y - mousePos.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          const minDistance = 100

          if (distance < minDistance) {
            const angle = Math.atan2(dy, dx)
            const force = (minDistance - distance) * 0.05
            newBubble.vx += Math.cos(angle) * force
            newBubble.vy += Math.sin(angle) * force
          }

          // Draw bubble
          const gradient = ctx.createRadialGradient(
            newBubble.x - newBubble.radius / 3,
            newBubble.y - newBubble.radius / 3,
            0,
            newBubble.x,
            newBubble.y,
            newBubble.radius
          )
          gradient.addColorStop(0, 'rgba(0, 168, 232, 0.4)')
          gradient.addColorStop(1, 'rgba(103, 198, 227, 0.2)')

          ctx.fillStyle = gradient
          ctx.beginPath()
          ctx.arc(newBubble.x, newBubble.y, newBubble.radius, 0, Math.PI * 2)
          ctx.fill()

          // Draw bubble border
          ctx.strokeStyle = 'rgba(0, 168, 232, 0.6)'
          ctx.lineWidth = 2
          ctx.stroke()

          return newBubble
        })

        // Draw bubbles on canvas
        updated.forEach((bubble) => {
          // Re-draw with updated positions (already done above)
        })

        return updated
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [mousePos])

  return (
    <div className="relative w-full">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
      <div className="relative z-10">{children}</div>
    </div>
  )
}
