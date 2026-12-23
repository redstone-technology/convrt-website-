// The drop-in envelope pages: one page per gym, at convrt.qa/hi/<slug>.
// Each page shows a sample chat built from what that gym really offers
// (from its public listings), clearly marked as an example.
// No prices, no promises about the gym's own offers.

export type Line = { from: 'them' | 'gym'; text: string; time: string }

export type Gym = {
  slug: string
  name: string
  /** Short name shown on the chat header. */
  handle: string
  /** Where the gym is, for the "made for" line. */
  where: string
  chat: Line[]
  /** The follow-up sent the next morning if the person goes quiet. */
  followUp: string
}

/** Eltayeb's WhatsApp, digits only with country code (e.g. 974XXXXXXXX). Empty hides it. */
export const WHATSAPP_GYM = ''
/** Redstone Technology's commercial registration number. Empty hides it. */
export const CR_NUMBER = ''

export const gyms: Gym[] = [
  {
    slug: 'alter-ego-gym',
    name: 'Alter Ego Gym',
    handle: 'alteregogym',
    where: 'The Gate Mall',
    chat: [
      { from: 'them', time: '11:04 PM', text: 'Hi, how much is a membership? I want to start training in January' },
      { from: 'gym', time: '11:04 PM', text: "Hi! Thanks for messaging Alter Ego Gym. We do hybrid training: strength, running intervals and open gym, plus ladies-only hybrid classes. What's your goal for January?" },
      { from: 'them', time: '11:05 PM', text: 'Mostly get fitter. Maybe a HYROX race later' },
      { from: 'gym', time: '11:05 PM', text: "Love that. I'll send you our membership options now. Want to try a first class this week? Mornings or evenings?" },
    ],
    followUp: 'Good morning! Just checking if you’d like that first class this week. Happy to book it for you.',
  },
  {
    slug: 'vo2-gym',
    name: 'VO2 Gym',
    handle: 'vo2gymqa',
    where: 'Villaggio Mall',
    chat: [
      { from: 'them', time: '11:12 PM', text: 'Hi, what classes do you have? And is there a sauna?' },
      { from: 'gym', time: '11:12 PM', text: 'Hi! Thanks for messaging VO2 Gym. Yes, we have a sauna, an ice bath and a jacuzzi. Classes include Bootcamp, Boxing, Cycling, Yoga and Megaformer. Are you looking for classes, the gym, or personal training?' },
      { from: 'them', time: '11:13 PM', text: 'Classes I think' },
      { from: 'gym', time: '11:13 PM', text: 'Great choice for January. Something intense like Bootcamp or Boxing, or calmer like Yoga? I can book your first class this week.' },
    ],
    followUp: 'Good morning! Did you pick a class? Tell me a day and I’ll save you a spot.',
  },
  {
    slug: 'squad5',
    name: 'Squad5 Training',
    handle: 'squad5training',
    where: 'Excellence Tower',
    chat: [
      { from: 'them', time: '10:47 PM', text: "Hi, I've never done group training before. Is it ok for beginners?" },
      { from: 'gym', time: '10:47 PM', text: 'Hi! Thanks for messaging Squad5. Great question. Our classes are built on functional movements, and the coaches are there to guide you through each one.' },
      { from: 'gym', time: '10:47 PM', text: 'The best way to see if it suits you is to try one. Mornings or evenings?' },
      { from: 'them', time: '10:49 PM', text: 'Evenings after work' },
    ],
    followUp: 'Good morning! Here are this week’s evening classes. Which one should I book for you?',
  },
  {
    slug: 'the-vault',
    name: 'The Vault Fitness',
    handle: 'thevaultfitness.qa',
    where: 'West Walk',
    chat: [
      { from: 'them', time: '11:21 PM', text: 'Hi, do you do HYROX training? I want to do my first race next year' },
      { from: 'gym', time: '11:21 PM', text: 'Hi! Thanks for messaging The Vault Fitness. Yes, we run HYROX classes at West Walk. Is this your first race?' },
      { from: 'them', time: '11:22 PM', text: 'Yes! Excited but a bit nervous' },
      { from: 'gym', time: '11:22 PM', text: "That's the best way to start. Let's get you into a class this week and build from there. What's your name?" },
    ],
    followUp: 'Good morning! Still keen on that first HYROX class? I can book you in for this week.',
  },
  {
    slug: 'the-warriors-den',
    name: "The Warrior's Den",
    handle: 'thewarriorsden.qa',
    where: 'Al Rayyan Road',
    chat: [
      { from: 'them', time: '11:38 PM', text: "Salam, I want to try Muay Thai but I've never trained before" },
      { from: 'gym', time: '11:38 PM', text: "Wa alaikum salam! Thanks for messaging The Warrior's Den. Muay Thai is a great place to start, and we also run functional training." },
      { from: 'gym', time: '11:38 PM', text: 'Our group classes are in the evenings. Want to book your first class this week? Which day suits you?' },
      { from: 'them', time: '11:40 PM', text: 'Tuesday' },
    ],
    followUp: 'Good morning! You’re down for Tuesday evening. Bring water and comfortable clothes, we’ll handle the rest.',
  },
]
