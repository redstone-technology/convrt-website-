// One entry per gift box. The QR code in each box opens convrt.qa/for/<slug>.
// These pages are hidden from search engines and from the sitemap.
export type Gift = {
  slug: string
  /** First name of the person the box is addressed to. */
  name: string
  business: string
  /** What we saw when we messaged them ourselves, in first person. Must be true. */
  finding: string
  /** A YouTube video ID, or a link to an .mp4 file. Empty shows a placeholder. */
  video: string
  /** WhatsApp number with country code, digits only, e.g. 97455555555. */
  whatsapp: string
  /** True while the page holds made-up sample content. */
  sample?: boolean
}

export const gifts: Gift[] = [
  {
    slug: 'sample',
    name: 'Hessa',
    business: 'The Venue',
    finding: 'On Tuesday night I messaged The Venue like a new customer would. The reply came 14 hours later.',
    video: '',
    whatsapp: '',
    sample: true,
  },
]
