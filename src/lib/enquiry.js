export const EMAIL = 'services@projectpilot.co.in'
export const CALENDAR_URL = 'https://calendly.com/services-projectpilot/30min'

/** Sends a form to the studio inbox. Throws if it was not accepted. */
export async function sendEnquiry(fields) {
  const res = await fetch('https://formspree.io/f/mjgegkgq', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(fields),
  })
  if (!res.ok) throw new Error(`Enquiry failed: ${res.status}`)
}
