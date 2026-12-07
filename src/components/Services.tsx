import {
  LuCalendarDays,
  LuGlobe,
  LuLayers,
  LuSmartphone,
  LuStore,
} from 'react-icons/lu'

const bookingPage = import.meta.env.VITE_CAL_BOOKING_URL?.trim().replace(/\/+$/, '')

const services = [
  {
    title: 'Websites',
    description:
      'Responsive landing pages and multi-page websites for businesses that need a clear, professional online presence.',
    price: 'From $300 USD',
    bookingSlug: 'website-consultation',
    icon: LuGlobe,
  },
  {
    title: 'Web Applications',
    description:
      'Custom dashboards, customer portals, and internal tools with accounts, APIs, and database-backed workflows.',
    price: 'From $850 USD',
    bookingSlug: 'web-app-consultation',
    icon: LuLayers,
  },
  {
    title: 'Mobile App MVPs',
    description:
      'A first version of your mobile app, built with React Native around the features your users need most.',
    price: 'From $1,200 USD',
    bookingSlug: 'mobile-app-consultation',
    icon: LuSmartphone,
  },
  {
    title: 'POS & Business Tools',
    description:
      'Tools for sales, inventory, and reporting, built around how your team works.',
    price: 'Custom quote',
    bookingSlug: 'pos-business-tools-consultation',
    icon: LuStore,
  },
]

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative border-b border-white/10 bg-[#09090b] px-6 py-16 text-[#f4f4f5] md:py-24 lg:px-[10vw]"
    >
      <div className="mx-auto max-w-7xl">
        <h2
          id="services-title"
          className="text-center font-display text-5xl leading-none md:text-6xl"
        >
          Services
        </h2>

        <div
          id="service-booking"
          className="mt-10 grid scroll-mt-8 gap-5 sm:grid-cols-2 xl:grid-cols-4"
        >
          {services.map(({ title, description, price, bookingSlug, icon: Icon }) => (
            <article
              key={bookingSlug}
              className="flex min-h-72 min-w-0 flex-col rounded-[24px] bg-[linear-gradient(180deg,#17151c_0%,#0f0e13_100%)] p-6 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.85),0_8px_18px_-10px_rgba(0,0,0,0.6),inset_0_0_0_1px_rgba(255,255,255,0.08),inset_0_1px_0_rgba(255,255,255,0.06)]"
            >
              <span className="grid size-11 place-items-center rounded-xl border border-white/10 bg-linear-to-b from-[#3a3644] to-[#27242f]">
                <Icon aria-hidden="true" className="size-5" />
              </span>

              <h3 className="mt-5 font-display text-3xl leading-none">
                {title}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#f4f4f5]/65">
                {description}
              </p>

              <p className="mt-6 border-t border-white/10 pt-4 text-lg font-semibold">
                {price}
              </p>

              {bookingPage ? (
                <a
                  href={`${bookingPage}/${bookingSlug}`}
                  aria-label={`Book an appointment for ${title}`}
                  className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#27242f] px-3 py-2.5 text-center text-sm font-medium text-[#f4f4f5] hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4f4f5]"
                >
                  <LuCalendarDays aria-hidden="true" className="size-4 shrink-0" />
                  Book an Appointment
                </a>
              ) : (
                <p className="mt-4 text-sm text-[#f4f4f5]/65">
                  Booking is currently unavailable.
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}