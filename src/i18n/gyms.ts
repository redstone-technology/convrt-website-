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
      { from: 'them', time: '11:04 PM', text: 'Hi, how much is membership? Want to start in January' },
      { from: 'gym', time: '11:04 PM', text: "Hi! Welcome to Alter Ego Gym. We do hybrid training: strength, running and open gym. What's your goal?" },
      { from: 'them', time: '11:05 PM', text: 'Get fitter. Maybe HYROX later' },
      { from: 'gym', time: '11:05 PM', text: "Love it. I'll send our options now. Want to try a class this week? Morning or evening?" },
    ],
    followUp: 'Morning! Still up for that first class? I can book it for you.',
  },
  {
    slug: 'vo2-gym',
    name: 'VO2 Gym',
    handle: 'vo2gymqa',
    where: 'Villaggio Mall',
    chat: [
      { from: 'them', time: '11:12 PM', text: 'Hi, what classes do you have? Is there a sauna?' },
      { from: 'gym', time: '11:12 PM', text: 'Hi! Welcome to VO2 Gym. Yes: sauna, ice bath and jacuzzi. Classes include Bootcamp, Boxing, Cycling, Yoga and Megaformer.' },
      { from: 'them', time: '11:13 PM', text: 'Something intense' },
      { from: 'gym', time: '11:13 PM', text: 'Bootcamp or Boxing then. Want me to book your first class this week?' },
    ],
    followUp: 'Morning! Pick a day and I’ll save you a spot.',
  },
  {
    slug: 'squad5',
    name: 'Squad5 Training',
    handle: 'squad5training',
    where: 'Excellence Tower',
    chat: [
      { from: 'them', time: '10:47 PM', text: 'Never done group training. Ok for beginners?' },
      { from: 'gym', time: '10:47 PM', text: 'Hi! Welcome to Squad5. Yes. Our classes are functional movements, and the coaches guide you through each one.' },
      { from: 'gym', time: '10:47 PM', text: 'Best way to know is to try one. Morning or evening?' },
      { from: 'them', time: '10:49 PM', text: 'Evening after work' },
    ],
    followUp: 'Morning! Here are this week’s evening classes. Which one should I book?',
  },
  {
    slug: 'the-vault',
    name: 'The Vault Fitness',
    handle: 'thevaultfitness.qa',
    where: 'West Walk',
    chat: [
      { from: 'them', time: '11:21 PM', text: 'Do you do HYROX training? First race next year' },
      { from: 'gym', time: '11:21 PM', text: 'Hi! Welcome to The Vault. Yes, we run HYROX classes at West Walk. Your first race?' },
      { from: 'them', time: '11:22 PM', text: 'Yes! Excited but nervous' },
      { from: 'gym', time: '11:22 PM', text: "Best way to start. Let's get you in a class this week. What's your name?" },
    ],
    followUp: 'Morning! Still keen on that first HYROX class? I can book you in.',
  },
  {
    slug: 'the-warriors-den',
    name: "The Warrior's Den",
    handle: 'thewarriorsden.qa',
    where: 'Al Rayyan Road',
    chat: [
      { from: 'them', time: '11:38 PM', text: 'Salam, I want to try Muay Thai. Never trained before' },
      { from: 'gym', time: '11:38 PM', text: "Wa alaikum salam! Welcome to The Warrior's Den. Muay Thai is a great place to start." },
      { from: 'gym', time: '11:38 PM', text: 'Classes are in the evenings. Want to book your first one this week?' },
      { from: 'them', time: '11:40 PM', text: 'Tuesday' },
    ],
    followUp: 'Morning! You’re in for Tuesday evening. Bring water, we’ll handle the rest.',
  },
]
