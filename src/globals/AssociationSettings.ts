import type { GlobalConfig } from 'payload'
import { isContentAdmin, publicRead } from '../access/roles'

export const AssociationSettings: GlobalConfig = {
  slug: 'association-settings',
  label: 'Association Settings',
  admin: {
    group: 'Website',
  },
  access: {
    read: publicRead,
    update: isContentAdmin,
  },
  fields: [
    {
      name: 'associationName',
      type: 'text',
      required: true,
      defaultValue: '[ASSOCIATION_NAME]',
      admin: { description: 'Full legal/display name of the association.' },
    },
    {
      name: 'shortName',
      type: 'text',
      required: true,
      defaultValue: 'ASSOC',
      admin: { description: 'Short code used in reference numbers, e.g. "MSMA".' },
    },
    {
      name: 'stateName',
      type: 'text',
      required: true,
      defaultValue: '[STATE_NAME]',
    },
    {
      name: 'tagline',
      type: 'text',
      admin: { description: 'Short tagline shown in the hero section, e.g. "Serving the medical fraternity of [STATE_NAME] since [YEAR]."' },
    },
    { name: 'logo', type: 'upload', relationTo: 'media' },
    { name: 'favicon', type: 'upload', relationTo: 'media' },
    { name: 'establishedYear', type: 'number' },
    { name: 'registrationNumber', type: 'text' },
    {
      name: 'addressLines',
      type: 'array',
      fields: [{ name: 'line', type: 'text', required: true }],
    },
    { name: 'phone', type: 'text' },
    { name: 'email', type: 'email' },
    {
      name: 'mapEmbedUrl',
      type: 'text',
      admin: { description: 'Optional Google Maps (or other provider) embed URL for the Contact page.' },
    },
    {
      name: 'socialLinks',
      type: 'array',
      fields: [
        {
          name: 'platform',
          type: 'select',
          required: true,
          options: ['Facebook', 'Twitter / X', 'Instagram', 'LinkedIn', 'YouTube', 'WhatsApp', 'Other'],
        },
        { name: 'url', type: 'text', required: true },
      ],
    },
    {
      name: 'footerText',
      type: 'textarea',
      admin: { description: 'Short copyright/legal line shown in the footer.' },
    },
  ],
}
