export const site = {
  name: 'Legacy Fire Protection',
  shortName: 'Legacy Fire',
  tagline: 'Together, let’s build a legacy.',
  phoneDisplay: '(803) 716-1087',
  phoneHref: '+18037161087',
  email: 'legacyfiresc@gmail.com',
  address: '3715 Broad River Rd Suite I, Columbia, SC 29210',
  hours: 'Monday–Friday · 9:00 AM–5:00 PM',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=3715%20Broad%20River%20Rd%20Suite%20I%2C%20Columbia%2C%20SC%2029210',
  facebookUrl: 'https://www.facebook.com/61557371907545/',
  description:
    'Commercial kitchen fire suppression, inspections, fire extinguisher service, emergency lighting, installation, maintenance, and repair from a Columbia, South Carolina fire protection team.'
};

export const services = [
  {
    number: '01',
    slug: 'kitchen-suppression',
    title: 'Kitchen Suppression',
    short: 'Purpose-built fire suppression for commercial cooking lines, hoods, appliances, and the people working around them.',
    description:
      'Legacy Fire Protection installs and services commercial kitchen suppression systems with close attention to appliance layout, hood coverage, detection, nozzles, pull stations, and system readiness.',
    image: '/images/legacy-kitchen-hood.webp',
    href: '/services#kitchen-suppression',
    items: ['New system installation', 'System alterations and upgrades', 'CORE & TANK system capability', 'Post-discharge restoration']
  },
  {
    number: '02',
    slug: 'inspection-maintenance',
    title: 'Inspection & Maintenance',
    short: 'Scheduled attention that keeps critical equipment documented, maintained, and ready to perform.',
    description:
      'From recurring inspections to corrective maintenance and repairs, we help businesses stay ahead of deficiencies and keep fire protection equipment in serviceable condition.',
    image: '/images/legacy-kitchen-nozzles.webp',
    href: '/services#inspection-maintenance',
    items: ['Kitchen system inspections', 'Preventive maintenance', 'Deficiency correction', 'Service documentation']
  },
  {
    number: '03',
    slug: 'fire-extinguishers',
    title: 'Fire Extinguishers',
    short: 'Portable extinguisher sales and service with clear documentation and practical placement support.',
    description:
      'We help commercial properties keep extinguishers visible, appropriately located, inspected, maintained, repaired, or replaced when needed.',
    image: '/images/legacy-kitchen-extinguisher.webp',
    href: '/services#fire-extinguishers',
    items: ['Inspection and maintenance', 'Sales and replacement', 'Installation and placement support', 'Repairs and service records']
  },
  {
    number: '04',
    slug: 'emergency-lighting',
    title: 'Emergency Lighting',
    short: 'Inspection, service, and repair support for the lighting people depend on during an emergency.',
    description:
      'Legacy Fire Protection supports emergency lighting needs for commercial properties, helping identify service issues and coordinate practical corrective work.',
    image: '/images/stairwell.webp',
    href: '/services#emergency-lighting',
    items: ['Inspection support', 'Functional service checks', 'Repair coordination', 'Replacement and installation']
  }
] as const;

export const capabilities = [
  'Sales',
  'Installation',
  'Inspection',
  'Maintenance',
  'Repair',
  'Post-discharge response'
] as const;

export const projectPhotos = [
  {
    src: '/images/legacy-kitchen-install.webp',
    alt: 'Commercial kitchen suppression piping and extinguisher installed above a cooking line',
    label: 'Kitchen suppression installation'
  },
  {
    src: '/images/legacy-kitchen-nozzles.webp',
    alt: 'Close-up of suppression nozzles positioned beneath a commercial kitchen hood',
    label: 'Nozzle and appliance coverage'
  },
  {
    src: '/images/legacy-system-tanks.webp',
    alt: 'Commercial kitchen fire suppression agent tanks and control components',
    label: 'System components'
  },
  {
    src: '/images/legacy-pull-station.webp',
    alt: 'Manual fire suppression pull station mounted in a restaurant service area',
    label: 'Manual activation equipment'
  },
  {
    src: '/images/legacy-kitchen-service.webp',
    alt: 'Commercial cooking line during fire suppression system service work',
    label: 'Inspection and service'
  },
  {
    src: '/images/legacy-kitchen-response.webp',
    alt: 'Commercial kitchen hood area during restoration following a suppression system discharge',
    label: 'Post-discharge response'
  }
] as const;
