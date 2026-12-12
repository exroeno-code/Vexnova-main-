import { mediaUrl } from '@/lib/media'
import { Check } from 'lucide-react'

type Service = {
  title: string
  description: string
  image: string
  alt: string
  items: string[]
}

const whatsappBase = 'https://wa.me/254798303978?text='
const placeholderImage = '/placeholder.svg'
const placeholderItems = ['Requirements discovery', 'Setup and configuration', 'Support and handover']

const services: Service[] = [
  {
    title: 'Computer Setup',
    description: 'Get a computer ready for work, study, or a growing team. We can configure essential software and make the handover clear.',
    image: mediaUrl('/images/computer-setup.jpg'),
    alt: 'A modern computer workstation prepared for business use',
    items: ['Device setup and updates', 'Essential software configuration', 'User handover and basic guidance'],
  },
  {
    title: 'Network Installation',
    description: 'Set up dependable internet and local connectivity for your home office or business space.',
    image: mediaUrl('/images/network-cabling.jpg'),
    alt: 'Blue network cables connected to a network switch',
    items: ['Router and Wi-Fi configuration', 'Network cabling and connection checks', 'Coverage and basic security review'],
  },
  {
    title: 'Repairs',
    description: 'Get practical help diagnosing computer and device issues, with clear next steps before work proceeds.',
    image: mediaUrl('/images/hardware-repair.jpg'),
    alt: 'A technician working on computer hardware at a repair bench',
    items: ['Initial troubleshooting and diagnostics', 'Hardware and software repair options', 'Testing and service handover'],
  },
  {
    title: 'AI Workflow Audit',
    description: 'Review a business workflow to find realistic opportunities to reduce repetitive work with AI and automation.',
    image: mediaUrl('/images/workflow-dashboard.jpg'),
    alt: 'A laptop displaying a workflow dashboard',
    items: ['Workflow discovery session', 'Opportunities and risks review', 'Prioritised next-step recommendations'],
  },
  {
    title: 'Online computer classes and digital-skills training',
    description: 'Build practical digital skills through online computer classes and guided training for individuals or teams.',
    image: mediaUrl('/images/digital-skills-training.jpg'),
    alt: 'An adult learner following an online computer-skills lesson at a home-office desk',
    items: placeholderItems,
  },
  {
    title: 'Trading education',
    description: 'Ask about trading education, classes, and joining the trading group.',
    image: mediaUrl('/images/trading-education.jpg'),
    alt: 'An instructor explaining a market chart to a learner during an educational session',
    items: placeholderItems,
  },
  {
    title: 'Hotel management systems',
    description: 'Set up and support systems for bookings, rooms, housekeeping, point-of-sale, inventory, and reporting.',
    image: mediaUrl('/images/hotel-management-systems.jpg'),
    alt: 'A hotel manager using a hospitality operations dashboard at the front desk',
    items: placeholderItems,
  },
  {
    title: 'School management systems',
    description: 'Set up and support systems for admissions, student records, attendance, timetables, exams, fees, and parent communications.',
    image: mediaUrl('/images/school-management-systems.jpg'),
    alt: 'Two school staff members reviewing a management system in an office',
    items: placeholderItems,
  },
  {
    title: 'Payment and money-management systems',
    description: 'Set up software for invoices, payment links, receipts, reconciliation, expenses, and financial reports.',
    image: placeholderImage,
    alt: 'Placeholder image for payment and money-management systems',
    items: placeholderItems,
  },
  {
    title: 'Financial management systems',
    description: 'Organise financial workflows and reporting with software shaped around the needs of your organisation.',
    image: placeholderImage,
    alt: 'Placeholder image for financial management systems',
    items: placeholderItems,
  },
  {
    title: 'Business websites and online services',
    description: 'Create websites with booking, admissions, enquiry, appointment, or order forms, plus hosting and maintenance.',
    image: placeholderImage,
    alt: 'Placeholder image for business websites and online services',
    items: placeholderItems,
  },
  {
    title: 'Business automation',
    description: 'Improve recurring work with reminders, enquiry follow-ups, booking confirmations, fee notifications, task flows, and reports.',
    image: placeholderImage,
    alt: 'Placeholder image for business automation',
    items: placeholderItems,
  },
  {
    title: 'Business software setup and integration',
    description: 'Select and configure suitable hotel, school, accounting, inventory, or customer-management software, connecting systems where supported.',
    image: placeholderImage,
    alt: 'Placeholder image for business software setup and integration',
    items: placeholderItems,
  },
  {
    title: 'IT, cloud, and basic cybersecurity support',
    description: 'Support work email, cloud files, access controls, backups, updates, and staff security guidance.',
    image: placeholderImage,
    alt: 'Placeholder image for IT, cloud, and basic cybersecurity support',
    items: placeholderItems,
  },
  {
    title: 'AI assistant',
    description: 'Follow the AI assistant idea and ask about future updates and availability.',
    image: placeholderImage,
    alt: 'Placeholder image for the AI assistant',
    items: placeholderItems,
  },
  {
    title: 'Online trading',
    description: 'Learn more about the online trading idea and future updates.',
    image: placeholderImage,
    alt: 'Placeholder image for online trading',
    items: placeholderItems,
  },
  {
    title: 'Systems for loan providers',
    description: 'Explore systems for Kenya-based loan providers, including lending workflows, customer records, repayments, and reporting.',
    image: placeholderImage,
    alt: 'Placeholder image for systems for loan providers',
    items: placeholderItems,
  },
]

