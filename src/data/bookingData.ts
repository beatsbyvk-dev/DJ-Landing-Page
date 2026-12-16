export type EventTypeOption =
  | 'Weddings & Sangeets'
  | 'Clubs & Nightlife'
  | 'Corporate & Brand Events'
  | 'Private House Party';

export interface EventFormatItem {
  id: string;
  title: string;
  eventValue: EventTypeOption;
  description: string;
  duration: string;
  defaultNote: string;
}

export const EVENT_FORMATS: EventFormatItem[] = [
  {
    id: 'weddings',
    title: 'Weddings & Sangeets',
    eventValue: 'Weddings & Sangeets',
    description:
      'Choreographed entry cues, cocktail warm-ups, and multi-generational sangeet floor-fillers.',
    duration: '3–6 HR SETS',
    defaultNote: 'Wedding / Sangeet set with entry cues and family floor-fillers.',
  },
  {
    id: 'clubs',
    title: 'Clubs & Nightlife',
    eventValue: 'Clubs & Nightlife',
    description:
      'Tight warm-up or peak-hour sets for brewpubs, rooftops, and club nights across the city.',
    duration: '2–4 HR SETS',
    defaultNote: 'Club / rooftop set with warm-up to peak-hour progression.',
  },
  {
    id: 'corporate',
    title: 'Corporate & Brand',
    eventValue: 'Corporate & Brand Events',
    description:
      'Product launches, tech offsites, and networking mixers with polished volume control.',
    duration: '2–5 HR SETS',
    defaultNote: 'Corporate mixer / offsite set with balanced background-to-dance pacing.',
  },
  {
    id: 'private',
    title: 'Private Parties',
    eventValue: 'Private House Party',
    description:
      'Milestone birthdays, villa weekends, and terrace gatherings with your custom tracklist.',
    duration: '3–5 HR SETS',
    defaultNote: 'Private house / terrace party with custom playlist focus.',
  },
];

export const VIBE_OPTIONS = [
  'Afro-House',
  'Bollywood & Commercial',
  'Hip-Hop & R&B',
  'Melodic Techno',
  'Retro & 90s',
] as const;

export type VibeOption = (typeof VIBE_OPTIONS)[number];

export const BENGALURU_AREAS = [
  'Indiranagar',
  'Koramangala',
  'MG Road',
  'Whitefield & Devanahalli',
];

export const SET_LANGUAGES = [
  'Hindi',
  'Kannada',
  'Tamil',
  'Telugu',
  'English',
];

export const CONTACT_PHONE_DISPLAY = '+91 99451 96784';
export const CONTACT_PHONE_HREF = 'tel:+919945196784';
export const CONTACT_EMAIL = 'vionproto@gmail.com';
export const CONTACT_EMAIL_HREF = 'mailto:vionproto@gmail.com';
