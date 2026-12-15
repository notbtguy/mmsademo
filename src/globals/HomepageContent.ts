import type { GlobalConfig } from 'payload'
import { isContentAdmin, publicRead } from '../access/roles'

export const HomepageContent: GlobalConfig = {
  slug: 'homepage-content',
  label: 'Homepage Content',
  admin: {
    group: 'Website',
  },
  access: {
    read: publicRead,
    update: isContentAdmin,
  },
  fields: [
    {
      name: 'heroHeading',
      type: 'text',
      admin: { description: 'Plain lead-in line of the hero headline. Leave blank to fall back to the association name.' },
    },
    {
      name: 'heroHeadingAccent',
      type: 'text',
      admin: { description: 'Second, gradient-highlighted line of the hero headline (optional).' },
    },
    { name: 'heroSubheading', type: 'textarea' },
    { name: 'heroImage', type: 'upload', relationTo: 'media' },
    {
      name: 'heroHighlights',
      type: 'array',
      maxRows: 3,
      admin: { description: 'Small floating badges shown around the hero logo, e.g. an icon + short label.' },
      fields: [
        { name: 'icon', type: 'text', admin: { description: 'A single emoji, e.g. 🤝' } },
        { name: 'label', type: 'text', required: true },
      ],
    },
    {
      name: 'tickerPhrases',
      type: 'array',
      admin: { description: 'Short phrases shown in the scrolling ticker strip beneath the hero.' },
      fields: [{ name: 'phrase', type: 'text', required: true }],
    },
    {
      name: 'aboutSummary',
      type: 'richText',
      admin: { description: 'Short "About the Association" teaser shown on the homepage.' },
    },
    {
      name: 'pillars',
      type: 'array',
      maxRows: 4,
      admin: { description: 'The association\'s core focus areas, shown as a list beside the About summary.' },
      fields: [
        { name: 'icon', type: 'text', admin: { description: 'A single emoji, e.g. 🩺' } },
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'text', required: true },
      ],
    },
    {
      name: 'presidentsMessage',
      type: 'richText',
    },
    { name: 'presidentName', type: 'text' },
    { name: 'presidentPhoto', type: 'upload', relationTo: 'media' },
    {
      name: 'showAffiliatedDistricts',
      type: 'checkbox',
      defaultValue: true,
      admin: { description: 'Show the "Affiliated District Associations" section when districts are configured.' },
    },
  ],
}
