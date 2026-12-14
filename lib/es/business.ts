// Single source for name, address and phone (NAP). Must match the Google Business Profile exactly.
export const BUSINESS = {
  name: 'TommyHQ',
  streetAddress: 'Century Tower, Bulevar del Hipódromo #293',
  city: 'San Salvador',
  country: 'El Salvador',
  addressLine: 'Century Tower, Bulevar del Hipódromo #293, San Salvador, El Salvador',
  phoneDisplay: '+503 7201 8215',
  phoneHref: 'tel:+50372018215',
  phoneE164: '+50372018215',
  email: 'tommy@tommyhq.com',
  hours: 'Lunes a viernes, 8:00 a 18:00 · Sábado, 9:00 a 16:00',
  url: 'https://www.tommyhq.com/es-sv',
  id: 'https://www.tommyhq.com/es-sv#business',
  // The Google Business Profile (by its CID) and any social profiles. Both feed the
  // schema so Google and AI assistants can connect the website with the profile.
  googleMapsUrl: 'https://maps.google.com/?cid=18228491378907829224',
  mapEmbedUrl: 'https://www.google.com/maps?cid=18228491378907829224&output=embed',
  // Add the agency's Instagram, Facebook or LinkedIn URLs here when they exist.
  sameAs: [] as string[],
  whatsappUrl:
    'https://wa.me/50372018215?text=' + encodeURIComponent('Hola, quiero más información sobre TommyHQ'),
};
