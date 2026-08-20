import Image from 'next/image'
import { AtSign } from 'lucide-react'
import { products } from '@/lib/products'

export function InstagramStrip() {
  const gallery = products.slice(0, 6)

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:py-20">
      <div className="mb-8 flex flex-col items-center text-center">
        <a
          href="https://www.instagram.com/nkumarnadiad/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs font-bold tracking-widest text-accent uppercase hover:underline"
        >
          <AtSign className="size-4" />
          nkumarnadiad
        </a>
        <h2 className="mt-2 font-serif text-3xl font-bold text-foreground text-balance sm:text-4xl">
          Follow Us on Instagram
        </h2>
        <p className="mt-2 max-w-lg text-sm text-muted-foreground text-pretty">
          Follow <strong className="text-foreground">@nkumarnadiad</strong> for latest in-house bag designs, travel luggage arrivals & festival offers.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2 sm:gap-3 md:grid-cols-6">
        {gallery.map((p) => (
          <a
            key={p.id}
            href="https://www.instagram.com/nkumarnadiad/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative aspect-square overflow-hidden rounded-xl bg-secondary/50"
          >
            <Image
              src={p.image || '/placeholder.svg'}
              alt={`${p.name} on Instagram @nkumarnadiad`}
              fill
              sizes="(max-width: 768px) 33vw, 16vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-primary/0 opacity-0 transition-all duration-300 group-hover:bg-primary/40 group-hover:opacity-100">
              <AtSign className="size-6 text-primary-foreground" />
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
