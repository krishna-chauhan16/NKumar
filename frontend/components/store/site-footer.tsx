import Link from 'next/link'
import { AtSign, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { brands, categories } from '@/lib/products'

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Newsletter */}
      <div className="border-b border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-10 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <h3 className="font-serif text-2xl font-bold text-balance">
              Join the N Kumar Family
            </h3>
            <p className="mt-1 text-sm text-primary-foreground/70">
              Get early access to Nadiad workshop arrivals and exclusive festival discounts.
            </p>
          </div>
          <form className="flex w-full max-w-md gap-2">
            <Input
              type="email"
              required
              placeholder="Enter your email"
              aria-label="Email address"
              className="h-11 border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/50"
            />
            <Button
              type="submit"
              size="lg"
              className="h-11 bg-gold text-gold-foreground hover:bg-gold/90 font-bold"
            >
              Subscribe
            </Button>
          </form>
        </div>
      </div>

      {/* Main */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex size-10 items-center justify-center rounded-xl bg-gold font-serif text-lg font-bold text-gold-foreground">
              NK
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-lg font-bold">N Kumar</span>
              <span className="text-[10px] font-medium tracking-widest text-gold uppercase">
                The Bag Shop · Nadiad
              </span>
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-primary-foreground/70 text-pretty">
            Nadiad's premier bag manufacturer & multibrand showroom at Nexus-1, College Road.
            In-house handcrafted bags alongside official VIP, Safari, Skybags & Tourister luggage at honest factory prices.
          </p>
          <div className="mt-5 flex items-center gap-2">
            <a
              href="https://wa.me/919998233335?text=Hello%20N.Kumar%20The%20Bag%20Shop%20Nadiad"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Us (+91 99982 33335)"
              className="flex items-center gap-1.5 rounded-lg bg-emerald-600/90 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-500 shadow-xs"
            >
              <MessageCircle className="size-4" />
              <span>WhatsApp Chat</span>
            </a>

            <a
              href="https://www.instagram.com/nkumarnadiad/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @nkumarnadiad"
              className="flex size-9 items-center justify-center rounded-lg bg-primary-foreground/10 transition-colors hover:bg-gold hover:text-gold-foreground"
              title="Instagram @nkumarnadiad"
            >
              <AtSign className="size-4" />
            </a>

            <a
              href="tel:+919998233335"
              aria-label="Call +91 99982 33335"
              className="flex size-9 items-center justify-center rounded-lg bg-primary-foreground/10 transition-colors hover:bg-gold hover:text-gold-foreground"
              title="Call Store"
            >
              <Phone className="size-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-serif text-sm font-bold tracking-wide uppercase">
            Categories
          </h4>
          <ul className="mt-4 flex flex-col gap-2.5">
            {categories.slice(0, 6).map((c) => (
              <li key={c.name}>
                <Link
                  href={`/category/${encodeURIComponent(c.name)}`}
                  className="text-sm text-primary-foreground/70 transition-colors hover:text-gold"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-sm font-bold tracking-wide uppercase">
            Featured Brands
          </h4>
          <ul className="mt-4 flex flex-col gap-2.5">
            {brands.map((b) => (
              <li key={b.name}>
                <Link
                  href={`/category/Backpacks?brand=${encodeURIComponent(b.name)}`}
                  className="text-sm text-primary-foreground/70 transition-colors hover:text-gold"
                >
                  {b.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-sm font-bold tracking-wide uppercase">
            Visit Our Showroom
          </h4>
          <ul className="mt-4 flex flex-col gap-3">
            <li className="flex gap-2.5 text-sm text-primary-foreground/70">
              <MapPin className="size-4 shrink-0 text-gold" />
              <span>
                101, Nadiad Nexus-1, Opposite McDonald's, College Road, Nadiad – 387001 (Gujarat)
              </span>
            </li>
            <li>
              <a
                href="tel:+919998233335"
                className="flex items-center gap-2.5 text-sm text-primary-foreground/70 transition-colors hover:text-gold"
              >
                <Phone className="size-4 shrink-0 text-gold" />
                +91 99982 33335
              </a>
            </li>
            <li>
              <a
                href="mailto:nkumarbags.nadiad@gmail.com"
                className="flex items-center gap-2.5 text-sm text-primary-foreground/70 transition-colors hover:text-gold"
              >
                <Mail className="size-4 shrink-0 text-gold" />
                nkumarbags.nadiad@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-primary-foreground/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} N Kumar - The Bag Shop (Nadiad). All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/" className="transition-colors hover:text-gold">
              Privacy Policy
            </Link>
            <Link href="/" className="transition-colors hover:text-gold">
              Terms of Service
            </Link>
            <Link href="/" className="transition-colors hover:text-gold">
              Shipping & Returns
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
