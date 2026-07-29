import { Quote, Star } from 'lucide-react'

const reviews = [
  {
    name: 'Priya Sharma',
    location: 'Mumbai',
    rating: 5,
    text: 'The N Kumar Originals leather backpack is stunning. You can feel the craftsmanship — and it cost far less than the big showroom brands.',
  },
  {
    name: 'Rahul Verma',
    location: 'Delhi',
    rating: 5,
    text: 'Bought a VIP trolley for a family trip. Delivery was quick and the pricing beat every other store I checked. Highly recommend.',
  },
  {
    name: 'Ananya Iyer',
    location: 'Bengaluru',
    rating: 4,
    text: 'Loved the variety — got a Lavie handbag and a Baggit tote in one order. Easy returns gave me the confidence to try both.',
  },
]

export function Testimonials() {
  return (
    <section className="bg-secondary/40 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 flex flex-col items-center text-center">
          <span className="text-xs font-semibold tracking-widest text-accent uppercase">
            Loved by Thousands
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold text-foreground text-balance sm:text-4xl">
            What Our Customers Say
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <Quote className="size-8 text-gold" />
              <blockquote className="flex-1 text-sm leading-relaxed text-foreground text-pretty">
                {r.text}
              </blockquote>
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={
                      i < r.rating
                        ? 'size-4 fill-gold text-gold'
                        : 'size-4 text-muted-foreground/30'
                    }
                  />
                ))}
              </div>
              <figcaption className="flex items-center gap-3 border-t border-border pt-4">
                <span className="flex size-10 items-center justify-center rounded-full bg-primary font-serif text-sm font-bold text-primary-foreground">
                  {r.name.charAt(0)}
                </span>
                <span className="flex flex-col">
                  <span className="text-sm font-semibold text-foreground">
                    {r.name}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {r.location}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
