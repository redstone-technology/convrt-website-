// One entry per gift box. The QR code in each box opens convrt.qa/for/<slug>.
// These pages are hidden from search engines and from the sitemap.
export type Gift = {
  slug: string
  /** First name of the person the box is addressed to. */
  name: string
  business: string
  /** One true thing we saw when we messaged them ourselves. Leave empty if we have nothing checked. */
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
    finding: 'On Tuesday at 9:40 PM we sent The Venue a message on Instagram. The first reply came 14 hours later, and nobody followed up.',
    video: '',
    whatsapp: '',
    sample: true,
  },
]
