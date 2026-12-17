// One entry per gift box. The QR code in each box opens convrt.qa/for/<slug>.
// These pages are hidden from search engines and from the sitemap.
export type Gift = {
  slug: string
  /** First name of the person the box is addressed to. */
  name: string
  business: string
  /** The problem, as one big number we measured ourselves, e.g. "14 hours". Leave empty if we have nothing checked. */
  stat: string
  /** One line under the number: what it is. */
  statText: string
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
    stat: '14 hours',
    statText: 'to reply to our message on Tuesday night. A new customer won\'t wait that long.',
    video: '',
    whatsapp: '',
    sample: true,
  },
]
