import {
  BadgeIndianRupee,
  Layers,
  RotateCcw,
  ShieldCheck,
  Truck,
} from 'lucide-react'

const features = [
  {
    icon: BadgeIndianRupee,
    title: 'Manufacturer-Direct Pricing',
    desc: 'We make our own bags, so you skip the middleman markups.',
  },
  {
    icon: Layers,
    title: 'Multibrand Variety',
    desc: 'VIP, Lavie, Baggit, Kamiliant and more — all under one roof.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Assurance',
    desc: 'Every bag is inspected for stitching, zips and durability.',
  },
  {
    icon: RotateCcw,
    title: 'Easy Returns',
    desc: 'Hassle-free 7-day returns on all online orders.',
  },
  {
    icon: Truck,
    title: 'Pan-India Delivery',
    desc: 'Fast, tracked shipping to every corner of the country.',
  },
]

export function WhyChooseUs() {
  return (
    <section className="bg-primary py-14 text-primary-foreground sm:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 flex flex-col items-center text-center">
          <span className="text-xs font-semibold tracking-widest text-gold uppercase">
            The N Kumar Promise
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold text-balance sm:text-4xl">
            Why Shop With Us
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-5">
          {features.map((f) => (
            <div
              key={f.title}
              className="flex flex-col items-center gap-3 rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-5 text-center transition-colors hover:bg-primary-foreground/10"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-gold text-gold-foreground">
                <f.icon className="size-6" />
              </span>
              <h3 className="text-sm font-semibold text-balance">{f.title}</h3>
              <p className="text-xs leading-relaxed text-primary-foreground/70 text-pretty">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
