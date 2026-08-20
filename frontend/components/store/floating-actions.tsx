'use client'

import { MessageCircle, Phone } from 'lucide-react'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

export function FloatingActions() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className={cn(
        'fixed right-4 bottom-4 z-50 flex flex-col gap-3 transition-all duration-300 sm:right-6 sm:bottom-6',
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0',
      )}
    >
      <a
        href="tel:+919998233335"
        aria-label="Call N. Kumar The Bag Shop"
        className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-110"
      >
        <Phone className="size-5" />
      </a>
      <a
        href="https://wa.me/919998233335?text=Hello%20N.Kumar%20The%20Bag%20Shop%20Nadiad"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (+91 99982 33335)"
        className="flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:scale-110"
      >
        <MessageCircle className="size-7" />
      </a>
    </div>
  )
}
