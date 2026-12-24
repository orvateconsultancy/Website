// Every company fact on the website comes from this file.
export const site = {
  name: 'Orvate Consultancy',
  legalName: 'Orvate Consultancy Limited',
  short: 'Orvate',
  tagline: 'Accounting Automation',
  founded: '2018',
  description:
    'Orvate Consultancy is an accounting and ERPNext consultancy based in Nairobi, serving businesses in Kenya and across Africa.',
  email: 'info@orvateconsultancy.com',
  phone: '+254 722 584 485',
  whatsapp: '254722584485',
  street: 'Riara Centre, Ngong Road',
  city: 'Nairobi',
  postalCode: '00200',
  country: 'Kenya',
  countryCode: 'KE',
  hours: 'Monday to Friday, 9:00am to 6:00pm',
  linkedin: 'https://www.linkedin.com/company/orvate-consultancy-ltd/',
  facebook: 'https://www.facebook.com/orvateconsultancy/',
  // A form service URL (Formspree, Web3Forms, your own ERPNext endpoint).
  // While empty, the contact form opens the visitor's email app instead.
  formEndpoint: '',
};

export const location = [site.street, site.city, site.country].filter(Boolean).join(', ');

export const nav = [
  { href: '/services/', label: 'Services' },
  { href: '/erpnext/', label: 'ERPNext' },
  { href: '/industries/', label: 'Industries' },
  { href: '/insights/', label: 'Insights' },
  { href: '/about/', label: 'About' },
];
