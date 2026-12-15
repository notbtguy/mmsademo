import type { GlobalConfig } from 'payload'
import { isSuperAdmin, publicRead } from '../access/roles'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  admin: {
    group: 'Website',
  },
  access: {
    // Read is public because the frontend needs the feature-toggle fields
    // (e.g. whether membership applications are currently open) to render
    // correctly for anonymous visitors. There is no secret data here —
    // CAPTCHA site keys are public-by-design; secret keys live in env vars,
    // never in this collection.
    read: publicRead,
    update: isSuperAdmin,
  },
  fields: [
    {
      name: 'announcementBar',
      type: 'group',
      admin: { description: 'The professional announcement strip shown at the very top of every page.' },
      fields: [
        { name: 'enabled', type: 'checkbox', defaultValue: false },
        { name: 'text', type: 'text' },
        { name: 'linkUrl', type: 'text' },
      ],
    },
    {
      name: 'maintenanceMode',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'When enabled, the public site shows a maintenance notice.' },
    },
    {
      name: 'membershipApplicationsOpen',
      type: 'checkbox',
      defaultValue: true,
      admin: { description: 'Toggle off to temporarily close new membership applications without a deploy.' },
    },
    {
      name: 'seoDefaults',
      type: 'group',
      fields: [
        { name: 'defaultMetaTitle', type: 'text' },
        { name: 'defaultMetaDescription', type: 'textarea' },
      ],
    },
    {
      name: 'contactRecipientEmails',
      type: 'array',
      fields: [{ name: 'email', type: 'email', required: true }],
      admin: { description: 'Addresses notified when a contact enquiry is submitted.' },
    },
    {
      name: 'privacyPolicy',
      type: 'richText',
      admin: { description: 'Shown on the membership and event registration forms as the consent/privacy acknowledgement text.' },
    },
    {
      name: 'dataRetentionNotice',
      type: 'textarea',
      admin: { description: 'Configurable statement of how long submitted application/registration data is retained.' },
    },
  ],
}
