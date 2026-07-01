export interface Dictionary {
  meta: { title: string; description: string; ogAlt: string };
  nav: {
    method: string;
    conversations: string;
    discover: string;
    stories: string;
    faq: string;
    cta: string;
    langLabel: string;
  };
  skipToContent: string;
  hero: {
    badge: string;
    title1: string;
    titleHighlight: string;
    title2: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    communityLine: string;
    bubbleTranslation: string;
    reassurance: string;
  };
  why: {
    eyebrow: string;
    title: string;
    cards: { title: string; desc: string }[];
  };
  method: {
    eyebrow: string;
    title: string;
    steps: { n: string; title: string; desc: string }[];
    cta: string;
    ctaSub: string;
  };
  conversations: {
    eyebrow: string;
    title: string;
    exchange: { arabic: string; latin: string; translation: string }[];
  };
  discover: {
    eyebrow: string;
    title: string;
    themes: { emoji: string; title: string; desc: string }[];
  };
  testimonials: {
    eyebrow: string;
    title: string;
    quotes: { quote: string; name: string; role: string }[];
  };
  community: {
    eyebrow: string;
    title: string;
    desc: string;
    stats: { value: string; label: string }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    items: { q: string; a: string }[];
  };
  leadCapture: {
    eyebrow: string;
    title: string;
    desc: string;
    placeholder: string;
    cta: string;
    disclaimer: string;
    success: string;
  };
  booking: {
    eyebrow: string;
    title: string;
    desc: string;
    cta: string;
  };
  linguisticTrips: {
    badge: string;
    title: string;
    desc: string;
  };
  finalCta: {
    title: string;
    subtitle: string;
    cta: string;
    reassurance: string;
  };
  footer: {
    tagline: string;
    method: string;
    stories: string;
    faq: string;
    privacy: string;
    terms: string;
    rights: string;
  };
}