const testimonials = [1, 2, 3]

export function Services() {
  return (
    <section id="services" className="relative bg-white py-20 text-black sm:py-28" aria-labelledby="services-heading">
      <div className="container relative mx-auto px-4 sm:px-8 lg:px-12">
        <header className="mb-12 grid gap-5 sm:mb-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">Practical technology support</p>
            <h2 id="services-heading" className="mt-4 max-w-4xl text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">Technology that works for your business</h2>
          </div>
          <p className="max-w-3xl text-base leading-relaxed text-black/60 sm:text-lg">From reliable computer setups to connected networks and better workflows, get hands-on support shaped around your needs.</p>
        </header>

        <div className="grid grid-cols-1 gap-x-6 sm:grid-cols-2 sm:gap-y-8 xl:grid-cols-4">
          {services.map(({ title, description, image, alt, items }) => (
            <article key={title} className="group grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 border-b border-black/10 py-5 sm:flex sm:h-full sm:flex-col sm:overflow-hidden sm:rounded-2xl sm:border sm:bg-white sm:shadow-xs sm:transition sm:duration-300 sm:ease-out sm:hover:-translate-y-1 sm:hover:shadow-lg sm:hover:shadow-black/10">
              <figure className="h-20 w-full shrink-0 overflow-hidden bg-black/[0.04] sm:h-40 lg:h-44">
                <img
                  src={image}
                  alt={alt}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  onError={(event) => { event.currentTarget.style.opacity = '0' }}
                />
              </figure>
              <div className="relative z-10 flex min-w-0 flex-1 flex-col bg-white sm:p-5 lg:p-6">
                <h3 className="text-base font-bold leading-snug sm:text-xl sm:leading-tight lg:text-2xl">{title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-black/65 sm:mt-3 sm:min-h-[4.5rem] sm:text-sm">{description}</p>
                <ul className="mt-3 space-y-2 text-xs text-black/75 sm:mt-5 sm:space-y-3 sm:text-sm">
                  {items.map((item) => <li key={item} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-black" aria-hidden="true" /><span>{item}</span></li>)}
                </ul>
                <a
                  href={`${whatsappBase}${encodeURIComponent(`Hello VEXNOVA LABS, I would like to ask about ${title}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-9 w-fit items-center justify-center rounded-lg border border-black/50 px-3 py-2 text-center text-xs font-semibold text-black transition-colors hover:bg-black hover:text-white focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-black sm:mt-4 sm:min-h-11 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm"
                >
                  Ask about this service
                </a>
              </div>
            </article>
          ))}
        </div>

        <section className="mt-20 sm:mt-28" aria-labelledby="testimonials-heading">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-black/60">Customer feedback</p>
            <h2 id="testimonials-heading" className="text-3xl font-black sm:text-4xl">What customers say</h2>
            <p className="mt-3 text-sm text-black/60">These are placeholders, not real testimonials. Replace them with approved customer feedback before publication.</p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {testimonials.map((number) => (
              <figure key={number} className="rounded-2xl border border-dashed border-black/15 bg-black/[0.02] p-6 sm:p-7">
                <p className="text-xs font-bold uppercase tracking-wider text-black/60">Placeholder — replace before publishing</p>
                <blockquote className="mt-4 text-base leading-relaxed text-black/70">“[TESTIMONIAL — REPLACE WITH REAL CUSTOMER FEEDBACK]”</blockquote>
                <figcaption className="mt-5 text-sm font-semibold text-black/55">[CLIENT NAME / BUSINESS]</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>
    </section>
  )
}
