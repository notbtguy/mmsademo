import type { GlobalConfig } from 'payload'
import { isContentAdmin, publicRead } from '../access/roles'

export const NavigationSettings: GlobalConfig = {
  slug: 'navigation-settings',
  label: 'Navigation Settings',
  admin: {
    group: 'Website',
  },
  access: {
    read: publicRead,
    update: isContentAdmin,
  },
  fields: [
    {
      name: 'mainNav',
      type: 'array',
      label: 'Main Navigation',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'url', type: 'text', required: true, admin: { description: 'e.g. /about-us or /events' } },
        { name: 'order', type: 'number', defaultValue: 0 },
      ],
      defaultValue: [
        { label: 'Home', url: '/', order: 0 },
        { label: 'About Us', url: '/about-us', order: 1 },
        { label: 'Leadership', url: '/leadership', order: 2 },
        { label: 'Membership', url: '/membership/apply', order: 3 },
        { label: 'News & Updates', url: '/news', order: 4 },
        { label: 'Events & CME', url: '/events', order: 5 },
        { label: 'Health Initiatives', url: '/health-initiatives', order: 6 },
        { label: 'Resources', url: '/resources', order: 7 },
        { label: 'Contact Us', url: '/contact', order: 8 },
      ],
    },
    {
      name: 'footerNav',
      type: 'array',
      label: 'Footer Links',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
  ],
}
