import { $, component$, useSignal } from '@builder.io/qwik'
import { business } from '~/config/business'
import { sendLead } from '~/utils/send-lead'

// Offers the printable first-time buyer checklist. Asking for it sends a
// Follow Up Boss lead tagged with this guide, then opens the checklist.
const TIMELINES = ['Within 3 months', '3 to 6 months', '6 to 12 months', 'Just researching']

export default component$<{ class?: string }>((props) => {
  const name = useSignal('')
  const email = useSignal('')
  const phone = useSignal('')
  const timeline = useSignal(TIMELINES[3])
  const status = useSignal<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = $(async () => {
    status.value = 'sending'
    const ok = await sendLead({
      name: name.value,
      email: email.value,
      phone: phone.value || undefined,
      message: `Asked for the printable first-time buyer checklist. Timeline: ${timeline.value}.`,
      type: 'General Inquiry',
      tags: ['Guide - First-Time Buyer Checklist'],
    })
    status.value = ok ? 'sent' : 'error'
  })

  const input =
    'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'

  return (
    <div class={`bg-white border-2 border-[#3A8DDE] rounded-xl p-6 md:p-8 shadow-md ${props.class ?? ''}`}>
      <h2 class="text-2xl font-bold text-gray-900 mb-2">Free printable first-time buyer checklist</h2>
      {status.value === 'sent' ? (
        <div>
          <p class="text-gray-700 mb-4">
            Your checklist is ready. Open it, then print it or save it as a PDF. Dr. Jan will follow
            up with you personally.
          </p>
          <a
            href="/first-time-buyer-checklist/"
            class="inline-block bg-[#0c4a84] text-white font-bold px-6 py-3 rounded-lg"
          >
            Open the printable checklist
          </a>
        </div>
      ) : (
        <>
          <p class="text-gray-700 mb-6">
            This guide in a one-page checklist: what to gather for your lender, what to ask at each
            open house, and how to stay safe on closing day.
          </p>
          <form preventdefault:submit onSubmit$={handleSubmit} class="grid gap-4 md:grid-cols-2">
            <div>
              <label for="ftb-name" class="block text-sm font-medium text-gray-700 mb-1">Name *</label>
              <input id="ftb-name" required autoComplete="name" bind:value={name} class={input} />
            </div>
            <div>
              <label for="ftb-email" class="block text-sm font-medium text-gray-700 mb-1">Email *</label>
              <input id="ftb-email" type="email" required autoComplete="email" bind:value={email} class={input} />
            </div>
            <div>
              <label for="ftb-phone" class="block text-sm font-medium text-gray-700 mb-1">Phone (optional)</label>
              <input id="ftb-phone" type="tel" autoComplete="tel" bind:value={phone} class={input} />
            </div>
            <div>
              <label for="ftb-timeline" class="block text-sm font-medium text-gray-700 mb-1">
                When are you hoping to move?
              </label>
              <select id="ftb-timeline" bind:value={timeline} class={input}>
                {TIMELINES.map((t) => (
                  <option key={t} value={t} selected={t === timeline.value}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div class="md:col-span-2">
              {status.value === 'error' && (
                <p class="mb-3 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-800">
                  That didn't go through. Please try again or call{' '}
                  <a href={`tel:${business.phoneTel}`} class="font-semibold underline">{business.phoneDisplay}</a>.
                </p>
              )}
              <button
                type="submit"
                disabled={status.value === 'sending'}
                class="bg-[#0c4a84] text-white font-bold px-6 py-3 rounded-lg disabled:opacity-60"
              >
                {status.value === 'sending' ? 'Sending…' : 'Get the printable checklist'}
              </button>
              <p class="mt-2 text-xs text-gray-500">
                Dr. Jan may email or call you about your move. No spam, and you can opt out anytime.
              </p>
            </div>
          </form>
        </>
      )}
    </div>
  )
})
