// Gift-box pages. The QR code in each box opens convrt.qa/for/<slug>.
// Hidden from search engines and left out of the sitemap.
//
// To add a business: copy one entry, change the slug, name, business and
// finding, add the video, and pick the language. Then push to main.

export type Gift = {
  /** The page address: convrt.qa/for/<slug>. Lowercase, with hyphens. */
  slug: string
  /** 'en' or 'ar'. Arabic pages are right to left. */
  lang: 'en' | 'ar'
  /** True for the one page we send to everyone: no name, no business, no finding. */
  general?: boolean
  /** First name of the person the box is addressed to. Empty on general pages. */
  name: string
  business: string
  /** What we saw when we messaged them ourselves, in first person, in the page's language. Must be true. */
  finding: string
  /** A YouTube video ID (the 11 characters after v=), or a link to an .mp4 file. Empty shows a placeholder. */
  video: string
  /** True while the page holds made-up sample content. */
  sample?: boolean
  /** The letter-envelope page: video, then two choices (talk to us, or a free Instagram check) instead of a letter. */
  envelope?: boolean
}

/** Eltayeb's WhatsApp number, country code and digits only, e.g. 97455555555. Empty sends people to convrt.qa/start instead. */
export const WHATSAPP = ''

export const gifts: Gift[] = [
  // Templates: [words in brackets] are placeholders and show highlighted.
  // For everyone: convrt.qa/for/you and convrt.qa/for/you-ar. Safe to send in bulk.
  { slug: 'you', lang: 'en', general: true, name: '', business: '', finding: '', video: '' },
  { slug: 'you-ar', lang: 'ar', general: true, name: '', business: '', finding: '', video: '' },
  // The QR code on the New Year envelope letters: convrt.qa/for/new-year.
  { slug: 'new-year', lang: 'en', general: true, envelope: true, name: '', business: '', finding: '', video: '/vsl/new-year.mp4' },
  {
    slug: 'sample',
    lang: 'en',
    name: '[Name]',
    business: '[Business]',
    finding: 'On [day] I messaged [Business] like a new customer would. The reply came [time] later.',
    video: '',
    sample: true,
  },
  {
    slug: 'sample-ar',
    lang: 'ar',
    name: '[الاسم]',
    business: '[اسم النشاط]',
    finding: 'يوم [اليوم] راسلت [اسم النشاط] كأني زبون جديد، والرد وصلني بعد [المدة].',
    video: '',
    sample: true,
  },
]

/** The words that are the same on every page, in both languages. {name} and {business} are filled in. */
export const giftCopy = {
  en: {
    title: 'For {name} at {business} | Convrt',
    description: 'A short video for {business}.',
    hi: 'Hey {name},',
    sample: 'Sample page',
    videoPlaceholder: 'Your 60-second video goes here',
    letter: [
      "That's not your team's fault. Messages come in at night and while everyone is busy. But a new customer won't wait that long. They book somewhere else.",
      'We fix that. Every message gets a reply in seconds, day and night, and a follow-up until they book. Your team only steps in when it matters.',
      "If that sounds useful, message me. I'd love to show you what it would look like for {business}.",
    ],
    sign: 'Eltayeb',
    role: 'Founder of Convrt, part of Redstone Technology',
    cta: 'Message me on WhatsApp',
    ctaFallback: 'Talk to us',
    waText: "Hi Eltayeb, it's {name} from {business}. I got the box.",
    general: {
      title: 'A short video for you | Convrt',
      description: 'A short video from Eltayeb at Convrt.',
      hi: 'Hey,',
      letter: [
        'Quick question. When someone messages your business at 11 PM asking about prices, how long until they get a reply?',
        "If the answer is the next morning, many of those people have already booked somewhere else. That's not your team's fault. Nobody can be online all night.",
        'We fix that. Every message gets a reply in seconds, day and night, and a follow-up until they book. Your team only steps in when it matters.',
        "If that sounds useful, message me. I'd love to show you what it would look like for your business.",
      ],
      waText: 'Hi Eltayeb, I watched your video.',
    },
    envelope: {
      title: 'Ready for the New Year rush? | Convrt',
      description: 'A short video from Eltayeb at Convrt, about the New Year rush.',
      hi: 'Hey,',
      lead: "January is when everyone decides to start. Make sure every message gets an answer, even at 11 PM.",
      tabs: { talk: "Let's talk", check: 'Free Instagram check' },
      talk: {
        intro: "Leave your number and we'll call you. It takes 10 seconds.",
        name: 'Your name',
        business: 'Business name',
        phone: 'WhatsApp number',
        submit: 'Call me',
        done: "Got it. We'll call you soon.",
      },
      check: {
        intro: "We'll look at your public Instagram and send you what we find on WhatsApp. Free.",
        instagram: 'Instagram username',
        phone: 'WhatsApp number',
        submit: 'Check my Instagram',
        done: "Got it. We'll send your check on WhatsApp.",
      },
      required: 'Please fill this in.',
      badPhone: 'Please check this number.',
      failed: "That didn't send. Please try again, or message us on WhatsApp.",
      sending: 'Sending…',
    },
  },
  ar: {
    title: 'إلى {name} في {business} | Convrt',
    description: 'فيديو قصير لـ {business}.',
    hi: 'هلا {name}،',
    sample: 'صفحة تجريبية',
    videoPlaceholder: 'هنا بيكون الفيديو (دقيقة وحدة)',
    letter: [
      'وهذا مو تقصير من فريقكم. الرسائل توصل بالليل ووقت الزحمة. بس الزبون الجديد ما ينتظر كل هالوقت، يروح ويحجز عند غيركم.',
      'وهذا اللي نحلّه. كل رسالة يوصلها رد خلال ثواني، ليل ونهار، ومتابعة لين ما يحجز. وفريقكم يتدخل بس وقت الحاجة.',
      'إذا الفكرة تهمكم، راسلني. ودّي أوريكم كيف بتكون مع {business}.',
    ],
    sign: 'الطيب',
    role: 'مؤسس Convrt، جزء من Redstone Technology',
    cta: 'راسلني على واتساب',
    ctaFallback: 'تواصل معنا',
    waText: 'هلا الطيب، معك {name} من {business}. وصلتني الهدية.',
    general: {
      title: 'فيديو قصير لك | Convrt',
      description: 'فيديو قصير من الطيب في Convrt.',
      hi: 'هلا،',
      letter: [
        'سؤال سريع. لو أحد راسلكم الساعة ١١ بالليل يسأل عن الأسعار، متى بيوصله الرد؟',
        'إذا الجواب الصبح، فكثير منهم يكونون حجزوا عند غيركم. وهذا مو تقصير من فريقكم، ما في أحد يقدر يكون أونلاين طول الليل.',
        'وهذا اللي نحلّه. كل رسالة يوصلها رد خلال ثواني، ليل ونهار، ومتابعة لين ما يحجز. وفريقكم يتدخل بس وقت الحاجة.',
        'إذا الفكرة تهمكم، راسلني. ودّي أوريكم كيف بتكون مع نشاطكم.',
      ],
      waText: 'هلا الطيب، شفت الفيديو.',
    },
  },
} as const
