/**
 * The local contact for customers in Moldova (owner, 2026-12-11: "Add a Moldovan contact"). It is a contact, not the
 * company's seat: Fineguide is run by EightCell Labs, Inc., Delaware (the Organization's address, the legal pages and
 * the privacy policy stay as they are). Shown on the Romanian and Russian pages only: the contact page, the footer,
 * and a second ContactPoint in the Organization's structured data. The English page and the languages made from it
 * never show it. Postcode MD-2012 checked against Poșta Moldovei's address register (str. 31 August 1989 91,
 * mun. Chișinău), 2026-12-11.
 */
export const MOLDOVA_CONTACT = {
  phone: '+373 60 419 281',
  tel: '+37360419281',
  /** schema.org telephone, written the way the site's other ContactPoint is. */
  telephoneLd: '+373-60-419-281',
  address: {
    streetAddress: 'str. 31 August 1989, 91',
    addressLocality: 'Chișinău',
    postalCode: 'MD-2012',
    addressCountry: 'MD',
  },
} as const;

/** What the Romanian and Russian pages call it, and the address as each language writes it. */
export const MOLDOVA_CONTACT_TEXT = {
  ro: {
    heading: 'Contact în Moldova',
    note: 'Pentru clienții din Moldova: vorbim română, rusă și engleză.',
    address: 'str. 31 August 1989, 91, Chișinău, MD-2012',
    footer: 'Contact în Moldova',
  },
  ru: {
    heading: 'Контакт в Молдове',
    note: 'Для клиентов в Молдове: говорим по-русски, по-румынски и по-английски.',
    address: 'ул. 31 Августа 1989, 91, Кишинёв, MD-2012',
    footer: 'Контакт в Молдове',
  },
} as const;

/** The second ContactPoint of the Organization on the Romanian and Russian pages. */
export const moldovaContactPointLd = {
  '@type': 'ContactPoint',
  contactType: 'customer support',
  telephone: MOLDOVA_CONTACT.telephoneLd,
  availableLanguage: ['ro', 'ru', 'en'],
  areaServed: { '@type': 'Country', name: 'Moldova', identifier: 'MD' },
};

/** Where customers in Moldova can reach Fineguide, as the Organization's `location` on the Romanian and Russian pages
 *  (owner, 2026-12-11: a LocalBusiness-style location is allowed): a contact office for Moldova that belongs to the
 *  Organization, whose own `address` stays the Delaware seat. */
export const moldovaLocationLd = (lang: 'ro' | 'ru') => ({
  '@type': 'LocalBusiness',
  parentOrganization: { '@id': 'https://fineguide.ai/#org' },
  name: lang === 'ru' ? 'Fineguide: контакт для клиентов в Молдове' : 'Fineguide: contact pentru clienții din Moldova',
  telephone: MOLDOVA_CONTACT.telephoneLd,
  address: { '@type': 'PostalAddress', ...MOLDOVA_CONTACT.address },
  areaServed: { '@type': 'Country', name: 'Moldova', identifier: 'MD' },
  url: lang === 'ru' ? 'https://fineguide.ai/ru/contact/' : 'https://fineguide.ai/ro/contact/',
});
