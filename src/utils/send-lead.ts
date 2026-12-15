// Posts a form to /api/lead/, which sends it to Follow Up Boss.
export interface Lead {
  name: string
  email?: string
  phone?: string
  message?: string
  type?: 'General Inquiry' | 'Seller Inquiry' | 'Property Inquiry' | 'Registration'
  tags?: string[]
}

export async function sendLead(lead: Lead): Promise<boolean> {
  try {
    const res = await fetch('/api/lead/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...lead, page: window.location.pathname }),
    })
    return res.ok
  } catch {
    return false
  }
}
