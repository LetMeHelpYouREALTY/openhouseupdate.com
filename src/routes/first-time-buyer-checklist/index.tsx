import { component$ } from '@builder.io/qwik'
import type { DocumentHead } from '@builder.io/qwik-city'
import { business } from '~/config/business'

const sections = [
  {
    title: 'Before you tour',
    items: [
      'Set your monthly comfort number: payment, HOA dues, insurance and utilities together.',
      'Gather pay stubs, W-2s or tax returns, recent bank statements and a photo ID for your lender.',
      'Get a pre-approval letter so sellers take your offer seriously.',
      'Read and sign a written buyer agreement. It spells out what I do for you and how I am paid. Ask any question before you sign.',
    ],
  },
  {
    title: 'At each open house',
    items: [
      'Sign in with the same email each time so I can track what you liked.',
      'Ask the HOA dues, what they cover, and any planned assessments.',
      'Check the age of the roof, water heater and A/C units.',
      'Note the direction the backyard faces. It changes summer shade and power bills.',
      'Read the Nevada Seller’s Real Property Disclosure for every home you like.',
    ],
  },
  {
    title: 'Making an offer',
    items: [
      'Review recent nearby sales with me before you pick a price.',
      'Decide your earnest money amount and closing date.',
      'Choose how many days you need for inspections and loan approval.',
    ],
  },
  {
    title: 'Under contract to closing',
    items: [
      'Book the home inspection right away. Ask about roof, A/C and sewer line checks.',
      'Lock your interest rate with your lender.',
      'Get homeowners insurance quotes early.',
      'Before you wire any money, call the title company at a number you already trust. Never use wiring instructions sent by email.',
      'Do a final walk-through, then sign and get your keys.',
    ],
  },
]

export default component$(() => {
  return (
    <div class="max-w-3xl mx-auto px-4 py-12 print:py-0">
      <div class="flex flex-wrap items-start justify-between gap-4 mb-8">
        <div>
          <h1 class="text-3xl font-bold text-gray-900">Las Vegas First-Time Buyer Checklist</h1>
          <p class="mt-2 text-gray-600">From pre-approval to keys, one step at a time.</p>
        </div>
        <button
          type="button"
          onClick$={() => window.print()}
          class="print:hidden bg-[#0c4a84] text-white font-bold px-5 py-2.5 rounded-lg"
        >
          Print or save as PDF
        </button>
      </div>

      {sections.map((s) => (
        <section key={s.title} class="mb-8" style="break-inside: avoid;">
          <h2 class="text-xl font-bold text-gray-900 mb-3">{s.title}</h2>
          <ul class="space-y-2">
            {s.items.map((item) => (
              <li key={item} class="flex gap-3 text-gray-700">
                <span aria-hidden="true" class="mt-1 h-4 w-4 flex-none rounded border-2 border-gray-700" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <div class="mt-10 border-t border-gray-200 pt-6 text-sm text-gray-600">
        <p class="font-semibold text-gray-900">
          Questions? Call or text {business.agentName} at{' '}
          <a href={`tel:${business.phoneTel}`}>{business.phoneDisplay}</a>.
        </p>
        <p class="mt-1">
          {business.brokerage}. License {business.license}. Equal Housing Opportunity.
        </p>
      </div>
    </div>
  )
})

export const head: DocumentHead = {
  title: 'Printable Las Vegas First-Time Buyer Checklist | Dr. Jan Duffy',
  meta: [
    {
      name: 'description',
      content:
        'A one-page checklist for buying your first home in Las Vegas, from pre-approval and open houses to closing day.',
    },
    { name: 'robots', content: 'noindex, follow' },
  ],
}
